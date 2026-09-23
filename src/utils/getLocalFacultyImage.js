import facultyData from '../data/facultyData.json';

/**
 * Strict name matching helper:
 * Normalizes prefixes (Dr., Prof., etc.) and ensures initial symmetry.
 */
export const isStrictNameMatch = (rawA, rawB) => {
  if (!rawA || !rawB) return false;

  const clean = (s) => (s || "")
    .toLowerCase()
    .replace(/^(dr|mr|mrs|ms|prof)\.?:?\s*/i, "")
    .replace(/\s*kec\d+\s*$/i, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .trim();

  const strA = clean(rawA);
  const strB = clean(rawB);

  const normA = strA.replace(/\s+/g, "");
  const normB = strB.replace(/\s+/g, "");
  if (!normA || !normB) return false;
  if (normA === normB) return true;

  const tokensA = strA.split(/\s+/).filter(Boolean);
  const tokensB = strB.split(/\s+/).filter(Boolean);

  const mainA = tokensA.filter(t => t.length >= 3);
  const mainB = tokensB.filter(t => t.length >= 3);

  const initA = tokensA.filter(t => t.length === 1);
  const initB = tokensB.filter(t => t.length === 1);

  const mainMatch = mainA.length > 0 && mainB.length > 0 && mainA.every(mA => mainB.some(mB => mB === mA || (mB.length >= 5 && mA.length >= 5 && (mB.includes(mA) || mA.includes(mB)))));

  if (!mainMatch) return false;

  if (initA.length > 0) {
    const missingInB = initA.some(iA => !initB.includes(iA) && !tokensB.includes(iA));
    if (missingInB) return false;
  }

  if (initB.length > 0) {
    const missingInA = initB.some(iB => !initA.includes(iB) && !tokensA.includes(iB));
    if (missingInA) return false;
  }

  return true;
};

/**
 * Resolves the local WebP faculty image directly from facultyData.json.
 * Completely independent of Linways API data / external image URLs.
 */
export const getLocalFacultyImage = (rawName, preferredDeptSlug = null) => {
  if (!rawName) return "/assets/images/default_avatar.png";

  // 1. If department slug or name is specified, check that department list first
  if (preferredDeptSlug) {
    const normDept = String(preferredDeptSlug).toLowerCase().replace(/[^a-z0-9]/g, "");
    for (const [deptKey, list] of Object.entries(facultyData)) {
      const normKey = deptKey.toLowerCase().replace(/[^a-z0-9]/g, "");
      if (normKey.includes(normDept) || normDept.includes(normKey)) {
        if (Array.isArray(list)) {
          const match = list.find(f => isStrictNameMatch(f.name, rawName));
          if (match && match.image) {
            return match.image;
          }
        }
      }
    }
  }

  // 2. Global search across all departments in facultyData.json
  for (const list of Object.values(facultyData)) {
    if (!Array.isArray(list)) continue;
    const match = list.find(f => isStrictNameMatch(f.name, rawName));
    if (match && match.image) {
      return match.image;
    }
  }

  // 3. Fallback to clean local avatar
  return "/assets/images/default_avatar.png";
};

export default getLocalFacultyImage;
