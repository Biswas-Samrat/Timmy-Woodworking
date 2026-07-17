import axios from 'axios';

const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api' });
export const productApi = {
  list: (params) => api.get('/products', { params }).then((r) => r.data),
  featured: () => api.get('/products/featured').then((r) => r.data),
  details: (slug) => api.get(`/products/${slug}`).then((r) => r.data)
};
export const categoryApi = { list: () => api.get('/categories').then((r) => r.data) };
export const orderApi = { create: (payload) => api.post('/orders', payload).then((r) => r.data) };
export const contactApi = { create: (payload) => api.post('/contact', payload).then((r) => r.data) };
export const customOrderApi = { create: (payload) => api.post('/custom-orders', payload).then((r) => r.data) };
export const faqApi = { list: (params) => api.get('/faqs', { params }).then((r) => r.data) };
export const settingsApi = { get: () => api.get('/settings').then((r) => r.data) };
export default api;
