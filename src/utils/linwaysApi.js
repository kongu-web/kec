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

const DEPT_SLUG_TO_ID = {
  "cse": "28",
  "computerscience": "28",
  "computerscienceandengineering": "28",
  "becomputerscienceandengineering": "28",
  "cs": "28",
  
  "ece": "29",
  "electronicsandcommunication": "29",
  "electronicsandcommunicationengineering": "29",
  "beelectronicsandcommunicationengineering": "29",
  "ec": "29",

  "eee": "30",
  "electricalandelectronics": "30",
  "electricalandelectronicsengineering": "30",
  "beelectricalandelectronicsengineering": "30",
  "ee": "30",

  "eie": "31",
  "electronicsandinstrumentation": "31",
  "electronicsandinstrumentationengineering": "31",
  "beelectronicsandinstrumentationengineering": "31",
  "ei": "31",

  "it": "33",
  "informationtechnology": "33",
  "btechinformationtechnology": "33",

  "civil": "26",
  "civilengineering": "26",
  "becivilengineering": "26",

  "mech": "34",
  "mechanical": "34",
  "mechanicalengineering": "34",
  "bemechanicalengineering": "34",

  "aids": "22",
  "artificialintelligenceanddatascience": "22",
  "btechartificialintelligenceanddatascience": "22",
  "ai": "22",

  "aiml": "23",
  "artificialintelligenceandmachinelearning": "23",
  "btechartificialintelligenceandmachinelearning": "23",

  "auto": "24",
  "automobile": "24",
  "automobileengineering": "24",
  "beautomobileengineering": "24",

  "chem": "25",
  "chemical": "25",
  "chemicalengineering": "25",
  "btechchemicalengineering": "25",

  "csd": "27",
  "computerscienceanddesign": "27",
  "becomputerscienceanddesign": "27",

  "foodtech": "32",
  "foodtechnology": "32",
  "btechfoodtechnology": "32",
  "ft": "32",

  "mts": "35",
  "mechatronics": "35",
  "mechatronicsengineering": "35",
  "bemechatronicsengineering": "35",

  "ctug": "37",
  "ct-ug": "37",
  "computertechnologyug": "37",
  "bsccsdiss": "37",

  "ctpg": "40",
  "ct-pg": "40",
  "computertechnologypg": "40",
  "mscsoftwaresystems": "40",
  "mscsoftwaresystems5years": "40",

  "mba": "38",
  "masterofbusinessadministration": "38",
  "mbamasterofbusinessadministration": "38",

  "mca": "39",
  "masterofcomputerapplications": "39",
  "mcamasterofcomputerapplications": "39",

  "maths": "18",
  "mathematics": "18",

  "physics": "19",
  "chemistry": "20",
  "english": "21"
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

  if (DEPT_SLUG_TO_ID[targetNorm]) {
    return DEPT_SLUG_TO_ID[targetNorm];
  }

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
      return normDb === targetNorm || normFullDb === targetNorm;
    });
    if (matched && matched.id) {
      return String(matched.id);
    }
  }

  return deptSlugOrName;
};

export const ADMIN_DEPT_SLUG_TO_ID = {
  "cse": "7",
  "computerscience": "7",
  "computerscienceandengineering": "7",
  "becomputerscienceandengineering": "7",
  "cs": "7",

  "ece": "8",
  "electronicsandcommunication": "8",
  "electronicsandcommunicationengineering": "8",
  "beelectronicsandcommunicationengineering": "8",
  "ec": "8",

  "eee": "9",
  "electricalandelectronics": "9",
  "electricalandelectronicsengineering": "9",
  "beelectricalandelectronicsengineering": "9",
  "ee": "9",

  "eie": "10",
  "electronicsandinstrumentation": "10",
  "electronicsandinstrumentationengineering": "10",
  "beelectronicsandinstrumentationengineering": "10",
  "ei": "10",

  "it": "12",
  "informationtechnology": "12",
  "btechinformationtechnology": "12",

  "civil": "25",
  "civilengineering": "25",
  "becivilengineering": "25",

  "mech": "13",
  "mechanical": "13",
  "mechanicalengineering": "13",
  "bemechanicalengineering": "13",

  "mechatronics": "14",
  "mts": "14",
  "bemechatronicsengineering": "14",

  "automobile": "3",
  "auto": "3",
  "beautomobileengineering": "3",

  "chemical": "4",
  "chem": "4",
  "btechchemicalengineering": "4",

  "foodtech": "11",
  "foodtechnology": "11",
  "btechfoodtechnology": "11",

  "aids": "1",
  "artificialintelligenceanddatascience": "1",
  "btechartificialintelligenceanddatascience": "1",

  "aiml": "2",
  "artificialintelligenceandmachinelearning": "2",
  "btechartificialintelligenceandmachinelearning": "2",

  "csd": "6",
  "computerscienceanddesign": "6",
  "becomputerscienceanddesign": "6",

  "mba": "17",
  "masterofbusinessadministration": "17",
  "mbamasterofbusinessadministration": "17",

  "mca": "18",
  "masterofcomputerapplications": "18",
  "mcamasterofcomputerapplications": "18",

  "ctug": "16",
  "ct-ug": "16",
  "computertechnologyug": "16",
  "bsccsdiss": "16",

  "ctpg": "19",
  "ct-pg": "19",
  "computertechnologypg": "19",
  "mscsoftwaresystems": "19",
  "mscsoftwaresystems5years": "19",

  "maths": "26",
  "mathematics": "26",

  "physics": "27",
  "chemistry": "28",
  "english": "29"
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

  const normalizeStr = (s) => (s || "").toLowerCase().replace(/&/g, "and").replace(/\+/g, "and").replace(/[^a-z0-9]/g, "");
  const targetNorm = normalizeStr(String(deptSlugOrId));
  const resolvedAdminId = ADMIN_DEPT_SLUG_TO_ID[targetNorm] || deptSlugOrId;

  const data = await fetchWithFallback(`/kec/departments/faculty/${resolvedAdminId}`);
  if (Array.isArray(data)) {
    return data;
  }
  if (data?.data && Array.isArray(data.data)) {
    return data.data;
  }

  if (resolvedAdminId !== deptSlugOrId) {
    const fallbackData = await fetchWithFallback(`/kec/departments/faculty/${deptSlugOrId}`);
    if (Array.isArray(fallbackData)) return fallbackData;
    if (fallbackData?.data && Array.isArray(fallbackData.data)) return fallbackData.data;
  }

  return [];
};



