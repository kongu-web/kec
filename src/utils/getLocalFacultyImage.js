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

  const mainA = tokensA.filter(t => t.length >= 2);
  const mainB = tokensB.filter(t => t.length >= 2);

  const initA = tokensA.filter(t => t.length === 1);
  const initB = tokensB.filter(t => t.length === 1);

  // Check initial symmetry
  if (initA.length > 0 && initB.length > 0) {
    const initSetA = new Set(initA);
    const initSetB = new Set(initB);
    for (const iA of initSetA) {
      if (!initSetB.has(iA)) return false;
    }
    for (const iB of initSetB) {
      if (!initSetA.has(iB)) return false;
    }
  }

  // Check main token matching: sorted tokens must match
  const joinedA = mainA.slice().sort().join('');
  const joinedB = mainB.slice().sort().join('');
  if (joinedA && joinedA === joinedB) return true;

  // Also check combined words (e.g. 'senthil kumar' vs 'senthilkumar')
  const combinedA = mainA.join('');
  const combinedB = mainB.join('');
  if (combinedA && combinedA === combinedB) return true;

  // Both sides must match all main words symmetrically
  if (mainA.length === mainB.length && mainA.length > 0) {
    const allMatch = mainA.every(mA => mainB.includes(mA)) && mainB.every(mB => mainA.includes(mB));
    if (allMatch) return true;
  }

  return false;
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
