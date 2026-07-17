import express from 'express';
import { createContactMessage, listContactMessages, updateContactMessage } from '../controllers/contactController.js';
import { protect } from '../middleware/authMiddleware.js';
const router = express.Router();
router.post('/', createContactMessage);
router.get('/', protect, listContactMessages);
router.patch('/:id', protect, updateContactMessage);
export default router;
