import axios from 'axios';
const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api' });
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('tw_admin_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});
export const authApi = { login: (payload) => api.post('/auth/login', payload).then((r) => r.data), profile: () => api.get('/auth/profile').then((r) => r.data), updateCredentials: (payload) => api.patch('/auth/credentials', payload).then((r) => r.data) };
export const dashboardApi = { stats: () => api.get('/dashboard').then((r) => r.data) };
export const adminProductApi = { list: () => api.get('/products/admin/all').then((r) => r.data), create: (data) => api.post('/products', data).then((r) => r.data), update: (id, data) => api.put(`/products/${id}`, data).then((r) => r.data), remove: (id) => api.delete(`/products/${id}`).then((r) => r.data) };
export const adminCategoryApi = { list: () => api.get('/categories/admin/all').then((r) => r.data), create: (data) => api.post('/categories', data).then((r) => r.data), update: (id, data) => api.put(`/categories/${id}`, data).then((r) => r.data), remove: (id) => api.delete(`/categories/${id}`).then((r) => r.data) };
export const adminOrderApi = { list: () => api.get('/orders').then((r) => r.data), updateStatus: (id, status) => api.patch(`/orders/${id}/status`, { status }).then((r) => r.data) };
export const adminCustomerApi = { list: () => api.get('/customers').then((r) => r.data) };
export const adminMessageApi = { list: () => api.get('/contact').then((r) => r.data), update: (id, data) => api.patch(`/contact/${id}`, data).then((r) => r.data) };
export const adminCustomOrderApi = { list: (params) => api.get('/custom-orders', { params }).then((r) => r.data), update: (id, data) => api.patch(`/custom-orders/${id}`, data).then((r) => r.data), remove: (id) => api.delete(`/custom-orders/${id}`).then((r) => r.data) };
export const adminFaqApi = { list: (params) => api.get('/faqs', { params }).then((r) => r.data), create: (data) => api.post('/faqs', data).then((r) => r.data), update: (id, data) => api.put(`/faqs/${id}`, data).then((r) => r.data), remove: (id) => api.delete(`/faqs/${id}`).then((r) => r.data) };
export const settingsApi = { get: () => api.get('/settings').then((r) => r.data), update: (data) => api.put('/settings', data).then((r) => r.data) };
export default api;
