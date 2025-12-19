import { apiClient } from './apiClient';

export const exhibitionsApi = {
  getAll: () => apiClient.get('/exhibitions'),
  getById: (id) => apiClient.get(`/exhibitions/${id}`),
  create: (data) => apiClient.post('/exhibitions', data),
  update: (data) => apiClient.put('/exhibitions', data),
  updateStatus: (data) => apiClient.patch('/exhibitions/status', data),
  delete: (id) => apiClient.delete(`/exhibitions/${id}`)
};