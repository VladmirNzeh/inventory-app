// src/models/Item.ts
import mongoose, { Schema, Document } from 'mongoose';

export interface IItem extends Document {
  name: string;
  category: string;
  quantity: number;
  priceCents: number; // store in cents to avoid float problems
  createdAt: Date;
  updatedAt: Date;
}

const ItemSchema: Schema<IItem> = new Schema(
  {
    name: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true },
    quantity: { type: Number, required: true, min: 0 },
    priceCents: { type: Number, required: true, min: 0 }, // integer cents
  },
  { timestamps: true }
);

export const Item = mongoose.models.Item || mongoose.model<IItem>('Item', ItemSchema);
