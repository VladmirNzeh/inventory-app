// src/index.ts
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectToDatabase from './lib/db';
import itemsRoutes from './routes/itemsRoutes';

import path from 'path';
dotenv.config();

const app = express();
const port = process.env.PORT ? Number(process.env.PORT) : 4000;

app.use(cors());
app.use(express.json());

// serve static frontend (mount here)
app.use(express.static(path.join(__dirname, '../public/index.html')));
// health
app.get('/health', (_req, res) => res.json({ status: 'ok' }));
// routes
app.use('/api/items', itemsRoutes);

// start server after DB connection
const start = async () => {
  try {
    await connectToDatabase(process.env.MONGODB_URI || '');
    app.listen(port, () => {
      console.log(`🚀 Server listening on http://localhost:${port}`);
    });
  } catch (err) {
    console.error('Failed to start server', err);
    process.exit(1);
  }
};

start();
