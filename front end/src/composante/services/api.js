import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const axiosInstance = axios.create({
  baseURL: API_URL,
  withCredentials: true
});

export const getSoftwares = () => axiosInstance.get('/softwares').then(r => r.data);
export const getSoftware = (id) => axiosInstance.get(`/softwares/${id}`).then(r => r.data);
export const createBooking = (payload) => axiosInstance.post('/bookings', payload).then(r => r.data);
export const createCheckout = (payload) => axiosInstance.post('/payments/checkout', payload).then(r => r.data);

export default axiosInstance;
