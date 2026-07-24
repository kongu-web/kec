import facultyData from '../data/facultyData.json';

const API_URL = process.env.REACT_APP_API_URL || (typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') ? 'http://localhost:8000' : 'https://api.kongu.edu');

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
  
  // Exact match
  if (facultyData[deptName]) {
    return formatFacultyList(facultyData[deptName]);
  }

  // Normalized match
  const target = normalizeStr(deptName);
  for (const [key, list] of Object.entries(facultyData)) {
    const normKey = normalizeStr(key);
    if (normKey === target || normKey.includes(target) || target.includes(normKey)) {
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
