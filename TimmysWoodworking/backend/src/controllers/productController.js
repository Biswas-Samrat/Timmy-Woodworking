import Product from '../models/Product.js';
import Category from '../models/Category.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { uploadBufferToCloudinary, deleteCloudinaryImage } from '../services/cloudinaryService.js';

export const listProducts = asyncHandler(async (req, res) => {
  const page = Number(req.query.page || 1);
  const limit = Number(req.query.limit || 9);
  const query = { isActive: true };
  if (req.query.search) query.name = { $regex: req.query.search, $options: 'i' };
  if (req.query.category) query.category = req.query.category;
  if (req.query.categoryName) {
    const category = await Category.findOne({ name: { $regex: `^${req.query.categoryName}$`, $options: 'i' } });
    query.category = category?._id || null;
  }
  if (req.query.featured === 'true') query.featured = true;
  if (req.query.availability === 'in_stock') query.stock = { $gt: 0 };
  if (req.query.availability === 'out_of_stock') query.stock = { $lte: 0 };
  if (req.query.minPrice || req.query.maxPrice) query.price = { ...(req.query.minPrice && { $gte: Number(req.query.minPrice) }), ...(req.query.maxPrice && { $lte: Number(req.query.maxPrice) }) };
  const sortMap = { newest: '-createdAt', oldest: 'createdAt', featured: '-featured -createdAt', price_asc: 'price', price_desc: '-price', name: 'name' };
  const total = await Product.countDocuments(query);
  const products = await Product.find(query).populate('category').sort(sortMap[req.query.sort] || '-createdAt').skip((page - 1) * limit).limit(limit);
  res.json({ products, page, pages: Math.ceil(total / limit), total });
});

export const featuredProducts = asyncHandler(async (req, res) => {
  const products = await Product.find({ featured: true, isActive: true }).populate('category').limit(8).sort('-createdAt');
  res.json(products);
});

export const getProduct = asyncHandler(async (req, res) => {
  const product = await Product.findOne({ slug: req.params.slug, isActive: true }).populate('category');
  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }
  res.json(product);
});

export const adminListProducts = asyncHandler(async (req, res) => {
  const products = await Product.find().populate('category').sort('-createdAt');
  res.json(products);
});

export const createProduct = asyncHandler(async (req, res) => {
  const images = [];
  for (const file of req.files || []) images.push(await uploadBufferToCloudinary(file.buffer, 'timmys-woodworking/products'));
  const product = await Product.create(normalizeProductPayload(req.body, images));
  res.status(201).json(product);
});

export const updateProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }
  Object.assign(product, normalizeProductPayload(req.body));
  for (const file of req.files || []) product.images.push(await uploadBufferToCloudinary(file.buffer, 'timmys-woodworking/products'));
  await product.save();
  res.json(product);
});

export const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }
  await Promise.all(product.images.map((image) => deleteCloudinaryImage(image.publicId)));
  await product.deleteOne();
  res.json({ message: 'Product deleted' });
});

const parseList = (value) => Array.isArray(value) ? value : String(value || '').split(',').map((item) => item.trim()).filter(Boolean);
const parseJSON = (value) => {
  if (!value || typeof value === 'object') return value || {};
  try { return JSON.parse(value); } catch { return {}; }
};
const parseBoolean = (value) => value === true || value === 'true' || value === 'on' || value === 'Yes';
const normalizeProductPayload = (body, images) => ({
  ...body,
  price: Number(body.price || 0),
  stock: Number(body.stock || 0),
  featured: parseBoolean(body.featured),
  isActive: body.isActive === undefined ? true : parseBoolean(body.isActive),
  materials: parseList(body.materials),
  dimensions: parseJSON(body.dimensions),
  ...(images ? { images } : {})
});
