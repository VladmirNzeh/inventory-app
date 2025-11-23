// src/controllers/itemsController.ts
import { Request, Response } from 'express';
import { Item, IItem } from '../models/Item';
import { createItemSchema, updateItemSchema } from '../validation/itemSchema';

export const createItem = async (req: Request, res: Response) => {
  try {
    const parseResult = createItemSchema.safeParse(req.body);
    if (!parseResult.success) {
      return res.status(400).json({ errors: parseResult.error.flatten() });
    }

    const { name, category, quantity, price } = parseResult.data;
    const priceCents = Math.round(price * 100);

    const item = new Item({ name, category, quantity, priceCents });
    await item.save();

    return res.status(201).json({ item });
  } catch (err: any) {
    console.error('createItem error', err);
    return res.status(500).json({ error: 'Server error' });
  }
};

export const listItems = async (_req: Request, res: Response) => {
  try {
    const items = await Item.find().sort({ createdAt: -1 }).lean();
    return res.json({ items });
  } catch (err) {
    console.error('listItems error', err);
    return res.status(500).json({ error: 'Server error' });
  }
};

export const getItem = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const item = await Item.findById(id).lean();
    if (!item) return res.status(404).json({ error: 'Not found' });
    return res.json({ item });
  } catch (err) {
    console.error('getItem error', err);
    return res.status(500).json({ error: 'Server error' });
  }
};

export const updateItem = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const parseResult = updateItemSchema.safeParse(req.body);

    if (!parseResult.success) {
      return res.status(400).json({ errors: parseResult.error.flatten() });
    }

    const data = parseResult.data;
    const update: Partial<IItem> = {};

    if (data.name !== undefined) update.name = data.name;
    if (data.category !== undefined) update.category = data.category;
    if (data.quantity !== undefined) update.quantity = data.quantity;
    if (data.price !== undefined) update.priceCents = Math.round(data.price * 100);

    const updated = await Item.findByIdAndUpdate(id, update, { new: true }).lean();
    if (!updated) return res.status(404).json({ error: 'Not found' });

    return res.json({ item: updated });
  } catch (err) {
    console.error('updateItem error', err);
    return res.status(500).json({ error: 'Server error' });
  }
};

export const deleteItem = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const deleted = await Item.findByIdAndDelete(id).lean();
    if (!deleted) return res.status(404).json({ error: 'Not found' });
    return res.json({ message: 'Deleted' });
  } catch (err) {
    console.error('deleteItem error', err);
    return res.status(500).json({ error: 'Server error' });
  }
};
