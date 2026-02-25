import { Request, Response } from 'express';
import { ObjectId } from 'mongodb';
import { getDatabase } from '../config/database';
import { Product } from '../types';

export const getAllProducts = async (req: Request, res: Response): Promise<void> => {
  try {
    const { page = '1', limit = '10', sale } = req.query;
    const skip = (Number(page) - 1) * Number(limit);

    const db = getDatabase();
    const query: any = {};
    
    if (sale === 'true') {
      query.discount = { $gt: 0 };
    } else if (sale === 'false') {
      query.discount = 0;
    }

    const products = await db
      .collection<Product>('products')
      .find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit))
      .toArray();

    const total = await db.collection<Product>('products').countDocuments(query);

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

export const getProductById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const db = getDatabase();

    const product = await db.collection<Product>('products').findOne({ _id: new ObjectId(id) });

    if (!product) {
      res.status(404).json({ error: 'Product not found' });
      return;
    }

    // Increment view count
    await db.collection<Product>('products').updateOne(
      { _id: new ObjectId(id) },
      { $inc: { viewed: 1 } }
    );

    res.json({ product });
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getSaleProducts = async (req: Request, res: Response): Promise<void> => {
  try {
    const { page = '1', limit = '10' } = req.query;
    const skip = (Number(page) - 1) * Number(limit);

    const db = getDatabase();
    const products = await db
      .collection<Product>('products')
      .find({ discount: { $gt: 0 } })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit))
      .toArray();

    const total = await db.collection<Product>('products').countDocuments({ discount: { $gt: 0 } });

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
