const IS_LOCAL = typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');
const PROD_API_URL = process.env.REACT_APP_API_URL || 'https://kongu.ac.in';
const RAW_API_URL = IS_LOCAL ? 'http://localhost:8000' : PROD_API_URL;
const API_URL = RAW_API_URL.replace(/\/+$/, '');
const LIVE_API_URL = (IS_LOCAL ? 'https://api.kongu.edu' : PROD_API_URL).replace(/\/+$/, '');

/**
 * Normalizes and formats image URLs for static assets and dynamic uploads from backend API.
 * @param {string} imagePath - The path or URL of the image.
 * @param {string} fallbackImage - Fallback image URL/import if path is missing or invalid.
 * @returns {string} Fully resolved image URL.
 */
export const getFormattedImageUrl = (imagePath, fallbackImage = null, baseUrl = null) => {
  const effectiveBase = (baseUrl || API_URL).replace(/\/+$/, '');
  if (!imagePath || typeof imagePath !== 'string' || imagePath.trim() === '' || imagePath.toLowerCase() === 'n/a') {
    return fallbackImage;
  }

  let cleanPath = imagePath.trim();

  // Strip accidental local dev hostnames
  if (cleanPath.startsWith('http://localhost:8000') || cleanPath.startsWith('http://127.0.0.1:8000')) {
    cleanPath = cleanPath.replace(/^http:\/\/(localhost|127\.0\.0\.1):8000/, '');
  }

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

  // Expired or broken external CDN/stock URLs
  if (
    cleanPath.includes('freepik.com') ||
    cleanPath.includes('magnific.com') ||
    cleanPath.includes('2151137517') ||
    cleanPath.includes('timess3spore')
  ) {
    return fallbackImage;
  }

  // 1. Absolute HTTP/HTTPS or Data URLs
  if (cleanPath.startsWith('http://') || cleanPath.startsWith('https://') || cleanPath.startsWith('data:')) {
    if (cleanPath.includes('linways.com') && cleanPath.includes('profile-picture')) {
      return fallbackImage;
    }
    if (!IS_LOCAL && /^https?:\/\/api\.kongu\.edu(\/|$)/i.test(cleanPath)) {
      return cleanPath.replace(/^https?:\/\/api\.kongu\.edu/i, effectiveBase);
    }
    return cleanPath;
  }

  // 2. Upload paths from Admin panel (/uploads/...)
  if (cleanPath.includes('uploads/')) {
    const uploadIndex = cleanPath.indexOf('uploads/');
    const relativeUpload = '/' + cleanPath.substring(uploadIndex);
    return `${effectiveBase}${relativeUpload}`;
  }

  // 3. Static asset paths containing 'assets' (e.g. "../../../assets/...", "assets/...")
  if (cleanPath.includes('assets')) {
    const assetsIndex = cleanPath.indexOf('assets');
    const relativeAssetPath = '/' + cleanPath.substring(assetsIndex);
    return relativeAssetPath;
  }

  // 4. Other backend paths
  const normalizedUploadPath = cleanPath.startsWith('/') ? cleanPath : `/${cleanPath}`;
  const base = (effectiveBase.includes('localhost') || effectiveBase.includes('127.0.0.1')) ? LIVE_API_URL : effectiveBase;
  return `${base}${normalizedUploadPath}`;
};

export const getRemoteFallbackImageUrl = (url) => {
  if (!IS_LOCAL || !url || typeof url !== 'string') return null;
  if (/^https?:\/\/(localhost|127\.0\.0\.1):8000(\/|$)/i.test(url)) {
    return url.replace(/^https?:\/\/(localhost|127\.0\.0\.1):8000/i, LIVE_API_URL);
  }
  return null;
};
