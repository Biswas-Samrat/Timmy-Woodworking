import multer from 'multer';

const storage = multer.memoryStorage();
const allowedImageTypes = ['image/jpeg', 'image/png', 'image/webp'];
const fileFilter = (req, file, cb) => {
  if (allowedImageTypes.includes(file.mimetype)) cb(null, true);
  else cb(new Error('Only JPG, PNG, and WEBP image files are allowed'));
};

export const upload = multer({ storage, fileFilter, limits: { fileSize: 5 * 1024 * 1024 } });
