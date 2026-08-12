const RAW_API_URL = process.env.REACT_APP_API_URL || (typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') ? 'http://localhost:8000' : 'https://kecbackend.navaneeth.space');
const API_URL = RAW_API_URL.replace(/\/+$/, '');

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

  // 1. Absolute HTTP/HTTPS or Data URLs
  if (cleanPath.startsWith('http://') || cleanPath.startsWith('https://') || cleanPath.startsWith('data:')) {
    return cleanPath;
  }

  // 2. Static asset paths containing 'assets' (e.g. "../../../assets/...", "assets/...")
  if (cleanPath.includes('assets')) {
    const assetsIndex = cleanPath.indexOf('assets');
    const relativeAssetPath = '/' + cleanPath.substring(assetsIndex);
    return relativeAssetPath;
  }

  // 3. Backend upload paths (/uploads/...) -> prefix with API_URL
  const normalizedUploadPath = cleanPath.startsWith('/') ? cleanPath : `/${cleanPath}`;
  return `${API_URL}${normalizedUploadPath}`;
};
