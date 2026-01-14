import { ObjectId } from 'mongodb';

export interface User {
  _id?: ObjectId;
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  role: 'user' | 'admin';
  createdAt?: Date;
  updatedAt?: Date;
}

export interface Product {
  _id?: ObjectId;
  quantity: number;
  model: string;
  // image?: string;
  price: number;
  discount: number;
  ordered: number;
  name: string;
  description: string;
  url?: string;
  viewed: number;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface Cart {
  _id?: ObjectId;
  userId: ObjectId;
  productId: ObjectId;
  quantity: number;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface AuthRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
}

export interface JwtPayload {
  userId: string;
  email: string;
  role: string;
}

export interface ProductQuery {
  page?: number;
  limit?: number;
  sale?: boolean;
}

export interface CartItemResponse {
  productId: string;
  productName: string;
  productImage: string;
  productPrice: number;
  productDiscount: number;
  quantity: number;
  subtotal: number;
}

declare global {
  namespace Express {
    interface Request {
      user?: JwtPayload;
    }
  }
}
