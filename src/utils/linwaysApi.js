/**
 * Linways API Service Utility for KEC Frontend
 * Centralizes all Linways API endpoints and fetch functions connecting to the backend.
 */

import { API_URL } from '../config/api';

export const API_BASE = API_URL.replace(/\/+$/, '');

// Linways API Endpoints Registry
export const LINWAYS_ENDPOINTS = {
  ALL_STAFFS: `${API_BASE}/kec/linways/staffs`,
  STAFF_REPORT: (staffId) => `${API_BASE}/kec/linways/staff/${staffId}/report`,
  DEPARTMENT_STAFFS: (deptSlug) => `${API_BASE}/kec/linways/departments/${deptSlug}`,
  FORMS: `${API_BASE}/kec/linways/forms`,
  REPORTS: `${API_BASE}/kec/linways/reports`,
};

// Fallback API Base (production server with live Linways integration)
const FALLBACK_API_BASE = 'https://api.kongu.edu';

/**
 * Robust fetch wrapper that attempts the primary API_BASE first,
 * and if unreachable (e.g. local backend on :8000 is not running),
 * gracefully falls back to the live production API.
 */
const fetchWithFallback = async (endpointPath) => {
  try {
    const res = await fetch(`${API_BASE}${endpointPath}`);
    if (res.ok) {
      return await res.json();
    }
  } catch (err) {
    if (API_BASE !== FALLBACK_API_BASE) {
      try {
        const fallbackRes = await fetch(`${FALLBACK_API_BASE}${endpointPath}`);
        if (fallbackRes.ok) {
          return await fallbackRes.json();
        }
      } catch (fallbackErr) {
        console.warn(`Linways fallback failed for ${endpointPath}:`, fallbackErr);
      }
    }
    console.warn(`Linways fetch error for ${endpointPath}:`, err.message);
  }
  return null;
};

/**
 * Fetch all Linways staff members list
 */
export const fetchAllLinwaysStaffs = async () => {
  const data = await fetchWithFallback('/kec/linways/staffs');
  return data?.data || data || [];
};

/**
 * Fetch Linways performance report for a specific staff ID
 */
export const fetchLinwaysStaffReport = async (staffId) => {
  if (!staffId) return null;
  return await fetchWithFallback(`/kec/linways/staff/${staffId}/report`);
};

/**
 * Fetch Linways staff members for a specific department
 */
export const fetchLinwaysDepartmentStaffs = async (deptSlug) => {
  if (!deptSlug) return [];
  const data = await fetchWithFallback(`/kec/linways/departments/${deptSlug}`);
  return data?.data || data || [];
};

