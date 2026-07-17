const sanitizeValue = (value) => {
  if (Array.isArray(value)) return value.map(sanitizeValue);
  if (value && typeof value === 'object') {
    for (const key of Object.keys(value)) {
      const cleanKey = key.replace(/^\$+/, '').replace(/\./g, '_');
      const cleanValue = sanitizeValue(value[key]);
      if (cleanKey !== key) delete value[key];
      value[cleanKey] = cleanValue;
    }
  }
  return value;
};

export const mongoSanitize = (req, res, next) => {
  sanitizeValue(req.body);
  sanitizeValue(req.params);
  sanitizeValue(req.query);
  next();
};
