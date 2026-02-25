import axios, { InternalAxiosRequestConfig } from 'axios';
import Cookies from 'js-cookie';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests if available
api.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const token = Cookies.get('token');
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth API
export const authAPI = {
  login: async (email: string, password: string) => {
    const response = await api.post('/auth/login', { email, password });
    if (response.data.token) {
      Cookies.set('token', response.data.token, { expires: 7 });
    }
    return response.data;
  },
  register: async (email: string, password: string, firstName: string, lastName: string) => {
    const response = await api.post('/auth/register', {
      email,
      password,
      firstName,
      lastName,
    });
    if (response.data.token) {
      Cookies.set('token', response.data.token, { expires: 7 });
    }
    return response.data;
  },
  logout: () => {
    Cookies.remove('token');
  },
};

// Products API
export const productsAPI = {
  getAll: async (page = 1, limit = 10, sale?: boolean) => {
    const params: any = { page, limit };
    if (sale !== undefined) {
      params.sale = sale.toString();
    }
    const response = await api.get('/products', { params });
    return response.data;
  },
  getById: async (id: string) => {
    const response = await api.get(`/products/${id}`);
    return response.data;
  },
  getSale: async (page = 1, limit = 10) => {
    const response = await api.get('/products/sale', { params: { page, limit } });
    return response.data;
  },
};

// Cart API
export const cartAPI = {
  get: async () => {
    const response = await api.get('/cart');
    return response.data;
  },
  getCount: async () => {
    const response = await api.get('/cart/count');
    return response.data;
  },
  add: async (productId: string) => {
    const response = await api.post('/cart', { productId });
    return response.data;
  },
  remove: async (productId: string) => {
    const response = await api.delete(`/cart/${productId}`);
    return response.data;
  },
  empty: async () => {
    const response = await api.delete('/cart');
    return response.data;
  },
};

// Admin API
export const adminAPI = {
  getAllProducts: async (page = 1, limit = 10) => {
    const response = await api.get('/admin/products', { params: { page, limit } });
    return response.data;
  },
  createProduct: async (formData: any) => {
    const response = await api.post('/admin/products', formData, {
      headers: {
        'Content-Type': 'application/json',
      },
    });
    return response.data;
  },
  updateProduct: async (id: string, formData: any) => {
    const response = await api.put(`/admin/products/${id}`, formData, {
      headers: {
        'Content-Type': 'application/json',
      },
    });
    return response.data;
  },
  deleteProduct: async (id: string) => {
    const response = await api.delete(`/admin/products/${id}`);
    return response.data;
  },
};

export default api;
