import express from 'express';
import { body } from 'express-validator';
import { login, profile, updateCredentials } from '../controllers/authController.js';
import { protect } from '../middleware/authMiddleware.js';
import { validate } from '../validators/commonValidators.js';
const router = express.Router();
router.post('/login', [body('email').isEmail(), body('password').notEmpty()], validate, login);
router.get('/profile', protect, profile);
router.patch('/credentials', protect, [
  body('email').optional().isEmail(),
  body('currentPassword').notEmpty(),
  body('password').optional({ checkFalsy: true }).isLength({ min: 8 }),
  body('confirmPassword').optional({ checkFalsy: true }).isLength({ min: 8 })
], validate, updateCredentials);
export default router;
