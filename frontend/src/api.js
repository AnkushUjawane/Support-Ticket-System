import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

const api = axios.create({
  baseURL: `${API_URL}/api`,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const createTicket = (data) => api.post('/tickets/', data);
export const getTickets = (params) => api.get('/tickets/', { params });
export const updateTicket = (id, data) => api.patch(`/tickets/${id}/`, data);
export const classifyTicket = (description) => api.post('/tickets/classify/', { description });
export const getStats = () => api.get('/tickets/stats/');

export default api;
