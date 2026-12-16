// Centralized API URL configuration
export const isLocal = typeof window !== 'undefined' && (
  window.location.hostname === 'localhost' || 
  window.location.hostname === '127.0.0.1'
);

export const PROD_API_URL = process.env.REACT_APP_API_URL || 'https://kongu.ac.in';

export const API_URL = isLocal 
  ? (process.env.REACT_APP_LOCAL_API_URL || 'http://localhost:8000')
  : PROD_API_URL;

// Keep localhost fallback pointed at CORS-enabled api.kongu.edu, while production stays strictly same-origin.
export const REMOTE_FALLBACK_API_URL = isLocal ? 'https://api.kongu.edu' : PROD_API_URL;

export const normalizeApiUrl = (url, baseUrl = API_URL) => {
  if (!url || typeof url !== 'string') return url;
  if (!isLocal && /^https?:\/\/api\.kongu\.edu(\/|$)/i.test(url)) {
    return url.replace(/^https?:\/\/api\.kongu\.edu/i, baseUrl.replace(/\/+$/, ''));
  }
  return url;
};

export default API_URL;
