import Customer from '../models/Customer.js';
import Order from '../models/Order.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const listCustomers = asyncHandler(async (req, res) => res.json(await Customer.find().sort('-createdAt')));
export const getCustomer = asyncHandler(async (req, res) => {
  const customer = await Customer.findById(req.params.id);
  const orders = await Order.find({ customer: req.params.id }).populate('items').sort('-createdAt');
  res.json({ customer, orders });
});
