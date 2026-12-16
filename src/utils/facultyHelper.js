import facultyData from '../data/facultyData.json';

const IS_LOCAL = typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');
const RAW_API_URL = IS_LOCAL ? 'http://localhost:8000' : (process.env.REACT_APP_API_URL || 'https://kongu.ac.in');
const API_URL = RAW_API_URL.replace(/\/+$/, '');

const DEPT_KEY_MAP = {
  "it": "BTech - Information Technology",
  "information technology": "BTech - Information Technology",
  "dept of information technology": "BTech - Information Technology",
  "department of information technology": "BTech - Information Technology",
  "cse": "BE - Computer Science and Engineering",
  "computer science and engineering": "BE - Computer Science and Engineering",
  "dept of computer science and engineering": "BE - Computer Science and Engineering",
  "department of computer science and engineering": "BE - Computer Science and Engineering",
  "civil": "BE - Civil Engineering",
  "civil engineering": "BE - Civil Engineering",
  "dept of civil engineering": "BE - Civil Engineering",
  "department of civil engineering": "BE - Civil Engineering",
  "mech": "BE - Mechanical Engineering",
  "mechanical engineering": "BE - Mechanical Engineering",
  "dept of mechanical engineering": "BE - Mechanical Engineering",
  "department of mechanical engineering": "BE - Mechanical Engineering",
  "ece": "BE - Electronics and Communication Engineering",
  "electronics and communication engineering": "BE - Electronics and Communication Engineering",
  "dept of electronics and communication engineering": "BE - Electronics and Communication Engineering",
  "department of electronics and communication engineering": "BE - Electronics and Communication Engineering",
  "eee": "BE - Electrical and Electronics Engineering",
  "electrical and electronics engineering": "BE - Electrical and Electronics Engineering",
  "dept of electrical and electronics engineering": "BE - Electrical and Electronics Engineering",
  "department of electrical and electronics engineering": "BE - Electrical and Electronics Engineering",
  "eie": "BE - Electronics and Instrumentation Engineering",
  "electronics and instrumentation engineering": "BE - Electronics and Instrumentation Engineering",
  "dept of electronics and instrumentation engineering": "BE - Electronics and Instrumentation Engineering",
  "department of electronics and instrumentation engineering": "BE - Electronics and Instrumentation Engineering",
  "aids": "BTech - Artificial Intelligence and Data Science",
  "aiml": "BTech - Artificial Intelligence and Machine Learning",
  "csd": "BE - Computer Science and Design",
  "auto": "BE - Automobile Engineering",
  "chem": "BTech - Chemical Engineering",
  "chemical": "BTech - Chemical Engineering",
  "chemical engineering": "BTech - Chemical Engineering",
  "foodtech": "BTech - Food Technology",
  "food technology": "BTech - Food Technology",
  "mts": "BE - Mechatronics Engineering",
  "mechatronics engineering": "BE - Mechatronics Engineering",
  "mba": "MBA - Master of Business Administration",
  "mca": "MCA - Master of Computer Applications",
  "ctug": "BSc - CSD, IS, SS",
  "ct-ug": "BSc - CSD, IS, SS",
  "ct ug": "BSc - CSD, IS, SS",
  "computer technology ug": "BSc - CSD, IS, SS",
  "computer technology (ug)": "BSc - CSD, IS, SS",
  "bsc - csd, is, ss": "BSc - CSD, IS, SS",
  "bsc csd is ss": "BSc - CSD, IS, SS",
  "ctpg": "MSc - Software Systems (5 Years)",
  "ct-pg": "MSc - Software Systems (5 Years)",
  "ct pg": "MSc - Software Systems (5 Years)",
  "computer technology pg": "MSc - Software Systems (5 Years)",
  "msc - software systems": "MSc - Software Systems (5 Years)",
  "msc - software systems (5 years)": "MSc - Software Systems (5 Years)",
  "physics": "Physics",
  "chemistry": "Chemistry",
  "english": "English",
  "maths": "Mathematics",
  "mathematics": "Mathematics",
  "architecture": "Architecture"
};

const normalizeStr = (str) =>
  (str || "")
    .toLowerCase()
    .replace(/^(department of|dept of|department|dept|b\.e|b\.tech|m\.e|m\.tech|be|me|bsc|msc|master of business administration|master of computer applications)\s*-?\s*/i, "")
    .replace(/&/g, "and")
    .replace(/\+/g, "and")
    .replace(/[^a-z0-9]/g, "")
    .trim();

/**
 * Normalizes and formats a faculty name into proper title-case format.
 * - Formats titles properly: "Dr. ", "Mr. ", "Mrs. ", "Ms. ", "Prof. ", "Prof. Dr. "
 * - Formats uppercase/lowercase words into Title Case (e.g. SENTHIL KUMAR -> Senthil Kumar)
 * - Formats initials cleanly with dots and spaces (e.g. S.K. -> S. K., S -> S.)
 * - Strips trailing staff/KEC IDs (e.g. KEC1234)
 */

/**
 * Normalizes and formats a faculty designation into proper Title Case.
 * - Converts uppercase designations like "SENIOR PROFESSOR & HEAD" -> "Senior Professor & Head"
 * - Preserves special acronyms: (SLG), (SRG), HoD/Head, COE, Dean
 */
export const formatDesignation = (desig) => {
  if (!desig || typeof desig !== 'string') return "Assistant Professor";

  let d = desig
    .replace(/\[SLG\]/gi, " (SLG)")
    .replace(/\[SRG\]/gi, " (SRG)")
    .replace(/\(Sl\.?G\)/gi, " (SLG)")
    .replace(/\(Sr\.?G\)/gi, " (SRG)")
    .replace(/\s+/g, " ")
    .trim();

  const acronyms = {
    'slg': '(SLG)',
    '(slg)': '(SLG)',
    'srg': '(SRG)',
    '(srg)': '(SRG)',
    'hod': 'Head',
    'coe': 'COE',
    'iqac': 'IQAC',
    'dean': 'Dean',
    'mba': 'MBA',
    'mca': 'MCA',
    'phd': 'Ph.D'
  };

  const words = d.split(/\s+/).map((word) => {
    const lower = word.toLowerCase();
    const cleanWord = lower.replace(/[^a-z]/g, '');

    if (acronyms[lower]) return acronyms[lower];
    if (acronyms[cleanWord]) {
      if (word.startsWith('(') && word.endsWith(')')) {
        return '(' + cleanWord.toUpperCase() + ')';
      }
      if (cleanWord === 'hod') return 'Head';
      if (cleanWord === 'coe') return 'COE';
      if (cleanWord === 'slg' || cleanWord === 'srg') return '(' + cleanWord.toUpperCase() + ')';
      return acronyms[cleanWord];
    }
    if (word === '&' || lower === 'and') return '&';
    if (lower === 'of') return 'of';
    if (lower === 'in') return 'in';

    return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
  });

  return words.join(' ').replace(/\s+/g, ' ').trim();
};

export const formatFacultyName = (rawName) => {
  if (!rawName || typeof rawName !== "string") return "";

  // Remove trailing staff ID like KEC123 or staff_12
  let str = rawName.trim().replace(/\s*KEC\d+\s*$/i, "").trim();
  if (!str) return "";

  // 1. Identify prefix
  let prefix = "";
  if (/^prof\.?\s*dr\.?/i.test(str)) {
    prefix = "Prof. Dr. ";
    str = str.replace(/^prof\.?\s*dr\.?\s*/i, "");
  } else if (/^dr\.?\s*prof\.?/i.test(str)) {
    prefix = "Prof. Dr. ";
    str = str.replace(/^dr\.?\s*prof\.?\s*/i, "");
  } else if (/^dr(\.|\s+|$)/i.test(str)) {
    prefix = "Dr. ";
    str = str.replace(/^dr\.?\s*/i, "");
  } else if (/^mrs(\.|\s+|$)/i.test(str)) {
    prefix = "Mrs. ";
    str = str.replace(/^mrs\.?\s*/i, "");
  } else if (/^mr(\.|\s+|$)/i.test(str)) {
    prefix = "Mr. ";
    str = str.replace(/^mr\.?\s*/i, "");
  } else if (/^ms(\.|\s+|$)/i.test(str)) {
    prefix = "Ms. ";
    str = str.replace(/^ms\.?\s*/i, "");
  } else if (/^prof(\.|\s+|$)/i.test(str)) {
    prefix = "Prof. ";
    str = str.replace(/^prof\.?\s*/i, "");
  }

  // Ensure space before opening parenthesis: e.g. "Karthikeyan(MBA)" -> "Karthikeyan (MBA)"
  str = str.replace(/([a-zA-Z0-9])\(/g, "$1 (");

  // Handle dots attached directly to letters: e.g. "S.Malliga" -> "S. Malliga", "C.S." -> "C. S."
  str = str.replace(/\.([a-zA-Z])/g, ". $1");

  const tokens = str.split(/\s+/).filter(Boolean);

  const formattedTokens = tokens.map((token) => {
    // If token ends with dot (e.g. S. or PCD. or C.S.)
    if (token.endsWith(".")) {
      const letters = token.slice(0, -1);
      if (letters.length === 1 && /^[a-zA-Z]$/.test(letters)) {
        return letters.toUpperCase() + ".";
      }
      if (letters.length <= 4 && /^[a-zA-Z]+$/.test(letters)) {
        return letters.toUpperCase().split("").join(". ") + ".";
      }
      return letters.charAt(0).toUpperCase() + letters.slice(1).toLowerCase() + ".";
    }

    // Standalone single letter initial like "S" or "K"
    if (token.length === 1 && /^[a-zA-Z]$/.test(token)) {
      return token.toUpperCase() + ".";
    }

    // Parentheses like (MBA) or (Ph.D)
    if (token.startsWith("(") && token.endsWith(")")) {
      return "(" + token.slice(1, -1).toUpperCase() + ")";
    }

    // Hyphenated names
    if (token.includes("-")) {
      return token
        .split("-")
        .map((part) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
        .join("-");
    }

    // Regular name token: capitalize first letter, rest lowercase
    return token.charAt(0).toUpperCase() + token.slice(1).toLowerCase();
  });

  return (prefix + formattedTokens.join(" ")).replace(/\s+/g, " ").trim();
};

/**
 * Returns static faculty list for a given department name.
 * Format of returned item: { id, name, designation, image, profileLink, sort_order }
 */
export const getFacultyByDepartment = (deptName) => {
  if (!deptName) return [];
  
  const cleanInput = (deptName || "").toLowerCase().trim();

  // 1. Direct DEPT_KEY_MAP lookup
  const mappedKey = DEPT_KEY_MAP[cleanInput];
  if (mappedKey && facultyData[mappedKey]) {
    return formatFacultyList(facultyData[mappedKey]);
  }

  // 2. Exact match
  if (facultyData[deptName]) {
    return formatFacultyList(facultyData[deptName]);
  }

  // 3. Normalized match
  const target = normalizeStr(deptName);
  for (const [key, list] of Object.entries(facultyData)) {
    const normKey = normalizeStr(key);
    if (normKey === target) {
      return formatFacultyList(list);
    }
  }

  return [];
};

const formatFacultyList = (list) => {
  return list.map((fac) => {
    let img = fac.image || fac.image_url || "";
    if (img) {
      if (img.startsWith("http://localhost:8000") || img.startsWith("http://127.0.0.1:8000")) {
        img = `${API_URL}${img.replace(/^http:\/\/(localhost|127\.0\.0\.1):8000/, "")}`;
      } else if (!IS_LOCAL && /^https?:\/\/api\.kongu\.edu(\/|$)/i.test(img)) {
        img = img.replace(/^https?:\/\/api\.kongu\.edu/i, API_URL);
      } else if (img.startsWith("http") || img.startsWith("/assets/")) {
        // keep img as is
      } else {
        img = `${API_URL}${img.startsWith("/") ? "" : "/"}${img}`;
      }
    }
    return {
      id: fac.id,
      name: formatFacultyName(fac.name),
      designation: formatDesignation(fac.designation),
      image: img,
      profileLink: fac.profileLink || fac.profile_link || "",
      sort_order: fac.sort_order ?? 999
    };
  });
};
