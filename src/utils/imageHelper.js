const RAW_API_URL = ((typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')) ? 'http://localhost:8000' : (process.env.REACT_APP_API_URL || 'https://api.kongu.edu'));
const API_URL = RAW_API_URL.replace(/\/+$/, '');
const LIVE_API_URL = 'https://api.kongu.edu';

/**
 * Normalizes and formats image URLs for static assets and dynamic uploads from backend API.
 * @param {string} imagePath - The path or URL of the image.
 * @param {string} fallbackImage - Fallback image URL/import if path is missing or invalid.
 * @returns {string} Fully resolved image URL.
 */
export const getFormattedImageUrl = (imagePath, fallbackImage = null) => {
  if (!imagePath || typeof imagePath !== 'string' || imagePath.trim() === '' || imagePath.toLowerCase() === 'n/a') {
    return fallbackImage;
  }

  const cleanPath = imagePath.trim();

  // Filter out any internal Linways or private API endpoints that require auth headers or return 400/403/failed
  if (
    cleanPath.includes('profile-picture') ||
    cleanPath.startsWith('/api/v1/') ||
    cleanPath.startsWith('api/v1/') ||
    cleanPath.includes('/staffs/') ||
    (cleanPath.includes('token=') && !cleanPath.startsWith('http'))
  ) {
    return fallbackImage;
  }

  // 1. Absolute HTTP/HTTPS or Data URLs
  if (cleanPath.startsWith('http://') || cleanPath.startsWith('https://') || cleanPath.startsWith('data:')) {
    if (cleanPath.includes('linways.com') && cleanPath.includes('profile-picture')) {
      return fallbackImage;
    }
    // If it's a localhost upload url, rewrite to production api so uploaded images load in local dev
    if (cleanPath.includes('localhost:8000/uploads/') || cleanPath.includes('127.0.0.1:8000/uploads/')) {
      return cleanPath.replace(/http:\/\/(localhost|127\.0\.0\.1):8000/, LIVE_API_URL);
    }
    return cleanPath;
  }

  // 2. Upload paths from Admin panel (/uploads/...) -> always resolve to live API_URL / LIVE_API_URL
  if (cleanPath.includes('uploads/')) {
    const uploadIndex = cleanPath.indexOf('uploads/');
    const relativeUpload = '/' + cleanPath.substring(uploadIndex);
    const base = (API_URL.includes('localhost') || API_URL.includes('127.0.0.1')) ? LIVE_API_URL : API_URL;
    return `${base}${relativeUpload}`;
  }

  // 3. Static asset paths containing 'assets' (e.g. "../../../assets/...", "assets/...")
  if (cleanPath.includes('assets')) {
    const assetsIndex = cleanPath.indexOf('assets');
    const relativeAssetPath = '/' + cleanPath.substring(assetsIndex);
    return relativeAssetPath;
  }

  // 4. Other backend paths
  const normalizedUploadPath = cleanPath.startsWith('/') ? cleanPath : `/${cleanPath}`;
  const base = (API_URL.includes('localhost') || API_URL.includes('127.0.0.1')) ? LIVE_API_URL : API_URL;
  return `${base}${normalizedUploadPath}`;
};
