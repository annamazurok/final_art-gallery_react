import { apiClient } from './apiClient';

export const artistsApi = {
  getAll: () => apiClient.get('/artists'),
  getById: (id) => apiClient.get(`/artists/${id}`),
  create: (data) => apiClient.post('/artists', data),
  update: (data) => apiClient.put('/artists', data),
  delete: (id) => apiClient.delete(`/artists/${id}`)
};