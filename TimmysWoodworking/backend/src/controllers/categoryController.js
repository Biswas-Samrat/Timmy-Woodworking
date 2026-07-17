import Category from '../models/Category.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const listCategories = asyncHandler(async (req, res) => res.json(await Category.find({ isActive: true }).sort('name')));
export const adminListCategories = asyncHandler(async (req, res) => res.json(await Category.find().sort('name')));
export const createCategory = asyncHandler(async (req, res) => res.status(201).json(await Category.create(req.body)));
export const updateCategory = asyncHandler(async (req, res) => res.json(await Category.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true })));
export const deleteCategory = asyncHandler(async (req, res) => {
  await Category.findByIdAndDelete(req.params.id);
  res.json({ message: 'Category deleted' });
});
