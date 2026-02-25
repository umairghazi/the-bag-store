import { Request, Response } from 'express';
import { ObjectId } from 'mongodb';
import { getDatabase } from '../config/database';
import { Cart, Product, CartItemResponse } from '../types';

export const getCart = async (req: Request, res: Response): Promise<void> => {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }

    const db = getDatabase();
    const userObjectId = new ObjectId(userId);

    const cartItems = await db
      .collection<Cart>('cart')
      .find({ userId: userObjectId })
      .toArray();

    const cartItemsResponse: CartItemResponse[] = [];
    let total = 0;
    let totalItems = 0;

    for (const item of cartItems) {
      const product = await db.collection<Product>('products').findOne({ _id: item.productId });
      
      if (product) {
        const actualPrice = product?.price || 0;
        const discount = product?.discount || 0;
        const discountedPrice = actualPrice - actualPrice * (discount / 100);
        const subtotal = discountedPrice * item.quantity;

        cartItemsResponse.push({
          productId: product._id!.toString(),
          productName: product.name,
          productImage: product.image,
          productPrice: actualPrice,
          productDiscount: discount,
          quantity: item.quantity,
          subtotal,
        });

        total += subtotal;
        totalItems += item.quantity;
      }
    }

    res.json({
      items: cartItemsResponse,
      total,
      totalItems,
    });
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const addToCart = async (req: Request, res: Response): Promise<void> => {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }

    const { productId } = req.body;
    const db = getDatabase();

    // Check if product exists and has stock
    const product = await db.collection<Product>('products').findOne({ _id: new ObjectId(productId) });
    if (!product) {
      res.status(404).json({ error: 'Product not found' });
      return;
    }

    if (product.quantity < 1) {
      res.status(400).json({ error: 'No more items left in stock' });
      return;
    }

    const userObjectId = new ObjectId(userId);
    const productObjectId = new ObjectId(productId);

    // Check if item already in cart
    const existingCartItem = await db.collection<Cart>('cart').findOne({
      userId: userObjectId,
      productId: productObjectId,
    });

    if (existingCartItem) {
      // Update quantity
      await db.collection<Cart>('cart').updateOne(
        { userId: userObjectId, productId: productObjectId },
        { $inc: { quantity: 1 }, $set: { updatedAt: new Date() } }
      );
    } else {
      // Create new cart item
      const newCartItem: Cart = {
        userId: userObjectId,
        productId: productObjectId,
        quantity: 1,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      await db.collection<Cart>('cart').insertOne(newCartItem);
    }

    // Decrease product quantity
    await db.collection<Product>('products').updateOne(
      { _id: productObjectId },
      { $inc: { quantity: -1 }, $set: { updatedAt: new Date() } }
    );

    res.json({ success: true, message: 'Item added to cart' });
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const removeFromCart = async (req: Request, res: Response): Promise<void> => {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }

    const { productId } = req.params;
    const db = getDatabase();

    const userObjectId = new ObjectId(userId);
    const productObjectId = new ObjectId(productId);

    const cartItem = await db.collection<Cart>('cart').findOne({
      userId: userObjectId,
      productId: productObjectId,
    });

    if (!cartItem) {
      res.status(404).json({ error: 'Item not found in cart' });
      return;
    }

    // Return quantity to product stock
    await db.collection<Product>('products').updateOne(
      { _id: productObjectId },
      { $inc: { quantity: cartItem.quantity }, $set: { updatedAt: new Date() } }
    );

    await db.collection<Cart>('cart').deleteOne({
      userId: userObjectId,
      productId: productObjectId,
    });

    res.json({ success: true, message: 'Item removed from cart' });
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const emptyCart = async (req: Request, res: Response): Promise<void> => {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }

    const db = getDatabase();
    const userObjectId = new ObjectId(userId);
    const cartItems = await db.collection<Cart>('cart').find({ userId: userObjectId }).toArray();

    // Return all quantities to products
    for (const item of cartItems) {
      await db.collection<Product>('products').updateOne(
        { _id: item.productId },
        { $inc: { quantity: item.quantity }, $set: { updatedAt: new Date() } }
      );
    }

    await db.collection<Cart>('cart').deleteMany({ userId: userObjectId });

    res.json({ success: true, message: 'Cart emptied' });
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getCartItemCount = async (req: Request, res: Response): Promise<void> => {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      res.json({ total: 0 });
      return;
    }

    const db = getDatabase();
    const userObjectId = new ObjectId(userId);

    const result = await db.collection<Cart>('cart').aggregate([
      { $match: { userId: userObjectId } },
      { $group: { _id: null, total: { $sum: '$quantity' } } },
    ]).toArray();

    const total = result.length > 0 ? result[0].total : 0;
    res.json({ total });
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};
