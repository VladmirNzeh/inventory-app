// src/routes/itemsRoutes.ts
import { Router } from 'express';
import {
  createItem,
  listItems,
  getItem,
  updateItem,
  deleteItem,
} from '../controllers/itemsController';

const router = Router();

router.post('/', createItem);          // Create
router.get('/', listItems);            // Read all
router.get('/:id', getItem);           // Read one
router.put('/:id', updateItem);        // Update
router.delete('/:id', deleteItem);     // Delete

export default router;
