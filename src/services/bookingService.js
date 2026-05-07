import api from './api.js';

export const fetchBookings = async (customerId) => {
  const response = await api.get('/bookings', { params: { customerId } });
  return response.data;
};

export const createBooking = async (payload) => {
  const response = await api.post('/bookings', payload);
  return response.data;
};

export const updateBooking = async (id, payload) => {
  const response = await api.put(`/bookings/${id}`, payload);
  return response.data;
};
