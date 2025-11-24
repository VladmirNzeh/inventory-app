import dotenv from 'dotenv';
import connectToDatabase from './lib/db';
import { Item } from './models/Item';

dotenv.config();

const items = [
  { name: "Laptop", category: "Electronics", quantity: 10, priceCents: 1200 * 100 },
  { name: "Office Chair", category: "Furniture", quantity: 15, priceCents: 150 * 100 },
  { name: "Notebook", category: "Stationery", quantity: 100, priceCents: Math.round(3.5 * 100) },
  { name: "Smartphone", category: "Electronics", quantity: 25, priceCents: 850 * 100 },
  { name: "Desk Lamp", category: "Lighting", quantity: 30, priceCents: 45 * 100 },
  { name: "Water Bottle", category: "Accessories", quantity: 50, priceCents: 12 * 100 },
  { name: "Backpack", category: "Bags", quantity: 20, priceCents: 60 * 100 },
];

const seed = async () => {
  try {
    await connectToDatabase(process.env.MONGODB_URI || '');

    // Clear existing items (optional)
    await Item.deleteMany({});
    console.log('🗑️ Cleared existing items');

    // Insert new items
    await Item.insertMany(items);
    console.log('✅ Seeded items successfully');

    process.exit(0);
  } catch (err) {
    console.error('❌ Seeding failed', err);
    process.exit(1);
  }
};

seed();
