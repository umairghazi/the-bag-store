import { Request, Response } from 'express';
import { ObjectId } from 'mongodb';
import { getDatabase } from '../config/database';
import { Product, Cart } from '../types';
import { productSchema, updateProductSchema } from '../utils/validation';
import { promises as fs } from 'fs';
import path from 'path';

const UPLOAD_DIR = process.env.UPLOAD_DIR || './uploads';

// Ensure upload directory exists
(async () => {
  try {
    await fs.access(path.join(process.cwd(), UPLOAD_DIR));
  } catch {
    await fs.mkdir(path.join(process.cwd(), UPLOAD_DIR), { recursive: true });
  }
})();

export const createProduct = async (req: Request, res: Response): Promise<void> => {
  try {
    // if (!req.file) {
    //   res.status(400).json({ error: 'No file uploaded' });
    //   return;
    // }

    const productData = {
      quantity: parseInt(req.body.quantity) || 0,
      model: req.body.model || '',
      image: req.body.image || '',
      price: parseFloat(req.body.price) || 0,
      discount: parseFloat(req.body.discount) || 0,
      name: req.body.name || '',
      description: req.body.description || '',
      url: req.body.url || '',
    };

    const validated = productSchema.parse({
      ...productData,
      // image: req.file.filename,
    });

    // const fileName = `${Date.now()}-${req.file.originalname}`;
    // const filePath = path.join(process.cwd(), UPLOAD_DIR, fileName);
    // await fs.writeFile(filePath, req.file.buffer);

    const db = getDatabase();
    const newProduct: Product = {
      ...validated,
      // image: `/uploads/${fileName}`,
      ordered: 0,
      viewed: 0,
      description: validated.description || '',
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const result = await db.collection<Product>('products').insertOne(newProduct);
    newProduct._id = result.insertedId;

    res.status(201).json({ success: true, product: newProduct });
  } catch (error: any) {
    if (error.name === 'ZodError') {
      res.status(400).json({ error: 'Validation error', details: error.errors });
      return;
    }
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const updateProduct = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const db = getDatabase();

    const productData: any = {};
    if (req.body.quantity !== undefined) productData.quantity = parseInt(req.body.quantity);
    if (req.body.model) productData.model = req.body.model;
    if (req.body.image !== undefined) productData.image = req.body.image;
    if (req.body.price !== undefined) productData.price = parseFloat(req.body.price);
    if (req.body.discount !== undefined) productData.discount = parseFloat(req.body.discount);
    if (req.body.name) productData.name = req.body.name;
    if (req.body.description !== undefined) productData.description = req.body.description;
    if (req.body.url !== undefined) productData.url = req.body.url;

    // Handle image upload if provided
    if (req.file) {
      const fileName = `${Date.now()}-${req.file.originalname}`;
      const filePath = path.join(process.cwd(), UPLOAD_DIR, fileName);
      await fs.writeFile(filePath, req.file.buffer);
      productData.image = `/uploads/${fileName}`;
    }

    const validated = updateProductSchema.parse(productData);
    // validated.updatedAt = new Date();

    const result = await db.collection<Product>('products').findOneAndUpdate(
      { _id: new ObjectId(id) },
      { $set: validated },
      { returnDocument: 'after' }
    );

    if (!result) {
      res.status(404).json({ error: 'Product not found' });
      return;
    }

    res.json({ success: true, product: result });
  } catch (error: any) {
    if (error.name === 'ZodError') {
      res.status(400).json({ error: 'Validation error', details: error.errors });
      return;
    }
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const deleteProduct = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const db = getDatabase();
    const productObjectId = new ObjectId(id);

    // Remove product from all carts first
    await db.collection<Cart>('cart').deleteMany({ productId: productObjectId });

    const result = await db.collection<Product>('products').deleteOne({ _id: productObjectId });

    if (result.deletedCount === 0) {
      res.status(404).json({ error: 'Product not found' });
      return;
    }

    res.json({ success: true, message: 'Product deleted' });
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getAllProductsAdmin = async (req: Request, res: Response): Promise<void> => {
  try {
    const { page = '1', limit = '10' } = req.query;
    const skip = (Number(page) - 1) * Number(limit);

    const db = getDatabase();
    const products = await db
      .collection<Product>('products')
      .find()
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit))
      .toArray();

    const total = await db.collection<Product>('products').countDocuments();

    res.json({
      products,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total,
        totalPages: Math.ceil(total / Number(limit)),
      },
    });
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};
