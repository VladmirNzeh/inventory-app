// src/lib/db.ts
import mongoose from 'mongoose';

const connectToDatabase = async (uri: string) => {
  if (!uri) throw new Error('MONGODB_URI is not set');

  // Use existing connection if already connected (avoid duplicate)
  if (mongoose.connection.readyState >= 1) {
    return;
  }

  await mongoose.connect(uri, {
    // options are optional as mongoose 7 uses sensible defaults
  });

  console.log('✅ Connected to MongoDB');
};

export default connectToDatabase;
