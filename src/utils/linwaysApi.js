/**
 * Linways API Service Utility for KEC Frontend
 * Centralizes all Linways API endpoints and fetch functions connecting to the backend.
 */

const RAW_API_BASE = process.env.REACT_APP_API_URL || 
  (typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') 
    ? 'http://localhost:8000' 
    : 'https://api.kongu.edu');

export const API_BASE = RAW_API_BASE.replace(/\/+$/, '');

// Linways API Endpoints Registry
export const LINWAYS_ENDPOINTS = {
  ALL_STAFFS: `${API_BASE}/kec/linways/staffs`,
  STAFF_REPORT: (staffId) => `${API_BASE}/kec/linways/staff/${staffId}/report`,
  DEPARTMENT_STAFFS: (deptSlug) => `${API_BASE}/kec/linways/departments/${deptSlug}`,
  FORMS: `${API_BASE}/kec/linways/forms`,
  REPORTS: `${API_BASE}/kec/linways/reports`,
};

/**
 * Fetch all Linways staff members list
 */
export const fetchAllLinwaysStaffs = async () => {
  try {
    const res = await fetch(LINWAYS_ENDPOINTS.ALL_STAFFS);
    if (res.ok) {
      const data = await res.json();
      return data?.data || data || [];
    }
  } catch (err) {
    console.error("Error fetching Linways staffs:", err);
  }
  return [];
};

/**
 * Fetch Linways performance report for a specific staff ID
 */
export const fetchLinwaysStaffReport = async (staffId) => {
  if (!staffId) return null;
  try {
    const res = await fetch(LINWAYS_ENDPOINTS.STAFF_REPORT(staffId));
    if (res.ok) {
      return await res.json();
    }
  } catch (err) {
    console.error(`Error fetching Linways staff report for ID ${staffId}:`, err);
  }
  return null;
};

/**
 * Fetch Linways staff members for a specific department
 */
export const fetchLinwaysDepartmentStaffs = async (deptSlug) => {
  if (!deptSlug) return [];
  try {
    const res = await fetch(LINWAYS_ENDPOINTS.DEPARTMENT_STAFFS(deptSlug));
    if (res.ok) {
      const data = await res.json();
      return data?.data || data || [];
    }
  } catch (err) {
    console.error(`Error fetching Linways department staffs for ${deptSlug}:`, err);
  }
  return [];
};
