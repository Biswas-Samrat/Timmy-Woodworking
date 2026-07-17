import FAQ from '../models/FAQ.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const sortFaqs = (query = {}) => FAQ.find(query).sort('order createdAt');

export const listFaqs = asyncHandler(async (req, res) => {
  const query = req.admin ? {} : { enabled: true };
  if (req.query.search) {
    const regex = { $regex: req.query.search, $options: 'i' };
    query.$or = [{ question: regex }, { answer: regex }];
  }
  res.json(await sortFaqs(query));
});

export const createFaq = asyncHandler(async (req, res) => {
  const faq = await FAQ.create(req.body);
  res.status(201).json(faq);
});

export const updateFaq = asyncHandler(async (req, res) => {
  const faq = await FAQ.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!faq) {
    res.status(404);
    throw new Error('FAQ not found');
  }
  res.json(faq);
});

export const deleteFaq = asyncHandler(async (req, res) => {
  const faq = await FAQ.findById(req.params.id);
  if (!faq) {
    res.status(404);
    throw new Error('FAQ not found');
  }
  await faq.deleteOne();
  res.json({ message: 'FAQ deleted' });
});
