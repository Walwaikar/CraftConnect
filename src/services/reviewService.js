import api from './api.js';

export const fetchReviews = async (providerId) => {
  const response = await api.get('/reviews', { params: { providerId } });
  return response.data;
};

export const createReview = async (payload) => {
  const response = await api.post('/reviews', payload);
  return response.data;
};
