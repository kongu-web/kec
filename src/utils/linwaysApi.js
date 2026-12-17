/**
 * Linways API Service Utility for KEC Frontend
 * Centralizes all Linways API endpoints and fetch functions connecting to the backend.
 */

import { API_URL, isLocal, PROD_API_URL } from '../config/api';

export const API_BASE = API_URL.replace(/\/+$/, '');

// Linways API Endpoints Registry
export const LINWAYS_ENDPOINTS = {
  ALL_STAFFS: `${API_BASE}/kec/linways/staffs`,
  STAFF_REPORT: (staffId) => `${API_BASE}/kec/linways/staff/${staffId}/report`,
  DEPARTMENT_STAFFS: (deptSlug) => `${API_BASE}/kec/linways/departments/${deptSlug}`,
  FORMS: `${API_BASE}/kec/linways/forms`,
  REPORTS: `${API_BASE}/kec/linways/reports`,
};

// Fallback API Base (CORS-enabled api.kongu.edu for local dev; same-origin in production)
const FALLBACK_API_BASE = (isLocal ? 'https://api.kongu.edu' : PROD_API_URL).replace(/\/+$/, '');
let activeApiBase = API_BASE;

export const getActiveApiBase = () => activeApiBase;

/**
 * Robust fetch wrapper that attempts the primary API_BASE first,
 * and if unreachable (e.g. local backend on :8000 is not running),
 * gracefully falls back to the live production API.
 */
const fetchWithFallback = async (endpointPath) => {
  try {
    const res = await fetch(`${API_BASE}${endpointPath}`);
    if (res.ok) {
      activeApiBase = API_BASE;
      return await res.json();
    }
  } catch (err) {
    if (API_BASE !== FALLBACK_API_BASE) {
      try {
        const fallbackRes = await fetch(`${FALLBACK_API_BASE}${endpointPath}`);
        if (fallbackRes.ok) {
          activeApiBase = FALLBACK_API_BASE;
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
 * Fetch Linways performance report for a specific staff ID or faculty name
 */
export const fetchLinwaysStaffReport = async (staffId, facultyName) => {
  if (!staffId && !facultyName) return null;
  const q = facultyName ? `?faculty_name=${encodeURIComponent(facultyName)}` : '';
  return await fetchWithFallback(`/kec/linways/staff/${staffId || 'lookup'}/report${q}`);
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

// Canonical slug -> normalized department name aliases for dynamic DB matching
const SLUG_TO_ALIASES = {
  cse: ["computerscienceandengineering", "cse"],
  computerscience: ["computerscienceandengineering"],
  cs: ["computerscienceandengineering"],
  ece: ["electronicsandcommunicationengineering", "electronicsandcommunication", "ece"],
  ec: ["electronicsandcommunicationengineering"],
  eee: ["electricalandelectronicsengineering", "electricalandelectronics", "eee"],
  ee: ["electricalandelectronicsengineering"],
  eie: ["electronicsandinstrumentationengineering", "electronicsandinstrumentation", "eie"],
  ei: ["electronicsandinstrumentationengineering"],
  it: ["informationtechnology", "it"],
  civil: ["civilengineering", "civil"],
  mech: ["mechanicalengineering", "mechanical"],
  mechanical: ["mechanicalengineering", "mechanical"],
  aids: ["artificialintelligenceanddatascience", "datascience", "aids"],
  ai: ["artificialintelligenceanddatascience"],
  aiml: ["artificialintelligenceandmachinelearning", "machinelearning", "aiml"],
  auto: ["automobileengineering", "automobile"],
  chem: ["chemicalengineering", "chemical"],
  chemical: ["chemicalengineering", "chemical"],
  csd: ["computerscienceanddesign", "csd"],
  foodtech: ["foodtechnology", "food"],
  ft: ["foodtechnology"],
  mts: ["mechatronicsengineering", "mechatronics"],
  mechatronics: ["mechatronicsengineering", "mechatronics"],
  ctug: ["csdisss", "csdiss", "bsccsdiss", "computertechnologyug"],
  ctpg: ["softwaresystems", "mscsoftwaresystems", "mscsoftwaresystems5years", "computertechnologypg"],
  mba: ["businessadministration", "masterofbusinessadministration", "mba"],
  mca: ["computerapplications", "masterofcomputerapplications", "mca"],
  maths: ["mathematics", "maths"],
  mathematics: ["mathematics"],
  physics: ["physics"],
  chemistry: ["chemistry"],
  english: ["english"],
};

// Cache of resolved department IDs (and in-flight promise so parallel calls share one fetch)
let cachedDeptMap = null;
let deptFetchPromise = null;

const resolveDepartmentId = async (deptSlugOrName) => {
  if (!deptSlugOrName) return null;
  if (typeof deptSlugOrName === 'number' || /^\d+$/.test(String(deptSlugOrName))) {
    return String(deptSlugOrName);
  }

  const normalizeStr = (s) => (s || "").toLowerCase().replace(/&/g, "and").replace(/\+/g, "and").replace(/[^a-z0-9]/g, "");
  const targetNorm = normalizeStr(String(deptSlugOrName));

  if (!cachedDeptMap) {
    if (!deptFetchPromise) {
      deptFetchPromise = fetchWithFallback('/kec/departments')
        .then(depts => {
          if (Array.isArray(depts) && depts.length > 0) {
            cachedDeptMap = depts;
          }
          return cachedDeptMap;
        })
        .catch(e => {
          console.warn("Could not load departments list:", e);
          return null;
        })
        .finally(() => {
          deptFetchPromise = null;
        });
    }
    await deptFetchPromise;
  }

  if (cachedDeptMap && Array.isArray(cachedDeptMap)) {
    const aliases = SLUG_TO_ALIASES[targetNorm] || [targetNorm];
    const matched = cachedDeptMap.find(d => {
      const cleanDbName = (d.name || "")
        .replace(/^(B\.?E\.?|B\.?Tech\.?|M\.?E\.?|M\.?Tech\.?|B\.?Sc\.?|M\.?Sc\.?|Master of Business Administration \(MBA\)|Master of Computer Applications \(MCA\))\s*-?\s*/i, "")
        .trim();
      const normDb = normalizeStr(cleanDbName);
      const normFullDb = normalizeStr(d.name);
      return aliases.some(alias => normDb === alias || normFullDb === alias || normDb.includes(alias));
    });
    if (matched && matched.id) {
      return String(matched.id);
    }
  }

  // Fallback to slug directly (backend routes resolve slugs by keyword)
  return deptSlugOrName;
};

export const ADMIN_DEPT_SLUG_TO_ID = {
  ...DEPT_SLUG_TO_ID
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

  const resolvedAdminId = await resolveDepartmentId(deptSlugOrId);

  const data = await fetchWithFallback(`/kec/departments/faculty/${resolvedAdminId}`);
  if (Array.isArray(data) && data.length > 0) {
    return data;
  }
  if (data?.data && Array.isArray(data.data) && data.data.length > 0) {
    return data.data;
  }

  if (resolvedAdminId !== deptSlugOrId) {
    const fallbackData = await fetchWithFallback(`/kec/departments/faculty/${deptSlugOrId}`);
    if (Array.isArray(fallbackData) && fallbackData.length > 0) return fallbackData;
    if (fallbackData?.data && Array.isArray(fallbackData.data) && fallbackData.data.length > 0) return fallbackData.data;
  }

  return [];
};

/**
 * Fetch all Admin Panel managed department faculty across all departments
 */
export const fetchAllAdminFaculty = async () => {
  const data = await fetchWithFallback('/kec/departments/faculty');
  if (Array.isArray(data) && data.length > 0) return data;
  if (data?.data && Array.isArray(data.data) && data.data.length > 0) return data.data;
  return [];
};

/**
 * Fetch all departments from backend
 */
export const fetchAllDepartments = async () => {
  const data = await fetchWithFallback('/kec/departments');
  if (Array.isArray(data) && data.length > 0) return data;
  if (data?.data && Array.isArray(data.data) && data.data.length > 0) return data.data;
  return [];
};
