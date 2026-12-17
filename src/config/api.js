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

// Prefix backend-uploaded files (/uploads/...) with the responding API base, while
// leaving frontend public files (/files/..., /assets/...) root-relative on the host.
export const resolveBackendFileUrl = (path, baseUrl = API_URL) => {
  if (!path || typeof path !== 'string') return '#';
  const trimmed = path.trim();
  if (!trimmed) return '#';
  if (/^https?:\/\//i.test(trimmed)) return normalizeApiUrl(trimmed, baseUrl);
  const cleanPath = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
  if (cleanPath.startsWith('/uploads/')) {
    return `${(baseUrl || API_URL).replace(/\/+$/, '')}${cleanPath}`;
  }
  return cleanPath;
};

export const fetchJsonWithFallback = async (path, options) => {
  const bases = API_URL !== REMOTE_FALLBACK_API_URL ? [API_URL, REMOTE_FALLBACK_API_URL] : [API_URL];
  let lastError;
  for (const base of bases) {
    try {
      const res = await fetch(`${base}${path}`, options);
      if (res.ok) {
        return { data: await res.json(), baseUrl: base };
      }
      lastError = new Error(`HTTP ${res.status} for ${path}`);
    } catch (err) {
      lastError = err;
    }
  }
  throw lastError || new Error(`Request failed for ${path}`);
};

export default API_URL;
