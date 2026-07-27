import facultyData from '../data/facultyData.json';

const API_URL = process.env.REACT_APP_API_URL || (typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') ? 'http://localhost:8000' : 'https://api.kongu.edu');

const DEPT_KEY_MAP = {
  "it": "BTech - Information Technology",
  "information technology": "BTech - Information Technology",
  "dept of information technology": "BTech - Information Technology",
  "cse": "BE - Computer Science and Engineering",
  "computer science and engineering": "BE - Computer Science and Engineering",
  "civil": "BE - Civil Engineering",
  "civil engineering": "BE - Civil Engineering",
  "mech": "BE - Mechanical Engineering",
  "mechanical engineering": "BE - Mechanical Engineering",
  "ece": "BE - Electronics and Communication Engineering",
  "electronics and communication engineering": "BE - Electronics and Communication Engineering",
  "eee": "BE - Electrical and Electronics Engineering",
  "electrical and electronics engineering": "BE - Electrical and Electronics Engineering",
  "eie": "BE - Electronics and Instrumentation Engineering",
  "electronics and instrumentation engineering": "BE - Electronics and Instrumentation Engineering",
  "aids": "BTech - Artificial Intelligence and Data Science",
  "aiml": "BTech - Artificial Intelligence and Machine Learning",
  "csd": "BE - Computer Science and Design",
  "auto": "BE - Automobile Engineering",
  "chem": "BTech - Chemical Engineering",
  "chemical": "BTech - Chemical Engineering",
  "foodtech": "BTech - Food Technology",
  "mts": "BE - Mechatronics Engineering",
  "mba": "MBA - Master of Business Administration",
  "mca": "MCA - Master of Computer Applications",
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
    .replace(/^(b\.e|b\.tech|m\.e|m\.tech|be|me|bsc|msc|master of business administration|master of computer applications)\s*-?\s*/i, "")
    .replace(/&/g, "and")
    .replace(/\+/g, "and")
    .replace(/[^a-z0-9]/g, "")
    .trim();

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
      } else if (img.startsWith("http") || img.startsWith("/assets/")) {
        img = img;
      } else {
        img = `${API_URL}${img.startsWith("/") ? "" : "/"}${img}`;
      }
    }
    return {
      id: fac.id,
      name: fac.name,
      designation: fac.designation,
      image: img,
      profileLink: fac.profileLink || fac.profile_link || "",
      sort_order: fac.sort_order || 0
    };
  });
};
