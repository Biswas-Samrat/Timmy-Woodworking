import ContactMessage from '../models/ContactMessage.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const createContactMessage = asyncHandler(async (req, res) => res.status(201).json(await ContactMessage.create(req.body)));
export const listContactMessages = asyncHandler(async (req, res) => res.json(await ContactMessage.find().sort('-createdAt')));
export const updateContactMessage = asyncHandler(async (req, res) => res.json(await ContactMessage.findByIdAndUpdate(req.params.id, req.body, { new: true })));
