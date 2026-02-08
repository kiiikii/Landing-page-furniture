import axios from 'axios';

const setApi = axios.create({
  baseURL: 'https://lumoshive-api-furniture.vercel.app/api',
  timeout: 10000,
});

// Interceptor untuk menangani error secara global (UX: Notifikasi error yang konsisten)
setApi.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export const getHeader = () => setApi.get('/header')
export const getData = () => setApi.get('/data')
export const getCategory = () => setApi.get('/category')
export const getProduct = () => setApi.get('/product')
export const getTestimonial = () => setApi.get('/testimonials')
export const postSubsEmail = (data) => setApi.post('/subscribe', data)

export default setApi;
  