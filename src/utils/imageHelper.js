const API_URL = process.env.REACT_APP_API_URL || (typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') ? 'http://localhost:8000' : 'https://api.kongu.edu');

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

  // 2. Relative paths from static JSON (e.g. "../../../assets/images/...") -> convert to "/assets/images/..."
  if (cleanPath.includes('/assets/')) {
    const assetsIndex = cleanPath.indexOf('/assets/');
    return cleanPath.substring(assetsIndex);
  }

  // 3. Root asset paths (/assets/...)
  if (cleanPath.startsWith('/assets') || cleanPath.startsWith('assets')) {
    return cleanPath.startsWith('/') ? cleanPath : `/${cleanPath}`;
  }

  // 4. Backend upload paths (/uploads/...) -> prefix with API_URL
  const normalizedUploadPath = cleanPath.startsWith('/') ? cleanPath : `/${cleanPath}`;
  return `${API_URL}${normalizedUploadPath}`;
};
