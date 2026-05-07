import api from './api.js';

export const fetchProviders = async (params) => {
  const response = await api.get('/providers', { params });
  return response.data;
};

export const fetchProviderById = async (id) => {
  const response = await api.get(`/providers/${id}`);
  return response.data;
};
