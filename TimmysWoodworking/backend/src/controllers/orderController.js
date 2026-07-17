import Customer from '../models/Customer.js';
import Order from '../models/Order.js';
import OrderItem from '../models/OrderItem.js';
import Product from '../models/Product.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { sendOrderEmails } from '../services/emailService.js';

export const createOrder = asyncHandler(async (req, res) => {
  const { customer: customerBody, items, paymentMethod, notes } = req.body;
  if (!items?.length) {
    res.status(400);
    throw new Error('Order must include products');
  }
  let customer = await Customer.findOne({ email: customerBody.email });
  customer = customer ? Object.assign(customer, customerBody) : new Customer(customerBody);
  await customer.save();

  const orderItems = [];
  let subtotal = 0;
  for (const cartItem of items) {
    const product = await Product.findById(cartItem.product);
    if (!product) continue;
    const qty = Math.max(1, Number(cartItem.quantity || 1));
    subtotal += product.price * qty;
    orderItems.push(await OrderItem.create({ product: product._id, name: product.name, image: product.images?.[0]?.url, price: product.price, quantity: qty }));
    product.stock = Math.max(0, product.stock - qty);
    await product.save();
  }
  const shipping = subtotal > 250 ? 0 : 24;
  const order = await Order.create({
    customer: customer._id,
    items: orderItems.map((item) => item._id),
    shippingAddress: customerBody,
    notes,
    paymentMethod,
    subtotal,
    shipping,
    total: subtotal + shipping
  });
  const populated = await Order.findById(order._id).populate('customer').populate('items');
  await sendOrderEmails(populated, customer);
  res.status(201).json(populated);
});

export const listOrders = asyncHandler(async (req, res) => res.json(await Order.find().populate('customer').populate('items').sort('-createdAt')));
export const getOrder = asyncHandler(async (req, res) => res.json(await Order.findById(req.params.id).populate('customer').populate('items')));
export const updateOrderStatus = asyncHandler(async (req, res) => res.json(await Order.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true })));
