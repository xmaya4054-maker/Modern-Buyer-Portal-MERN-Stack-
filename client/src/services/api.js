import axios from 'axios';

const API = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api',
});

// Add a request interceptor to attach JWT token
API.interceptors.request.use((req) => {
  const token = localStorage.getItem('token');
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

// Authentication APIs
export const registerUser = (userData) => API.post('/auth/register', userData);
export const loginUser = (userData) => API.post('/auth/login', userData);

// Favourites
export const getFavourites = () => API.get('/favourites');
export const addFavourite = (favouriteData) => API.post('/favourites', favouriteData);
export const removeFavourite = (id) => API.delete(`/favourites/${id}`);

// Properties
export const getProperties = () => API.get('/properties');
export const createProperty = (propertyData) => API.post('/properties', propertyData);
export const updateProperty = (id, propertyData) => API.put(`/properties/${id}`, propertyData);
export const deleteProperty = (id) => API.delete(`/properties/${id}`);

// Admin Analytics
export const getAdminStats = () => API.get('/admin/stats');

export default API;
