// Centralized API URL configuration
export const isLocal = typeof window !== 'undefined' && (
  window.location.hostname === 'localhost' || 
  window.location.hostname === '127.0.0.1'
);

export const API_URL = isLocal 
  ? (process.env.REACT_APP_LOCAL_API_URL || 'http://localhost:8000')
  : (process.env.REACT_APP_API_URL || 'https://api.kongu.edu');

export default API_URL;
