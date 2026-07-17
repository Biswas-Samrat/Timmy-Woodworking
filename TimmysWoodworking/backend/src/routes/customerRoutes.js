import express from 'express';
import { getCustomer, listCustomers } from '../controllers/customerController.js';
import { protect } from '../middleware/authMiddleware.js';
const router = express.Router();
router.get('/', protect, listCustomers);
router.get('/:id', protect, getCustomer);
export default router;
