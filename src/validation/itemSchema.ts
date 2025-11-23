// src/validation/itemSchema.ts
import { z } from 'zod';

export const createItemSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  category: z.string().min(1, 'Category is required'),
  // Accept numeric strings from forms; coerce to number
  quantity: z.coerce.number().int().nonnegative('Quantity must be a non-negative integer'),
  // Accept decimal or integer, coerce to number then convert to cents
  price: z.coerce
    .number()
    .nonnegative('Price must be >= 0')
});

export const updateItemSchema = z.object({
  name: z.string().min(1).optional(),
  category: z.string().min(1).optional(),
  quantity: z.coerce.number().int().nonnegative().optional(),
  price: z.coerce.number().nonnegative().optional()
});
