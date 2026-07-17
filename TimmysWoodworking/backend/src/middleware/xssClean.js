import xss from 'xss';

const cleanValue = (value) => {
  if (typeof value === 'string') return xss(value.trim());
  if (Array.isArray(value)) return value.map(cleanValue);
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([key, val]) => [key, cleanValue(val)]));
  }
  return value;
};

export const xssClean = (req, res, next) => {
  if (req.body) req.body = cleanValue(req.body);
  if (req.params) req.params = cleanValue(req.params);
  if (req.query) {
    const cleanedQuery = cleanValue({ ...req.query });
    for (const key of Object.keys(req.query)) delete req.query[key];
    Object.assign(req.query, cleanedQuery);
  }
  next();
};
