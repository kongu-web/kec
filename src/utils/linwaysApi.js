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

// Cache of resolved department IDs
let cachedDeptMap = null;

const resolveDepartmentId = async (deptSlugOrName) => {
  if (!deptSlugOrName) return null;
  if (typeof deptSlugOrName === 'number' || /^\d+$/.test(String(deptSlugOrName))) {
    return String(deptSlugOrName);
  }

  const normalizeStr = (s) => (s || "").toLowerCase().replace(/&/g, "and").replace(/\+/g, "and").replace(/[^a-z0-9]/g, "");
  const targetNorm = normalizeStr(String(deptSlugOrName));

  if (!cachedDeptMap) {
    try {
      const depts = await fetchWithFallback('/kec/departments');
      if (Array.isArray(depts) && depts.length > 0) {
        cachedDeptMap = depts;
      }
    } catch (e) {
      console.warn("Could not load departments list:", e);
    }
  }

  if (cachedDeptMap && Array.isArray(cachedDeptMap)) {
    const matched = cachedDeptMap.find(d => {
      const cleanDbName = (d.name || "")
        .replace(/^(B\.E|B\.Tech|M\.E|M\.Tech|BE|ME|BSc|MSc|Master of Business Administration \(MBA\)|Master of Computer Applications \(MCA\))\s*-?\s*/i, "")
        .trim();
      const normDb = normalizeStr(cleanDbName);
      const normFullDb = normalizeStr(d.name);
      return normDb === targetNorm || normFullDb.includes(targetNorm) || targetNorm.includes(normDb) || (normDb && targetNorm.includes(normDb));
    });
    if (matched && matched.id) {
      return String(matched.id);
    }
  }

  return deptSlugOrName;
};

/**
 * Fetch Linways staff members for a specific department (resolves numeric ID for complete DB merge)
 */
export const fetchLinwaysDepartmentStaffs = async (deptSlugOrId) => {
  if (!deptSlugOrId) return [];

  const resolvedIdOrSlug = await resolveDepartmentId(deptSlugOrId);
  const data = await fetchWithFallback(`/kec/linways/departments/${resolvedIdOrSlug}`);
  if (data && (Array.isArray(data.data) || Array.isArray(data))) {
    return data.data || data;
  }

  // Fallback with original slug if resolved was different and failed
  if (resolvedIdOrSlug !== deptSlugOrId) {
    const fallbackData = await fetchWithFallback(`/kec/linways/departments/${deptSlugOrId}`);
    return fallbackData?.data || fallbackData || [];
  }

  return [];
};

/**
 * Fetch Admin Panel managed department faculty list (contains updated photos, designations, profile links)
 */
export const fetchAdminDepartmentFaculty = async (deptSlugOrId) => {
  if (!deptSlugOrId) return [];

  const resolvedIdOrSlug = await resolveDepartmentId(deptSlugOrId);
  const data = await fetchWithFallback(`/kec/departments/faculty/${resolvedIdOrSlug}`);
  if (Array.isArray(data)) {
    return data;
  }
  if (data?.data && Array.isArray(data.data)) {
    return data.data;
  }

  if (resolvedIdOrSlug !== deptSlugOrId) {
    const fallbackData = await fetchWithFallback(`/kec/departments/faculty/${deptSlugOrId}`);
    if (Array.isArray(fallbackData)) return fallbackData;
    if (fallbackData?.data && Array.isArray(fallbackData.data)) return fallbackData.data;
  }

  return [];
};



