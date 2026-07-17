import express from 'express';
import { body } from 'express-validator';
import { createFaq, deleteFaq, listFaqs, updateFaq } from '../controllers/faqController.js';
import { protect, optionalProtect } from '../middleware/authMiddleware.js';
import { validate } from '../validators/commonValidators.js';

const router = express.Router();
router.get('/', optionalProtect, listFaqs);
router.post('/', protect, [body('question').notEmpty(), body('answer').notEmpty()], validate, createFaq);
router.put('/:id', protect, updateFaq);
router.delete('/:id', protect, deleteFaq);

export default router;
