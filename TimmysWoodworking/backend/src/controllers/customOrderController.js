import CustomOrder from '../models/CustomOrder.js';
import { deleteCloudinaryImage, uploadBufferToCloudinary } from '../services/cloudinaryService.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const parseBoolean = (value) => value === true || value === 'true' || value === 'Yes';
const parseNumber = (value) => value === '' || value === undefined ? undefined : Number(value);

export const createCustomOrder = asyncHandler(async (req, res) => {
  const referenceImages = [];
  for (const file of req.files || []) {
    const image = await uploadBufferToCloudinary(file.buffer, 'timmys-woodworking/custom-orders');
    referenceImages.push({ ...image, originalName: file.originalname });
  }

  const customOrder = await CustomOrder.create({
    ...req.body,
    dimensions: {
      length: req.body.length,
      width: req.body.width,
      height: req.body.height,
      depth: req.body.depth,
      unit: req.body.unit || 'Inches'
    },
    budget: {
      min: parseNumber(req.body.minBudget),
      max: parseNumber(req.body.maxBudget)
    },
    deliveryNeeded: parseBoolean(req.body.deliveryNeeded),
    installationRequired: parseBoolean(req.body.installationRequired),
    options: {
      needDesignSuggestions: parseBoolean(req.body.needDesignSuggestions),
      urgentProject: parseBoolean(req.body.urgentProject),
      commercialProject: parseBoolean(req.body.commercialProject),
      residentialProject: parseBoolean(req.body.residentialProject)
    },
    referenceImages
  });

  res.status(201).json(customOrder);
});

export const listCustomOrders = asyncHandler(async (req, res) => {
  const query = {};
  if (req.query.status) query.status = req.query.status;
  if (req.query.search) {
    const regex = { $regex: req.query.search, $options: 'i' };
    query.$or = [
      { firstName: regex },
      { lastName: regex },
      { email: regex },
      { projectName: regex },
      { furnitureType: regex },
      { projectType: regex }
    ];
  }
  res.json(await CustomOrder.find(query).sort('-createdAt'));
});

export const getCustomOrder = asyncHandler(async (req, res) => {
  const customOrder = await CustomOrder.findById(req.params.id);
  if (!customOrder) {
    res.status(404);
    throw new Error('Custom order not found');
  }
  res.json(customOrder);
});

export const updateCustomOrder = asyncHandler(async (req, res) => {
  const customOrder = await CustomOrder.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!customOrder) {
    res.status(404);
    throw new Error('Custom order not found');
  }
  res.json(customOrder);
});

export const deleteCustomOrder = asyncHandler(async (req, res) => {
  const customOrder = await CustomOrder.findById(req.params.id);
  if (!customOrder) {
    res.status(404);
    throw new Error('Custom order not found');
  }
  await Promise.all((customOrder.referenceImages || []).map((image) => image.publicId ? deleteCloudinaryImage(image.publicId) : null));
  await customOrder.deleteOne();
  res.json({ message: 'Custom order deleted' });
});
