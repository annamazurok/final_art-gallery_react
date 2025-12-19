import { apiClient } from './apiClient';

export const paintingsApi = {
  getAll: () => apiClient.get('/paintings'),
  getById: (id) => apiClient.get(`/paintings/${id}`),
  getByArtist: (artistId) => apiClient.get(`/paintings/${artistId}/by/artist`),
  create: (data) => apiClient.post('/paintings', data),
  update: (data) => apiClient.put('/paintings', data),
  updateStatus: (data) => apiClient.patch('/paintings/status', data),
  updatePrice: (data) => apiClient.patch('/paintings/price', data),
  delete: (id) => apiClient.delete(`/paintings/${id}`)
};