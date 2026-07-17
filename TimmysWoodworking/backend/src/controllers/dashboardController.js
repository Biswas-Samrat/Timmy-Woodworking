import Order from '../models/Order.js';
import Product from '../models/Product.js';
import Customer from '../models/Customer.js';
import CustomOrder from '../models/CustomOrder.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const dashboardStats = asyncHandler(async (req, res) => {
  const [orders, totalProducts, customers, pendingOrders, recentOrders, customOrders, pendingCustomOrders, recentCustomers] = await Promise.all([
    Order.find(),
    Product.countDocuments(),
    Customer.countDocuments(),
    Order.countDocuments({ status: 'Pending' }),
    Order.find().populate('customer').sort('-createdAt').limit(8),
    CustomOrder.countDocuments(),
    CustomOrder.countDocuments({ status: { $in: ['New', 'In Review'] } }),
    Customer.find().sort('-createdAt').limit(6)
  ]);
  const totalRevenue = orders.reduce((sum, order) => sum + (order.total || 0), 0);
  res.json({ totalOrders: orders.length, totalRevenue, totalProducts, pendingOrders, customers, recentOrders, customOrders, pendingCustomOrders, recentCustomers });
});
