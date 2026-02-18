import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Product Services
export const productService = {
  getAllProducts: () => api.get('/products'),
  getProductById: (id) => api.get(`/products/${id}`),
  createProduct: (productData) => {
    if (productData instanceof FormData) {
      return axios.post(`${API_BASE_URL}/products`, productData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
    }
    return api.post('/products', productData);
  },
  updateProduct: (id, productData) => {
    if (productData instanceof FormData) {
      return axios.put(`${API_BASE_URL}/products/${id}`, productData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
    }
    return api.put(`/products/${id}`, productData);
  },
  deleteProduct: (id) => api.delete(`/products/${id}`),
  getLowStockProducts: () => api.get('/products/low-stock/list'),
};

// Order Services
export const orderService = {
  getAllOrders: () => api.get('/orders'),
  getOrderById: (id) => api.get(`/orders/${id}`),
  createOrder: (order) => api.post('/orders', order),
  updateOrder: (id, order) => api.put(`/orders/${id}`, order),
  deleteOrder: (id) => api.delete(`/orders/${id}`),
  getTotalRevenue: () => api.get('/orders/revenue/total'),
};

// Sales Services
export const salesService = {
  getAllSalesData: () => api.get('/sales'),
  saveSalesData: (data) => api.post('/sales', data),
  getSalesDataByDateRange: (startDate, endDate) => 
    api.get('/sales/date-range', { params: { startDate, endDate } }),
};

// Dashboard Services
export const dashboardService = {
  getDashboardMetrics: () => api.get('/dashboard/metrics'),
};

export default api;
