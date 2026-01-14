import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

export const registerSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
});

export const productSchema = z.object({
  quantity: z.number().int().min(0),
  model: z.string().min(1),
  // image: z.string().min(1),
  price: z.number().positive(),
  discount: z.number().min(0).max(100),
  name: z.string().min(1),
  description: z.string().optional(),
  url: z.string().url().optional().or(z.literal('')),
});

export const updateProductSchema = productSchema.partial();
