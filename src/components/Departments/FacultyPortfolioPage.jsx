import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import Navbar from '../HomePage/navbar/Navbar';
import Spinner from '../Spinner';
import { getFacultyByDepartment, formatFacultyName } from '../../utils/facultyHelper';
import { getFormattedImageUrl, getRemoteFallbackImageUrl } from '../../utils/imageHelper';
import { fetchLinwaysDepartmentStaffs, fetchAdminDepartmentFaculty, fetchLinwaysStaffReport, fetchAllLinwaysStaffs, getActiveApiBase } from '../../utils/linwaysApi';
import './FacultyPortfolioModal.css';

const isStrictNameMatch = (rawA, rawB) => {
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

const toTitleCase = (str) => {
  if (!str || typeof str !== 'string') return "";
  // Check if string is mostly uppercase
  const letters = str.replace(/[^a-zA-Z]/g, '');
  if (!letters) return str;
  const isAllCaps = letters === letters.toUpperCase();
  if (!isAllCaps) return str;

  return str
    .toLowerCase()
    .split(' ')
    .map(word => {
      if (word.length <= 3 && ['ncc', 'ota', 'kec', 'dr', 'mr', 'mrs', 'phd', 'ieee', 'csi', 'iste'].includes(word.toLowerCase())) {
        return word.toUpperCase();
      }
      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join(' ');
};

const cleanTitle = (s) => {
  if (!s) return "";
  const cleaned = s
    .replace(/^(centre|center)\s+of\s+excellence\s+in\s+[^-\n]+-\s*/i, "")
    .replace(/^(centre|center|central)\s+of\s+excellence\s*-\s*/i, "")
    .replace(/^(centre|center|central)\s+/i, "")
    .trim();
  return toTitleCase(cleaned);
};
const FULL_DEPT_NAMES = {
  "CER": "Department of Civil Engineering",
  "CIVIL": "Department of Civil Engineering",
  "CSR": "Department of Computer Science and Engineering",
  "CSE": "Department of Computer Science and Engineering",
  "MER": "Department of Mechanical Engineering",
  "MECH": "Department of Mechanical Engineering",
  "ECR": "Department of Electronics and Communication Engineering",
  "ECE": "Department of Electronics and Communication Engineering",
  "EER": "Department of Electrical and Electronics Engineering",
  "EEE": "Department of Electrical and Electronics Engineering",
  "EIR": "Department of Electronics and Instrumentation Engineering",
  "EIE": "Department of Electronics and Instrumentation Engineering",
  "ITR": "Department of Information Technology",
  "IT": "Department of Information Technology",
  "AI": "Department of Artificial Intelligence and Data Science",
  "AIDS": "Department of Artificial Intelligence and Data Science",
  "AIML": "Department of Artificial Intelligence and Machine Learning",
  "CDR": "Department of Computer Science and Design",
  "CSD": "Department of Computer Science and Design",
  "CHR": "Department of Chemical Engineering",
  "CHEMICAL": "Department of Chemical Engineering",
  "FTR": "Department of Food Technology",
  "FOODTECH": "Department of Food Technology",
  "MTR": "Department of Mechatronics Engineering",
  "MTS": "Department of Mechatronics Engineering",
  "AUR": "Department of Automobile Engineering",
  "AUTO": "Department of Automobile Engineering",
  "MBR": "Department of Management Studies (MBA)",
  "MBA": "Department of Management Studies (MBA)",
  "MCA": "Department of Computer Applications (MCA)",
  "BARCH": "Department of Architecture",
  "EGR": "Department of English",
  "ENGLISH": "Department of English",
  "MAR": "Department of Mathematics",
  "MATHS": "Department of Mathematics",
  "PHR": "Department of Physics",
  "PHYSICS": "Department of Physics",
  "CYR": "Department of Chemistry",
  "CHEMISTRY": "Department of Chemistry",
  "CTUG": "Department of Computer Technology (UG)",
  "CTPG": "Department of Computer Technology (PG)"
};

const getFullDepartmentName = (deptCode) => {
  if (!deptCode) return "Kongu Engineering College";
  const cleanCode = deptCode.trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
  if (FULL_DEPT_NAMES[cleanCode]) return FULL_DEPT_NAMES[cleanCode];
  if (cleanCode === 'ACADEMICS') return "Kongu Engineering College";
  return cleanCode.length <= 5 ? `Department of ${cleanCode}` : deptCode.trim();
};

const calculateExperience = (dojStr, previousExpRows = []) => {
  let kecYears = 0;
  if (dojStr) {
    const match = dojStr.match(/\b(19|20)\d{2}\b/);
    if (match) {
      const joinYear = parseInt(match[0], 10);
      const currentYear = new Date().getFullYear();
      kecYears = Math.max(0, currentYear - joinYear);
    }
  }

  let prevYears = 0;
  if (Array.isArray(previousExpRows)) {
    previousExpRows.forEach(exp => {
      const yrs = parseFloat(exp["No of Years"] || exp["Experience"] || exp["Duration"] || 0);
      if (!isNaN(yrs)) prevYears += yrs;
    });
  }

  const totalYears = kecYears + prevYears;
  if (totalYears === 0) return "Faculty";
  return `${totalYears}+ Years`;
};

const FacultyPortfolioPage = () => {
  const { staffId, deptSlug, facultySlug, facultyName: paramFacultyName } = useParams();
  const facultyName = paramFacultyName || facultySlug;
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const queryId = searchParams.get('id');
  
  const exactStaffId = queryId || (staffId && /^\d+$/.test(staffId) ? staffId : null);

  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [reportData, setReportData] = useState(null);
  const [matchedFaculty, setMatchedFaculty] = useState(null);
  const [activeResearchTab, setActiveResearchTab] = useState('journals');
  const [activeEventsTab, setActiveEventsTab] = useState('all');

  useEffect(() => {
    window.scrollTo(0, 0);
    setLoading(true);

    let isMounted = true;
    const minLoadTimer = new Promise(resolve => setTimeout(resolve, 3000));

    const resolveAndFetch = async () => {
      // 1. Fetch admin department faculty (with DB-uploaded photos and designations) & live Linways staff
      let adminList = [];
      let liveList = [];
      if (deptSlug) {
        const cleanSlug = (deptSlug || '').toLowerCase().replace(/[^a-z0-9]/g, '');
        try {
          const [admRes, liveRes] = await Promise.all([
            fetchAdminDepartmentFaculty(cleanSlug),
            fetchLinwaysDepartmentStaffs(cleanSlug)
          ]);
          adminList = admRes || [];
          liveList = liveRes || [];
        } catch (e) {
          console.error("Error fetching department faculty lists:", e);
        }
      }

      // Also get static list for extra link/meta attributes
      let staticList = [];
      if (deptSlug) {
        staticList = getFacultyByDepartment(deptSlug);
      }

      let candidateList = [...(adminList || []), ...(liveList || []), ...(staticList || [])];

      let found = null;
      // 1. If facultyName is present in the URL, match by name slug FIRST!
      // This strictly prevents conflicts where an admin DB row ID collides with a different staff's Linways ID.
      if (facultyName) {
        if (exactStaffId) {
          // If both name and ID are provided, prefer the candidate matching both name and ID
          found = candidateList.find(f => 
            isStrictNameMatch(f.name, facultyName) && 
            (String(f.linways_staff_id) === String(exactStaffId) || String(f.id) === String(exactStaffId))
          );
        }
        if (!found) {
          found = candidateList.find(f => isStrictNameMatch(f.name, facultyName));
        }
      }

      // 2. If no facultyName in URL, match by exactStaffId (preferring linways_staff_id first, then live staff id, then DB id)
      if (!found && exactStaffId) {
        found = liveList.find(l => String(l.linways_staff_id) === String(exactStaffId) || String(l.id) === String(exactStaffId))
             || staticList.find(s => String(s.linways_staff_id) === String(exactStaffId))
             || candidateList.find(f => String(f.linways_staff_id) === String(exactStaffId))
             || candidateList.find(f => String(f.id) === String(exactStaffId));
      }

      // 3. Fallback: Search across all other departments if not found in current department
      if (!found && facultyName) {
        const allDepts = ["IT", "CSE", "CIVIL", "MECH", "ECE", "EEE", "EIE", "AIDS", "AIML", "AUTO", "CHEMICAL", "CSD", "CTPG", "CTUG", "ENGLISH", "FOODTECH", "MATHS", "MBA", "MCA", "MTS", "PHYSICS"];
        for (const d of allDepts) {
          const list = getFacultyByDepartment(d);
          found = list.find(f => isStrictNameMatch(f.name, facultyName));
          if (found) break;
        }
      }
      if (!found && exactStaffId) {
        const allDepts = ["IT", "CSE", "CIVIL", "MECH", "ECE", "EEE", "EIE", "AIDS", "AIML", "AUTO", "CHEMICAL", "CSD", "CTPG", "CTUG", "ENGLISH", "FOODTECH", "MATHS", "MBA", "MCA", "MTS", "PHYSICS"];
        for (const d of allDepts) {
          const list = getFacultyByDepartment(d);
          found = list.find(f => String(f.linways_staff_id) === String(exactStaffId) || String(f.id) === String(exactStaffId));
          if (found) break;
        }
      }

      // 4. Merge admin, live & static data for full richness (image_url, profile_link, designations)
      if (found) {
        const matchedStatic = staticList.find(s => isStrictNameMatch(s.name, found.name));
        const matchedLive = liveList.find(l => isStrictNameMatch(l.name, found.name));
        const matchedAdmin = adminList.find(a => isStrictNameMatch(a.name, found.name));

        const chosenImg = matchedAdmin?.image_url || matchedAdmin?.image || matchedLive?.image_url || matchedLive?.image || matchedStatic?.image || found.image_url || found.image || null;
        const chosenLink = matchedAdmin?.profile_link || matchedAdmin?.profileLink || matchedLive?.profile_link || matchedLive?.profileLink || matchedStatic?.profileLink || found.profile_link || found.profileLink || null;
        const chosenDesignation = matchedAdmin?.designation || matchedLive?.designation || matchedStatic?.designation || found.designation;

        // Only real Linways IDs may be used here. Admin DB rows (source === 'database') carry
        // their own DB primary key in `id`, which is NOT a Linways staff ID and can collide
        // with a different person (e.g. Dr. T. Abirami AIML DB id vs T. Abirami ECE).
        const liveLinwaysId = matchedLive
          ? (matchedLive.linways_staff_id || (matchedLive.source !== 'database' ? matchedLive.id : null))
          : null;
        const resolvedLinwaysId = liveLinwaysId || (found?.linways_staff_id ? found.linways_staff_id : null) || exactStaffId || null;

        found = {
          ...matchedStatic,
          ...found,
          ...matchedLive,
          ...matchedAdmin,
          linways_staff_id: resolvedLinwaysId,
          designation: chosenDesignation,
          image: chosenImg,
          image_url: chosenImg,
          profileLink: chosenLink,
          profile_link: chosenLink
        };
      }

      if (isMounted) {
        setMatchedFaculty(found || null);
      }

      // 2. Fetch Linways report data for verified linways_staff_id, URL exactStaffId, or matching staff name
      const linwaysIdToFetch = found?.linways_staff_id || exactStaffId || null;
      const searchName = found?.name || facultyName || staffId;

      let fetchedReport = null;

      // Strict check: Only accept report by ID if it has a valid staff name AND strictly matches the searched faculty name.
      // Dummy/empty accounts (where staff_info.name is null/empty or mismatched) MUST be rejected!
      if (linwaysIdToFetch && /^\d+$/.test(String(linwaysIdToFetch))) {
        try {
          const data = await fetchLinwaysStaffReport(linwaysIdToFetch, searchName);
          if (data) {
            const reportName = data?.staff_info?.name || data?.staff_name || "";
            const reportId = data?.staff_info?.id;
            // The backend may fall back to a name lookup when the ID is unknown, which can
            // return a different person with the same name. Only accept the report if it is
            // for the exact ID we asked for; otherwise use the disambiguating name search below.
            const idMatches = reportId === undefined || reportId === null || String(reportId) === String(linwaysIdToFetch);
            if (reportName && idMatches && isStrictNameMatch(reportName, searchName)) {
              fetchedReport = data;
            }
          }
        } catch (e) {
          console.log("Linways ID fetch error:", e);
        }
      }

      // If report is still null, search Linways staff list by name college-wide
      if (!fetchedReport && searchName) {
        try {
          const allStaffs = await fetchAllLinwaysStaffs();
          if (allStaffs && allStaffs.length > 0) {
            // Find all matching staff by strict name
            const matchingStaffs = allStaffs.filter(s => isStrictNameMatch(s.name, searchName));

            if (matchingStaffs.length > 0) {
              let chosenStaff = matchingStaffs[0];

              // If multiple staff share the same name (e.g. T. Abirami in ECE vs Dr. T. Abirami in IT/AIML),
              // disambiguate using Title (Dr vs non-Dr) and Department!
              if (matchingStaffs.length > 1) {
                const normDept = (deptSlug || "").toLowerCase().replace(/[^a-z0-9]/g, "");
                const searchLower = (searchName || "").toLowerCase();
                const searchHasDr = /\bdr\.?\b/i.test(searchLower);

                let bestScore = -1;
                matchingStaffs.forEach(st => {
                  let score = 0;
                  const stLower = (st.name || "").toLowerCase();
                  const stHasDr = /\bdr\.?\b/i.test(stLower);
                  if (searchHasDr === stHasDr) score += 10;

                  const stDept = (st.departmentName || st.department || "").toLowerCase().replace(/[^a-z0-9]/g, "");
                  if (normDept && stDept) {
                    if (normDept === stDept || normDept.includes(stDept) || stDept.includes(normDept)) {
                      score += 20;
                    }
                  }

                  if (score > bestScore) {
                    bestScore = score;
                    chosenStaff = st;
                  }
                });
              }

              if (chosenStaff && chosenStaff.id) {
                const data = await fetchLinwaysStaffReport(chosenStaff.id);
                if (data) {
                  const reportName = data?.staff_info?.name || data?.staff_name || "";
                  if (reportName && isStrictNameMatch(reportName, searchName)) {
                    fetchedReport = data;
                    if (found) {
                      found.linways_staff_id = chosenStaff.id;
                      if (!found.code && chosenStaff.code) found.code = chosenStaff.code;
                    }
                  }
                }
              }
            }
          }
        } catch (e) {
          console.log("Linways name search error:", e);
        }
      }

      if (isMounted) {
        setReportData(fetchedReport);
      }
    };

    Promise.all([resolveAndFetch(), minLoadTimer]).then(() => {
      if (isMounted) {
        setLoading(false);
      }
    });

    return () => {
      isMounted = false;
    };
  }, [exactStaffId, facultyName, staffId, deptSlug]);

  // Helper to extract rows from Linways API sections
  const reportSections = reportData?.data || [];
  
  const getSectionData = (secName) => {
    const keywords = Array.isArray(secName) ? secName : [secName];
    const matchingSecs = reportSections.filter(s => {
      const name = (s.name || "").toUpperCase();
      return keywords.some(k => name.includes(k.toUpperCase()));
    });
    
    const rows = [];
    matchingSecs.forEach(sec => {
      if (sec.data && Array.isArray(sec.data)) {
        sec.data.forEach(item => {
          if (item.data && Array.isArray(item.data)) {
            rows.push(...item.data);
          } else if (typeof item === 'object' && !item.headers) {
            rows.push(item);
          }
        });
      }
    });
    return rows;
  };

  const personalRows = getSectionData("PERSONAL DETAILS");
  const personal = personalRows[0] || {};

  let rawName = matchedFaculty?.name || personal["Name"] || reportData?.staff_info?.name;
  if (!rawName || rawName === "Faculty Member") {
    const fallbackSource = facultyName || staffId;
    if (fallbackSource && fallbackSource !== "Faculty Member") {
      rawName = fallbackSource.split(/[-_]/).map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
    }
  }
  const name = formatFacultyName(rawName);

  let rawDesig = personal["Designation"];
  if (!rawDesig || rawDesig === "Faculty Member" || rawDesig === "Academics") {
    rawDesig = (reportData?.staff_info?.designation && reportData.staff_info.designation !== "Faculty Member") ? reportData.staff_info.designation : null;
  }
  if (!rawDesig || rawDesig === "Faculty Member" || rawDesig === "Academics") {
    rawDesig = matchedFaculty?.designation || "Assistant Professor";
  }
  const formatDesignation = (desigStr) => {
    if (!desigStr || typeof desigStr !== 'string') return "Assistant Professor";
    let d = desigStr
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
        if (word.startsWith('(') && word.endsWith(')')) return '(' + cleanWord.toUpperCase() + ')';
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
  const designation = formatDesignation(rawDesig);
  const rawDepartment = (personal["Department"] && personal["Department"].toUpperCase() !== "ACADEMICS")
    ? personal["Department"]
    : (reportData?.staff_info?.department && reportData.staff_info.department.toUpperCase() !== "ACADEMICS")
    ? reportData.staff_info.department
    : (matchedFaculty?.department && matchedFaculty.department.toUpperCase() !== "ACADEMICS")
    ? matchedFaculty.department
    : deptSlug || "";
  const department = getFullDepartmentName(rawDepartment);
  const email = personal["E-mail"] || personal["Email"] || reportData?.staff_info?.email || "";
  const mobile = personal["Mobile"] || personal["Mobile Number"] || reportData?.staff_info?.phone || "";
  const dateOfJoining = personal["Date of joining in KEC"] || personal["Date of Joining In KEC"] || reportData?.staff_info?.date_of_joining || "";
  const specialization = personal["Area of Specialisation"] || "";

  // Universal Duration Parser Helper (handles '2 years10 months', '1Y 7M', '11M', '4Y 9M', '2.5', dates)
  const parseExperienceMonths = (durationStr, startDateStr, endDateStr) => {
    let dur = String(durationStr || '').trim().toLowerCase();
    let totalMonths = 0;

    if (dur) {
      // Normalize attached numbers and letters: 'years10' -> 'years 10', '1y' -> '1 y'
      dur = dur.replace(/([a-zA-Z])(\d)/g, '$1 $2').replace(/(\d)([a-zA-Z])/g, '$1 $2');

      const yearMatch = dur.match(/(\d+(?:\.\d+)?)\s*(?:years?|yrs?|y)\b/i);
      const monthMatch = dur.match(/(\d+)\s*(?:months?|mos?|m)\b/i);

      const y = yearMatch ? parseFloat(yearMatch[1]) : 0;
      const m = monthMatch ? parseInt(monthMatch[1], 10) : 0;

      if (!yearMatch && !monthMatch) {
        const numVal = parseFloat(dur);
        if (!isNaN(numVal) && numVal > 0 && numVal < 60) {
          totalMonths = Math.round(numVal * 12);
        }
      } else {
        totalMonths = Math.round(y * 12 + m);
      }
    }

    // Fallback: calculate from Start Date and End Date if duration wasn't parseable
    if (totalMonths === 0 && startDateStr && endDateStr) {
      try {
        const parseD = (s) => {
          const parts = String(s).trim().split(/[-/]/);
          if (parts.length === 3) {
            if (parts[2].length === 4) return new Date(parseInt(parts[2], 10), parseInt(parts[1], 10) - 1, parseInt(parts[0], 10));
            if (parts[0].length === 4) return new Date(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10));
          }
          if (parts.length === 1 && /^\d{4}$/.test(parts[0])) {
            return new Date(parseInt(parts[0], 10), 0, 1);
          }
          return null;
        };

        const sDate = parseD(startDateStr);
        const eDate = parseD(endDateStr);
        if (sDate && eDate && !isNaN(sDate.getTime()) && !isNaN(eDate.getTime())) {
          const diffMonths = (eDate.getFullYear() - sDate.getFullYear()) * 12 + (eDate.getMonth() - sDate.getMonth());
          if (diffMonths > 0) totalMonths = diffMonths;
        }
      } catch (err) {
        // ignore date parse errors
      }
    }

    return totalMonths;
  };

  // Previous Experience data from Linways / ExAT
  const expRows = getSectionData("PREVIOUS EXPERIENCE");

  // 1. Calculate Industry Experience across all formats & records
  let calculatedIndExp =
    personal["Industry Experience"] ||
    personal["Industrial Experience"] ||
    personal["Industry Exp"] ||
    matchedFaculty?.industryExperience ||
    matchedFaculty?.industry_experience ||
    null;

  if (!calculatedIndExp && expRows.length > 0) {
    let indMonths = 0;

    expRows.forEach((ex) => {
      const orgType = String(ex["Type of Organization"] || ex["Organization Type"] || "").trim().toLowerCase();
      const org = String(ex["Name of Institution/Organization"] || ex["Name of the Institution"] || ex["Institution"] || ex["Company"] || ex["Organization"] || "").trim().toLowerCase();
      const des = String(ex["Position/Designation"] || ex["Designation"] || "").trim().toLowerCase();

      const isExplicitIndustry = orgType.includes("industry") || orgType.includes("industrial") || orgType.includes("corporate") || orgType.includes("company") || orgType.includes("pvt");
      const isExplicitAcademia = orgType.includes("academic") || orgType.includes("academia") || orgType.includes("teaching") || org.includes("college") || org.includes("university") || org.includes("school") || org.includes("polytechnic") || org.includes("institute");
      
      const isIndustryKeywords = org.includes("ltd") || org.includes("pvt") || org.includes("inc") || org.includes("corp") || org.includes("tech") || org.includes("solutions") || org.includes("consultancy") || org.includes("services") || org.includes("tcs") || org.includes("infosys") || org.includes("wipro") || org.includes("cognizant") || des.includes("engineer") || des.includes("developer") || des.includes("analyst") || des.includes("consultant");

      const isIndustry = isExplicitIndustry || (!isExplicitAcademia && isIndustryKeywords);

      if (isIndustry) {
        const m = parseExperienceMonths(ex["Duration"] || ex["Experience"] || ex["No of Years"], ex["Start Date"] || ex["From Date"] || ex["From"], ex["End Date"] || ex["To Date"] || ex["To"]);
        indMonths += m;
      }
    });

    if (indMonths > 0) {
      const years = Math.floor(indMonths / 12);
      const months = indMonths % 12;

      if (years > 0 && months > 0) {
        calculatedIndExp = `${years} Years ${months} Months`;
      } else if (years > 0) {
        calculatedIndExp = `${years} Years`;
      } else if (months > 0) {
        calculatedIndExp = `${months} Months`;
      }
    }
  }

  const industryExp = calculatedIndExp || "Nil";

  // 2. Calculate Total Teaching Experience (KEC Experience + Pre-KEC Academic Experience)
  let calculatedTeachingExp = personal["Teaching Experience"] || null;
  if (!calculatedTeachingExp) {
    let kecMonths = 0;
    let kecJoinYear = null;
    if (dateOfJoining) {
      const dmY = dateOfJoining.match(/(\d{1,2})[-/](\d{1,2})[-/]((?:19|20)\d{2})/);
      const yMd = dateOfJoining.match(/((?:19|20)\d{2})[-/](\d{1,2})[-/](\d{1,2})/);
      const now = new Date();
      if (dmY) {
        const joinYear = parseInt(dmY[3], 10);
        const joinMonth = parseInt(dmY[2], 10);
        kecJoinYear = joinYear;
        kecMonths = Math.max(0, (now.getFullYear() - joinYear) * 12 + (now.getMonth() + 1 - joinMonth));
      } else if (yMd) {
        const joinYear = parseInt(yMd[1], 10);
        const joinMonth = parseInt(yMd[2], 10);
        kecJoinYear = joinYear;
        kecMonths = Math.max(0, (now.getFullYear() - joinYear) * 12 + (now.getMonth() + 1 - joinMonth));
      } else {
        const yearMatch = dateOfJoining.match(/\b(19|20)\d{2}\b/);
        if (yearMatch) {
          const startYear = parseInt(yearMatch[0], 10);
          kecJoinYear = startYear;
          kecMonths = Math.max(0, (now.getFullYear() - startYear) * 12);
        }
      }
    }

    let prevAcadMonths = 0;
    if (expRows.length > 0) {
      const seenExpKeys = new Set();
      expRows.forEach((ex) => {
        const orgType = String(ex["Type of Organization"] || ex["Organization Type"] || "").trim().toLowerCase();
        const org = String(ex["Name of Institution/Organization"] || ex["Name of the Institution"] || ex["Institution"] || ex["Company"] || ex["Organization"] || "").trim().toLowerCase();
        const startStr = String(ex["Start Date"] || ex["From Date"] || ex["From"] || "").trim();
        const endStr = String(ex["End Date"] || ex["To Date"] || ex["To"] || "").trim();
        const durStr = String(ex["Duration"] || ex["Experience"] || ex["No of Years"] || "").trim();

        const expKey = `${org}|${startStr}|${endStr}|${durStr}`;
        if (seenExpKeys.has(expKey)) return;
        seenExpKeys.add(expKey);

        // Skip Kongu Engineering College entries or rows starting on/after KEC joining year (already counted in kecMonths)
        if (org.includes("kongu") || /\bkec\b/i.test(org)) return;
        const startYrMatch = startStr.match(/\b(19|20)\d{2}\b/);
        if (kecJoinYear && startYrMatch && parseInt(startYrMatch[0], 10) >= kecJoinYear) {
          return;
        }

        const isExplicitIndustry = orgType.includes("industry") || orgType.includes("industrial") || orgType.includes("corporate");
        const isAcademic = orgType.includes("academic") || orgType.includes("teaching") || org.includes("college") || org.includes("university") || org.includes("school") || org.includes("institute") || !isExplicitIndustry;

        if (isAcademic && !isExplicitIndustry) {
          const m = parseExperienceMonths(durStr, startStr, endStr);
          prevAcadMonths += m;
        }
      });
    }

    const totalTeachingYears = Math.floor((kecMonths + prevAcadMonths) / 12);
    if (totalTeachingYears > 0) {
      calculatedTeachingExp = `${totalTeachingYears}+ Years`;
    } else {
      calculatedTeachingExp = "1+ Years";
    }
  }

  const teachingExp = calculatedTeachingExp;

  // Helper to classify, filter, and order qualifications: UG -> PG -> Ph.D. (if present)
  // Rejects schools (SSLC, HSC, 10th, 12th) and unwanted details (Diplomas, NET, SET, etc.)
  const parseAndOrderQualifications = (rows, facName) => {
    if (!Array.isArray(rows)) return [];

    const classified = [];

    rows.forEach(q => {
      if (!q || typeof q !== 'object') return;

      const deg = (q["Academic Degree"] || q["Degree"] || q["Qualification"] || "").trim();
      const spec = (q["Specialization"] || "").trim();
      const cat = (q["Category"] || "").trim();
      const fullText = `${deg} ${spec} ${cat}`.toLowerCase();

      // 1. Filter out schools and unwanted items immediately
      if (
        /\b(sslc|hsc|10th|12th|matric|matriculation|higher\s*secondary|high\s*school|school|cbse|icse|puc|pre-university)\b/i.test(fullText) ||
        /\b(diploma|polytechnic|iti|certificate|cert\b|foundation)\b/i.test(fullText) ||
        /\b(net|slet|set|gate|csir)\b/i.test(deg.toLowerCase()) ||
        /\b(net|slet|set|gate|csir)\b/i.test(cat.toLowerCase())
      ) {
        return; // Exclude schools and non-degree items
      }

      // Extract year if available for chronological sorting within same level
      let year = 0;
      const fromVal = q["From"] || q["Year"] || q["Year of Passing"] || q["From Date"] || "";
      const yMatch = String(fromVal).match(/\b(19\d{2}|20\d{2})\b/);
      if (yMatch) {
        year = parseInt(yMatch[0], 10);
      }

      // 2. Check Ph.D. / Doctoral
      if (/\b(ph\.?d|doctor\s*of\s*philosophy|doctorate|d\.?sc)\b/i.test(deg) || /\b(ph\.?d|doctor\s*of\s*philosophy)\b/i.test(fullText)) {
        classified.push({
          level: 'phd',
          order: 3,
          year,
          degree: 'Ph.D.',
          spec: spec || 'Doctor of Philosophy',
          pillText: 'Doctoral',
          pillClass: 'pill-navy',
          raw: q
        });
        return;
      }

      // 3. Check PG (Post Graduate)
      if (
        /\b(m\.?e\.?|m\.?tech|m\.?sc|m\.?phil|m\.?s\.?|mca|mba|m\.?com|m\.?a\.?|m\.?arch|m\.?des|m\.?pharm|master|post\s*graduate|p\.?g\.?)\b/i.test(deg) &&
        !/\b(b\.?e\.?|b\.?tech|b\.?sc|bca|b\.?com|b\.?a\.?|bachelor)\b/i.test(deg)
      ) {
        let shortDegree = 'M.E.';
        const m = deg.match(/\b(M\.?E\.?|M\.?Tech|M\.?Sc|MCA|MBA|M\.?Phil|M\.?S\.?|M\.?Com|M\.?A\.?|M\.?Arch)\b/i);
        if (m) {
          const u = m[0].toUpperCase().replace(/\./g, '');
          if (u === 'ME') shortDegree = 'M.E.';
          else if (u === 'MTECH') shortDegree = 'M.Tech.';
          else if (u === 'MSC') shortDegree = 'M.Sc.';
          else if (u === 'MCA') shortDegree = 'MCA';
          else if (u === 'MBA') shortDegree = 'MBA';
          else if (u === 'MPHIL') shortDegree = 'M.Phil.';
          else if (u === 'MS') shortDegree = 'M.S.';
          else if (u === 'MCOM') shortDegree = 'M.Com.';
          else if (u === 'MA') shortDegree = 'M.A.';
          else if (u === 'MARCH') shortDegree = 'M.Arch.';
          else shortDegree = m[0];
        } else if (/master\s*of\s*technology/i.test(deg)) shortDegree = 'M.Tech.';
        else if (/master\s*of\s*science/i.test(deg)) shortDegree = 'M.Sc.';
        else if (/master\s*of\s*computer/i.test(deg)) shortDegree = 'MCA';
        else if (/master\s*of\s*business/i.test(deg)) shortDegree = 'MBA';
        else if (/master/i.test(deg)) shortDegree = 'PG';
        else shortDegree = deg.split(/[(-]/)[0].trim();

        classified.push({
          level: 'pg',
          order: 2,
          year,
          degree: shortDegree,
          spec: spec || '',
          pillText: 'Post Graduate',
          pillClass: 'pill-cyan',
          raw: q
        });
        return;
      }

      // 4. Check UG (Under Graduate)
      if (
        /\b(b\.?e\.?|b\.?tech|b\.?sc|bca|bba|b\.?com|b\.?a\.?|b\.?arch|b\.?pharm|b\.?ed|bachelor|under\s*graduate|u\.?g\.?)\b/i.test(deg)
      ) {
        let shortDegree = 'B.E.';
        const m = deg.match(/\b(B\.?E\.?|B\.?Tech|B\.?Sc|BCA|BBA|B\.?Com|B\.?A\.?|B\.?Arch)\b/i);
        if (m) {
          const u = m[0].toUpperCase().replace(/\./g, '');
          if (u === 'BE') shortDegree = 'B.E.';
          else if (u === 'BTECH') shortDegree = 'B.Tech.';
          else if (u === 'BSC') shortDegree = 'B.Sc.';
          else if (u === 'BCA') shortDegree = 'BCA';
          else if (u === 'BBA') shortDegree = 'BBA';
          else if (u === 'BCOM') shortDegree = 'B.Com.';
          else if (u === 'BA') shortDegree = 'B.A.';
          else if (u === 'BARCH') shortDegree = 'B.Arch.';
          else shortDegree = m[0];
        } else if (/bachelor\s*of\s*technology/i.test(deg)) shortDegree = 'B.Tech.';
        else if (/bachelor\s*of\s*science/i.test(deg)) shortDegree = 'B.Sc.';
        else if (/bachelor\s*of\s*computer/i.test(deg)) shortDegree = 'BCA';
        else if (/bachelor\s*of\s*commerce/i.test(deg)) shortDegree = 'B.Com.';
        else if (/bachelor/i.test(deg)) shortDegree = 'UG';
        else shortDegree = deg.split(/[(-]/)[0].trim();

        classified.push({
          level: 'ug',
          order: 1,
          year,
          degree: shortDegree,
          spec: spec || '',
          pillText: 'Under Graduate',
          pillClass: 'pill-lime',
          raw: q
        });
        return;
      }
    });

    // If faculty has "Dr." in name and Ph.D. was not explicitly present in rows, include Ph.D.
    const hasDr = facName && /^(dr|doctor)\b/i.test(facName.trim());
    const hasPhd = classified.some(c => c.level === 'phd');
    if (hasDr && !hasPhd) {
      classified.push({
        level: 'phd',
        order: 3,
        year: 9999,
        degree: 'Ph.D.',
        spec: 'Doctor of Philosophy',
        pillText: 'Doctoral',
        pillClass: 'pill-navy',
        raw: {
          "Academic Degree": "Ph.D.",
          "Specialization": "Doctor of Philosophy",
          "Institution": "Recognized Research Institution"
        }
      });
    }

    // Deduplicate by level and degree
    const uniqueList = [];
    const seen = new Set();
    classified.forEach(c => {
      const key = `${c.level}_${c.degree}`.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        uniqueList.push(c);
      }
    });

    // STRICT ORDER: UG (1) -> PG (2) -> Ph.D. (3 if present)
    // Within same level: sort chronologically by year ascending
    uniqueList.sort((a, b) => {
      if (a.order !== b.order) {
        return a.order - b.order;
      }
      return (a.year || 0) - (b.year || 0);
    });
    return uniqueList;
  };

  const orderQualificationString = (qualStr, facName = "") => {
    if (!qualStr || typeof qualStr !== "string") {
      if (facName && /^(dr|doctor)\b/i.test(facName.trim())) return "Ph.D.";
      return "";
    }
    const tokens = qualStr.split(/[,/|•+;]/).map(t => t.trim()).filter(Boolean);
    
    const getDegLevel = (deg) => {
      const d = deg.toLowerCase();
      if (/\b(ph\.?d|doctorate|doctor\s*of\s*philosophy|d\.?sc)\b/i.test(d)) return 3;
      if (/\b(m\.?e\.?|m\.?tech|m\.?sc|mca|mba|m\.?phil|m\.?s\.?|m\.?com|m\.?a\.?|m\.?arch|m\.?des|m\.?pharm|master|post\s*graduate|p\.?g\.?)\b/i.test(d) && !/\b(b\.?e\.?|b\.?tech|b\.?sc|bca|b\.?com|b\.?a\.?|bachelor)\b/i.test(d)) return 2;
      if (/\b(b\.?e\.?|b\.?tech|b\.?sc|bca|bba|b\.?com|b\.?a\.?|b\.?arch|b\.?pharm|b\.?ed|bachelor|under\s*graduate|u\.?g\.?)\b/i.test(d)) return 1;
      return 2;
    };

    const normalizedTokens = tokens.map(t => {
      let clean = t;
      if (/\bph\.?d\b/i.test(clean)) clean = "Ph.D.";
      else if (/\bb\.?tech\b/i.test(clean)) clean = "B.Tech.";
      else if (/\bb\.?e\.?\b/i.test(clean) && !/btech|biotech/i.test(clean)) clean = "B.E.";
      else if (/\bb\.?sc\b/i.test(clean)) clean = "B.Sc.";
      else if (/\bm\.?tech\b/i.test(clean)) clean = "M.Tech.";
      else if (/\bm\.?e\.?\b/i.test(clean) && !/mtech/i.test(clean)) clean = "M.E.";
      else if (/\bm\.?sc\b/i.test(clean)) clean = "M.Sc.";
      else if (/\bmca\b/i.test(clean)) clean = "MCA";
      else if (/\bmba\b/i.test(clean)) clean = "MBA";
      return { token: clean, level: getDegLevel(clean) };
    });

    if (facName && /^(dr|doctor)\b/i.test(facName.trim())) {
      if (!normalizedTokens.some(t => t.level === 3)) {
        normalizedTokens.push({ token: "Ph.D.", level: 3 });
      }
    }

    const seen = new Set();
    const unique = [];
    normalizedTokens.forEach(t => {
      const k = t.token.toLowerCase();
      if (!seen.has(k)) {
        seen.add(k);
        unique.push(t);
      }
    });

    unique.sort((a, b) => a.level - b.level);
    return unique.map(t => t.token).join(", ");
  };

  const qualRows = getSectionData("QUALIFICATION");
  const orderedQuals = parseAndOrderQualifications(qualRows, name);
  const rawFallbackQual = personal["Qualification"] || personal["Academic Qualification"] || matchedFaculty?.qualification || "";
  const qualString = orderedQuals.length > 0 
    ? orderedQuals.map(q => q.degree).join(", ") 
    : orderQualificationString(rawFallbackQual, name);

  // Helper functions for deduplication, event title extraction & subjects handled
  const extractEventTitle = (item) => {
    if (!item || typeof item !== 'object') return "Faculty Development Program";
    
    const titleKeys = [
      "Title of the program",
      "Title of the Program",
      "Name of the Program",
      "Name of the Programme",
      "Title of the Event",
      "Name of Event",
      "Name of the Event",
      "Title of Program",
      "Title of Event",
      "Title",
      "Topic",
      "Theme",
      "Course Title",
      "Event Name",
      "Programme Title"
    ];
    
    for (const k of titleKeys) {
      if (item[k] && typeof item[k] === 'string' && item[k].trim() && item[k].trim().length > 3) {
        return cleanTitle(item[k].trim());
      }
    }

    const fallbackType = item["Select Programme"] || item["Type of Event"] || item["Type"] || item["Category"] || "";
    const fallbackTitle = item["Title"] || item["Name"] || "";

    if (fallbackTitle && fallbackTitle.length > 3) return cleanTitle(fallbackTitle);
    if (fallbackType) return `${toTitleCase(fallbackType)} Program`;

    return "Faculty Development Program";
  };

  // Helper to validate if row has real non-empty content
  const isValidLinwaysRow = (row) => {
    if (!row || typeof row !== 'object') return false;
    const values = Object.entries(row)
      .filter(([k]) => !['id', 'created_at', 'updated_at', '_id'].includes(k.toLowerCase()))
      .map(([, v]) => String(v || '').trim())
      .filter(v => v.length > 0 && v !== '-' && v.toLowerCase() !== 'null' && v.toLowerCase() !== 'undefined');
    return values.length > 0;
  };

  // Only remove 100% exact identical duplicates across data fields, preserving all unique real records
  const filterAndPreserveRows = (rows) => {
    if (!rows || !Array.isArray(rows) || !rows.length) return [];
    const seen = new Set();
    const result = [];
    rows.forEach(r => {
      if (!isValidLinwaysRow(r)) return;
      // Build signature of all non-empty properties
      const sig = Object.entries(r)
        .filter(([k]) => !['id', 'created_at', 'updated_at', '_id'].includes(k.toLowerCase()))
        .map(([k, v]) => `${k}:${String(v || '').trim().toLowerCase()}`)
        .filter(pair => !pair.endsWith(':') && !pair.endsWith(':-'))
        .sort()
        .join('|');
      
      if (!sig || !seen.has(sig)) {
        if (sig) seen.add(sig);
        result.push(r);
      }
    });
    return result;
  };

  // Dynamic Sections from Linways API
  const rawPubRows = getSectionData(["PUBLICATIONS", "JOURNAL", "BOOK", "CHAPTER"]);
  const rawConfRows = getSectionData(["CONFERENCE", "PROCEEDING"]);
  const rawPatentRows = getSectionData(["PATENT"]);
  const rawProjectRows = getSectionData(["PROJECTS", "PROJECT", "FUNDED"]);
  const rawConsultancyRows = getSectionData(["CONSULTANCY", "CONSULTING"]);
  const rawMembershipRows = getSectionData(["MEMBERSHIP", "MEMBER", "SOCIETY"]);
  const rawAwardRows = getSectionData(["AWARDS", "ACHIEVEMENT", "HONOUR", "HONOR"]);
  const rawEventRows = getSectionData(["EVENTS ORGANIZED", "EVENT", "WORKSHOP"]);
  const rawFdpRows = getSectionData(["FACULTY DEVELOPMENT PROGRAM", "FDP", "STTP", "TRAINING"]);
  const rawPhdRows = getSectionData(["PHD", "GUIDESHIP", "RESEARCH GUIDESHIP", "GUIDE"]);
  const rawOutsideRows = getSectionData(["OUTSIDE WORLD INTERACTION", "OUTSIDE WORLD", "EXPERT VISIT"]);
  const rawTeachingInnovations = getSectionData(["TEACHING INNOVATION", "TEACHING INNOVATIONS", "PEDAGOGICAL", "INNOVATIVE TEACHING"]);
  const rawCommitteeRows = getSectionData(["CONTRIBUTION THROUGH COMMITTEE", "INSTITUTE COMMITTEE", "COMMITTEE"]);
  const rawClubRows = getSectionData(["CLUB OR CELL", "CONTRIBUTION THROUGH CLUB", "CELL CONTRIBUTION", "STUDENTS DEVELOPMENT"]);
  const rawPositionRows = getSectionData(["ACADEMIC POSITION", "ACADEMIC POSITIONS", "POSITION HELD", "POSITIONS"]);

  const pubRows = filterAndPreserveRows(rawPubRows);
  const confRows = filterAndPreserveRows(rawConfRows);
  const patentRows = filterAndPreserveRows(rawPatentRows);
  const projectRows = filterAndPreserveRows(rawProjectRows);
  const consultancyRows = filterAndPreserveRows(rawConsultancyRows);
  const membershipRows = filterAndPreserveRows(rawMembershipRows);
  const awardRows = filterAndPreserveRows(rawAwardRows);
  const eventRows = filterAndPreserveRows(rawEventRows);
  const fdpRows = filterAndPreserveRows(rawFdpRows);
  const phdRows = filterAndPreserveRows(rawPhdRows);
  const outsideRows = filterAndPreserveRows(rawOutsideRows);
  const teachingInnovationRows = filterAndPreserveRows(rawTeachingInnovations);
  const committeeRows = filterAndPreserveRows(rawCommitteeRows);
  const clubRows = filterAndPreserveRows(rawClubRows);
  const positionRows = filterAndPreserveRows(rawPositionRows);

  const isCurrentPosition = (endDateVal) => {
    const raw = String(endDateVal || "").trim().toLowerCase();
    if (!raw || ["-", "nil", "none", "na", "n/a", "null", "present", "current", "till date", "continuing", "ongoing", "working"].includes(raw)) {
      return true;
    }
    const dmy = raw.match(/^(\d{1,2})[-/](\d{1,2})[-/](\d{4})$/);
    if (dmy) {
      const parsed = new Date(Number(dmy[3]), Number(dmy[2]) - 1, Number(dmy[1]));
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      return !Number.isNaN(parsed.getTime()) && parsed >= today;
    }
    const ymd = raw.match(/^(\d{4})[-/](\d{1,2})[-/](\d{1,2})$/);
    if (ymd) {
      const parsed = new Date(Number(ymd[1]), Number(ymd[2]) - 1, Number(ymd[3]));
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      return !Number.isNaN(parsed.getTime()) && parsed >= today;
    }
    return false;
  };

  const currentPositions = positionRows
    .filter((pos) => isCurrentPosition(pos["End Date"] || pos["To Date"] || pos["To"] || ""))
    .map((pos) => {
      const basePos = String(pos["Name of Position"] || pos["Position"] || pos["Role"] || pos["Designation"] || "").trim();
      const otherSpec = String(pos["If Others, specify"] || pos["If Others, Specify"] || pos["Specify"] || "").trim();
      const title = (basePos.toLowerCase() === "others" || basePos.toLowerCase() === "other" || !basePos)
        ? (otherSpec || basePos)
        : basePos;
      return {
        title: toTitleCase(title),
        level: String(pos["Level"] || "").trim(),
        startDate: String(pos["Start Date"] || pos["From Date"] || "").trim(),
        contribution: String(pos["Contribution to the Institute"] || pos["Contribution"] || "").trim(),
      };
    })
    .filter((p) => p.title);

  // Unified Event Items for Tabbed Filtering
  const allEventItems = [
    ...eventRows.map(e => ({ ...e, _category: 'event' })),
    ...fdpRows.map(f => ({ ...f, _category: 'fdp' }))
  ];

  const displayedEvents = activeEventsTab === 'events'
    ? eventRows.map(e => ({ ...e, _category: 'event' }))
    : activeEventsTab === 'fdp'
    ? fdpRows.map(f => ({ ...f, _category: 'fdp' }))
    : allEventItems;

  // Extract all subjects handled dynamically
  const allSubjectsHandled = (() => {
    const subjectsSet = new Set();

    // 1. From Linways report sections
    const reportSections = reportData?.data || [];
    reportSections.forEach(sec => {
      const sName = (sec.name || "").toUpperCase();
      if (sName.includes("SUBJECT") || sName.includes("COURSE") || sName.includes("CLASS") || sName.includes("TEACHING")) {
        const items = sec.data || [];
        items.forEach(item => {
          const rows = (item.data && Array.isArray(item.data)) ? item.data : [item];
          rows.forEach(r => {
            if (typeof r === 'object') {
              const val = r["Name of Subject"] || r["Subject Name"] || r["Subject"] || r["Course Name"] || r["Course"] || r["Title"] || r["Name of the Subject"] || r["Subject Title"];
              if (val && typeof val === 'string' && val.trim().length > 2) {
                subjectsSet.add(cleanTitle(val.trim()));
              }
            } else if (typeof r === 'string' && r.trim().length > 2) {
              subjectsSet.add(cleanTitle(r.trim()));
            }
          });
        });
      }
    });

    // 2. From personal details
    const subjPersonal = personal["Subjects Handled"] || personal["Subjects"] || personal["Courses Handled"] || personal["Subject Handled"];
    if (subjPersonal && typeof subjPersonal === 'string') {
      subjPersonal.split(/[,;\n•]/).forEach(s => {
        if (s.trim().length > 2) subjectsSet.add(cleanTitle(s.trim()));
      });
    }

    // 3. From static matchedFaculty
    if (matchedFaculty?.subjectsHandled) {
      if (Array.isArray(matchedFaculty.subjectsHandled)) {
        matchedFaculty.subjectsHandled.forEach(s => subjectsSet.add(cleanTitle(String(s).trim())));
      } else if (typeof matchedFaculty.subjectsHandled === 'string') {
        matchedFaculty.subjectsHandled.split(/[,;\n•]/).forEach(s => {
          if (s.trim().length > 2) subjectsSet.add(cleanTitle(s.trim()));
        });
      }
    }

    // 4. From Specialization
    if (specialization && typeof specialization === 'string') {
      specialization.split(/[,;\n•]/).forEach(s => {
        if (s.trim().length > 2) subjectsSet.add(cleanTitle(s.trim()));
      });
    }

    const resList = Array.from(subjectsSet);
    return resList.length > 0 ? resList : ["Core Engineering", "Applied Sciences", "Laboratory Practice"];
  })();

  const facultyImg = matchedFaculty?.image_url || matchedFaculty?.image || reportData?.staff_info?.image_url || null;
  const fallbackStaticImage = facultyImg ? getFormattedImageUrl(facultyImg, null, getActiveApiBase()) : null;
  const rawImage = facultyImg || null;
  const image = getFormattedImageUrl(rawImage, fallbackStaticImage, getActiveApiBase());

  const hasSpecificNetworkLinks = matchedFaculty && (matchedFaculty.googleScholar || matchedFaculty.orcid || matchedFaculty.scopus || matchedFaculty.researchGate);
  const rawProfileLink = reportData?.staff_info?.profile_link || matchedFaculty?.profile_link || matchedFaculty?.profileLink || null;
  const finalProfileLink = (rawProfileLink && typeof rawProfileLink === 'string' && rawProfileLink.trim() && rawProfileLink.trim().toLowerCase() !== 'null' && rawProfileLink.trim().toLowerCase() !== 'undefined')
    ? rawProfileLink.trim()
    : null;

  const handleBack = () => {
    if (deptSlug) {
      const cleanSlug = deptSlug.toLowerCase().trim();
      navigate(`/${cleanSlug}`);
    } else if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate('/');
    }
  };

  const extractExpDetails = (ex) => {
    if (!ex || typeof ex !== "object") {
      return {
        desig: "Faculty",
        inst: "Previous Institution",
        duration: "Prior Service",
        startDate: "",
        endDate: "",
        type: ""
      };
    }

    // Actual EXAT / Linways keys
    const type =
      ex["Type of Organization"] ||
      ex["Organization Type"] ||
      "";

    const desig =
      ex["Position/Designation"] ||
      ex["Designation"] ||
      ex["Designation/Role"] ||
      ex["Post Held"] ||
      ex["Position"] ||
      ex["Role"] ||
      ex["Job Title"] ||
      "";

    const inst =
      ex["Name of Institution/Organization"] ||
      ex["Name of the Institution"] ||
      ex["Name of Institution"] ||
      ex["Institution"] ||
      ex["Name of the Organization"] ||
      ex["Organization"] ||
      ex["Company"] ||
      ex["Employer"] ||
      "";

    const startDate =
      ex["Start Date"] ||
      ex["From Date"] ||
      ex["From"] ||
      "";

    const endDate =
      ex["End Date"] ||
      ex["To Date"] ||
      ex["To"] ||
      "";

    const duration =
      ex["Duration"] ||
      ex["Experience"] ||
      ex["No of Years"] ||
      ex["No. of Years"] ||
      ex["Years"] ||
      "";

    return {
      desig: desig || "Faculty",
      inst: inst || "Previous Institution",
      duration: duration || "",
      startDate,
      endDate,
      type
    };
  };

  // Helper to format metric count: displays '-' when count is 0 or falsy instead of '00' or '0'
  const formatMetricCount = (count) => {
    const num = Number(count);
    if (!num || isNaN(num) || num <= 0) return "-";
    return num;
  };

  // Extract structured details for professional memberships card UI
  const extractMembershipDetails = (m, idx) => {
    if (!m || typeof m !== 'object') return null;
    const orgName = m["Name of the Professional Body/Society"] || 
                    m["Name of the Professional Society"] || 
                    m["Professional Body"] || 
                    m["Society Name"] || 
                    m["Professional Body/Society"] ||
                    m["Membership"] || 
                    m["Organization"] ||
                    `Professional Body #${idx + 1}`;
    
    const position = m["Position"] || m["Membership Type"] || m["Grade"] || m["Role"] || "Member";
    const level = m["Level"] || m["Category"] || "";
    const memId = m["Membership ID"] || m["Membership Number"] || m["Member ID"] || m["Membership No"] || "";
    const startDate = m["Start Date"] || m["From Date"] || m["From"] || m["Year"] || "";
    const endDate = m["End Date"] || m["To Date"] || m["To"] || "";

    let validity = "";
    if (startDate && endDate) {
      validity = `${startDate} – ${endDate}`;
    } else if (startDate) {
      validity = `Active since ${startDate}`;
    } else if (endDate) {
      validity = `Until ${endDate}`;
    }

    return {
      orgName: cleanTitle(orgName),
      position: toTitleCase(position),
      level: level ? toTitleCase(level) : "",
      memId,
      validity
    };
  };

  const scrollToSection = (secKey) => {
    if (['journals', 'conf', 'patents', 'projects', 'consultancy'].includes(secKey)) {
      setActiveResearchTab(secKey);
      setTimeout(() => {
        const el = document.getElementById('research-output-section');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 50);
    } else if (secKey === 'fdp') {
      setActiveEventsTab('fdp');
      setTimeout(() => {
        const el = document.getElementById('events-fdp-section');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 50);
    } else if (secKey === 'events') {
      setActiveEventsTab('events');
      setTimeout(() => {
        const el = document.getElementById('events-fdp-section');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 50);
    } else {
      const el = document.getElementById(`${secKey}-section`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  // Dynamic Metrics List: strictly keeps counts > 0 so zero / nil is never displayed
  const dynamicMetricsList = [
    { key: 'journals', label: 'Publications', count: pubRows.length, title: 'Click to view Publications & Journals' },
    { key: 'conf', label: 'Conferences Attended', count: confRows.length, title: 'Click to view Conferences Attended' },
    { key: 'patents', label: 'Patents', count: patentRows.length, title: 'Click to view Patents' },
    { key: 'projects', label: 'Funded Projects', count: projectRows.length, title: 'Click to view Funded Research Projects' },
    { key: 'consultancy', label: 'Consultancy', count: consultancyRows.length, title: 'Click to view Consultancy' },
    { key: 'phd', label: 'Ph.D. Guided', count: phdRows.length, title: 'Click to view Ph.D. Scholars Guided' },
    { key: 'fdp', label: 'FDP & STTP', count: fdpRows.length, title: 'Click to view Faculty Development Programs' },
    { key: 'events', label: 'Events Organized', count: eventRows.length, title: 'Click to view Events Organized' },
    { key: 'awards', label: 'Awards & Honors', count: awardRows.length, title: 'Click to view Awards & Achievements' },
    { key: 'memberships', label: 'Memberships', count: membershipRows.length, title: 'Click to view Professional Memberships' },
    { key: 'teaching-innovations', label: 'Innovations (TLM)', count: teachingInnovationRows.length, title: 'Click to view Teaching Innovations' },
    { key: 'outside-world', label: 'Outreach', count: outsideRows.length, title: 'Click to view Outside World Interaction' },
    { key: 'committee', label: 'Committees', count: (committeeRows.length + clubRows.length), title: 'Click to view Committee & Club Contributions' },
  ].filter(m => m.count > 0);

  if (loading) {
    return <Spinner />;
  }

  return (
    <div style={{ background: '#f8fafc', minHeight: '100vh', width: '100%' }}>
      <Navbar />
      
      {/* FULL WIDTH PORTFOLIO CONTAINER */}
      <div className="portfolio-modal-container">
        
        {/* 1. HERO BANNER */}
        <div className="portfolio-hero-banner" style={{ position: 'relative' }}>
          
          {/* Home / Back Button positioned on top right corner */}
          <div className="portfolio-back-btn-wrapper">
            <button 
              onClick={handleBack}
              className="portfolio-home-icon-btn"
              title="Back to Department"
              aria-label="Back to Department"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                <polyline points="9 22 9 12 15 12 15 22"></polyline>
              </svg>
            </button>
          </div>

          {/* Left Column: Photo & Name */}
          <div className="hero-profile-col">
            <div className="hero-photo-wrapper">
              {image ? (
                <img 
                  src={image} 
                  alt={name} 
                  className="hero-photo" 
                  onError={(e) => {
                    const remoteUrl = getRemoteFallbackImageUrl(e.currentTarget.src);
                    if (remoteUrl && !e.currentTarget.dataset.retriedLive) {
                      e.currentTarget.dataset.retriedLive = "1";
                      e.currentTarget.src = remoteUrl;
                      return;
                    }
                    if (fallbackStaticImage && e.target.src !== fallbackStaticImage) {
                      e.target.src = fallbackStaticImage;
                    } else {
                      e.target.style.display = 'none';
                      const placeholder = e.target.parentElement?.querySelector('.hero-photo-placeholder');
                      if (placeholder) placeholder.style.display = 'flex';
                    }
                  }} 
                />
              ) : null}
              <div 
                className="hero-photo-placeholder"
                style={{ display: image ? 'none' : 'flex' }}
              >
                {name ? name.replace(/^(dr|mr|mrs|ms|prof)\.?\s*/i, '').charAt(0) : 'K'}
              </div>
            </div>
            <h2 className="hero-name">{name}</h2>
            <p className="hero-designation">{designation}</p>
            {department && <p className="hero-dept">{department}</p>}
          </div>

          {/* Middle Column: Academic Overview */}
          <div className="hero-identity-col">
            <h4 className="hero-section-title">ACADEMIC OVERVIEW</h4>
            
            <div className="identity-single-row">
              {qualString && (
                <div className="identity-group">
                  <span className="identity-label">Qualification</span>
                  <p className="identity-val-bold">{qualString}</p>
                </div>
              )}

              {dateOfJoining && (
                <div className="identity-group">
                  <span className="identity-label">Date of Joining KEC</span>
                  <p className="identity-val-bold">{dateOfJoining}</p>
                </div>
              )}

              <div className="identity-group">
                <span className="identity-label">Teaching Experience</span>
                <p className="identity-val-bold">{teachingExp}</p>
              </div>

              <div className="identity-group">
                <span className="identity-label">Industry Experience</span>
                <p className="identity-val-bold">{industryExp}</p>
              </div>
            </div>

            {specialization && (
              <div className="identity-group" style={{ marginTop: '6px' }}>
                <span className="identity-label">Research Specializations</span>
                <div className="specialization-pills">
                  {specialization.split(',').map((spec, i) => (
                    <span key={i} className="spec-pill">🔍 {spec.trim()}</span>
                  ))}
                </div>
              </div>
            )}

            {(email || mobile) && (
              <div className="identity-single-row" style={{ marginTop: '6px' }}>
                {email && (
                  <div className="identity-group">
                    <span className="identity-label">Email ID</span>
                    <p className="identity-val-bold">
                      <a
                        href={`mailto:${email}`}
                        style={{ color: 'inherit', textDecoration: 'none', wordBreak: 'break-word' }}
                      >
                        {email}
                      </a>
                    </p>
                  </div>
                )}
                {mobile && (
                  <div className="identity-group">
                    <span className="identity-label">Phone Number</span>
                    <p className="identity-val-bold">
                      <a
                        href={`tel:${mobile}`}
                        style={{ color: 'inherit', textDecoration: 'none' }}
                      >
                        {mobile}
                      </a>
                    </p>
                  </div>
                )}
              </div>
            )}

            {currentPositions.length > 0 && (
              <div className="identity-group" style={{ marginTop: '8px' }}>
                <span className="identity-label">Current Positions</span>
                <div className="specialization-pills">
                  {currentPositions.map((pos, i) => (
                    <span key={i} className="spec-pill">
                      🏛️ {pos.title}{pos.level ? ` (${pos.level})` : ''}
                    </span>
                  ))}
                </div>
              </div>
            )}

          </div>

          {/* Right Column: Key Metrics & Achievements Grid */}
          {dynamicMetricsList.length > 0 && (
            <div className="hero-contact-col">
              <h4 className="hero-section-title">KEY METRICS & ACHIEVEMENTS</h4>
              
              <div className="metrics-grid">
                {dynamicMetricsList.map((m) => (
                  <div 
                    key={m.key} 
                    className="metric-pill" 
                    onClick={() => scrollToSection(m.key)} 
                    title={m.title} 
                    style={{ cursor: 'pointer' }}
                  >
                    <span className="metric-num">{m.count}</span>
                    <span className="metric-lbl">{m.label}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* PORTFOLIO BODY */}
        <div className="portfolio-body">
          
          {/* 1. ACADEMIC JOURNEY */}
          <div className="portfolio-section" style={{ width: '100%' }}>
            <h3 className="section-title">
              Academic Journey
            </h3>

            <div className="responsive-2col-grid">
              
              {/* Left Column: EDUCATION TIMELINE (STRICTLY FROM LINWAYS API) */}
              <div>
                <span style={{ display: 'block', color: '#0284c7', fontSize: '11px', letterSpacing: '1px', fontWeight: 600, marginBottom: '14px' }}>
                  EDUCATION
                </span>

                <div className="education-timeline-list">
                  {orderedQuals.length > 0 ? (
                    orderedQuals.map((qObj, idx) => {
                      const q = qObj.raw || {};
                      const degree = qObj.degree;
                      const spec = qObj.spec || "";
                      const title = spec && spec.toLowerCase() !== degree.toLowerCase() && spec !== "Doctor of Philosophy"
                        ? `${degree} — ${spec}`
                        : degree;

                      // Extract College / Institute / University name (no schools)
                      const instKeys = [
                        "Name of the Institution",
                        "Name of Institution",
                        "Institution",
                        "College",
                        "University",
                        "Name of College",
                        "Institute",
                        "Name of the College"
                      ];
                      let inst = "";
                      for (const k of instKeys) {
                        if (q[k] && typeof q[k] === 'string' && q[k].trim() && q[k].trim().toUpperCase() !== "MER") {
                          inst = toTitleCase(q[k].trim());
                          break;
                        }
                      }
                      if (!inst && q["Department"] && q["Department"].length > 4) {
                        inst = toTitleCase(q["Department"]);
                      }

                      // Visual styling by qualification level: UG -> PG -> Ph.D.
                      const nodeColor = qObj.level === 'ug' ? '#84cc16' : qObj.level === 'pg' ? '#0284c7' : '#1e1b4b';
                      const icon = qObj.level === 'ug' ? '📜' : qObj.level === 'pg' ? '📘' : '🎓';

                      return (
                        <div key={idx} className="timeline-row">
                          <div className="timeline-node-col">
                            <div className="timeline-node-circle" style={{ background: nodeColor }}>
                              {icon}
                            </div>
                            {idx < orderedQuals.length - 1 && <div className="timeline-connector-line"></div>}
                          </div>
                          <div className="timeline-card-box">
                            <div>
                              <div className="timeline-card-title">{title}</div>
                              {inst && <div className="timeline-card-sub">{inst}</div>}
                            </div>
                            <span className={`timeline-pill ${qObj.pillClass}`}>{qObj.pillText}</span>
                          </div>
                        </div>
                      );
                    })
                  ) : (
                    <div style={{ fontSize: '13px', color: '#64748b', fontStyle: 'italic', padding: '10px 0' }}>
                      Qualifications recorded in Linways ExAT API
                    </div>
                  )}
                </div>
              </div>

              {/* Right Column: PROFESSIONAL EXPERIENCE */}
              <div>
                <span style={{ display: 'block', color: '#0284c7', fontSize: '11px', letterSpacing: '1px', fontWeight: 600, marginBottom: '14px' }}>
                  PROFESSIONAL EXPERIENCE
                </span>

                <div className="exp-timeline-container">
                  <div className="exp-node-icon">🏛️</div>
                  <div className="exp-ditto-card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '8px' }}>
                      <div style={{ flex: 1, minWidth: '180px' }}>
                        <div style={{ fontSize: '16px', fontWeight: 600, color: '#1e293b' }}>{designation}</div>
                        <div style={{ fontSize: '13px', color: '#0284c7', fontWeight: 500, marginTop: '2px', wordBreak: 'break-word' }}>{department}</div>
                        <div style={{ fontSize: '12px', color: '#64748b', marginTop: '2px' }}>Kongu Engineering College, Perundurai, Erode</div>
                      </div>
                      <span className="exp-years-pill">{calculateExperience(dateOfJoining, expRows)}</span>
                    </div>

                    <div style={{ fontSize: '12px', color: '#0284c7', marginTop: '12px', display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 500 }}>
                      📅 {dateOfJoining ? `${dateOfJoining} — Present` : 'Service at KEC — Present'}
                    </div>

                    {expRows.length > 0 && (
                      <div style={{ marginTop: '14px', paddingTop: '12px', borderTop: '1px dashed #cbd5e1' }}>
                        <span style={{ fontSize: '11px', fontWeight: 600, color: '#0284c7', display: 'block', marginBottom: '8px', letterSpacing: '0.5px' }}>
                          PREVIOUS EXPERIENCE ({expRows.length})
                        </span>
                        {expRows.map((ex, idx) => {
                          const {
                            desig: exDesig,
                            inst: exInst,
                            duration: exDur,
                            startDate,
                            endDate,
                            type
                          } = extractExpDetails(ex);

                          return (
                            <div key={idx} style={{
                              fontSize: '12px',
                              color: '#1e293b',
                              marginBottom: '10px'
                            }}>
                              <strong style={{
                                color: '#0f172a',
                                fontWeight: 600
                              }}>
                                {exDesig}
                              </strong>

                              {" — "}

                              <span>{exInst}</span>

                              {type && (
                                <span style={{
                                  marginLeft: '6px',
                                  color: '#0284c7',
                                  fontSize: '11px',
                                  fontWeight: 500
                                }}>
                                  ({type})
                                </span>
                              )}

                              {exDur && (
                                <span style={{
                                  background: '#e0f2fe',
                                  color: '#0369a1',
                                  padding: '1px 7px',
                                  borderRadius: '10px',
                                  fontSize: '11px',
                                  fontWeight: 500,
                                  marginLeft: '6px',
                                  display: 'inline-block'
                                }}>
                                  {exDur}
                                </span>
                              )}

                              {(startDate || endDate) && (
                                <div style={{
                                  marginTop: '3px',
                                  color: '#64748b',
                                  fontSize: '11px'
                                }}>
                                  📅 {startDate}
                                  {startDate && endDate ? " — " : ""}
                                  {endDate}
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* 2. RESEARCH & ACADEMIC OUTPUT (SINGLE UNIFIED CARD CONTAINER) */}
          {(pubRows.length > 0 || confRows.length > 0 || patentRows.length > 0 || projectRows.length > 0 || consultancyRows.length > 0) && (
            <div id="research-output-section" className="portfolio-section" style={{ width: '100%', marginBottom: '24px' }}>
              <h3 className="section-title">Research & Academic Output</h3>

              <div className="unified-research-card">
                
                {/* Sub-Category Tabs Header Bar */}
                <div className="research-category-tabs">
                  {pubRows.length > 0 && (
                    <button 
                      className={`research-tab-btn ${activeResearchTab === 'journals' ? 'active' : ''}`}
                      onClick={() => setActiveResearchTab('journals')}
                    >
                      <span>📚 Journals</span>
                      <span className="tab-count-pill">{pubRows.length}</span>
                    </button>
                  )}

                  {confRows.length > 0 && (
                    <button 
                      className={`research-tab-btn ${activeResearchTab === 'conf' ? 'active' : ''}`}
                      onClick={() => setActiveResearchTab('conf')}
                    >
                      <span>🎤 International Conferences</span>
                      <span className="tab-count-pill">{confRows.length}</span>
                    </button>
                  )}

                  {patentRows.length > 0 && (
                    <button 
                      className={`research-tab-btn ${activeResearchTab === 'patents' ? 'active' : ''}`}
                      onClick={() => setActiveResearchTab('patents')}
                    >
                      <span>📜 Patents</span>
                      <span className="tab-count-pill">{patentRows.length}</span>
                    </button>
                  )}

                  {projectRows.length > 0 && (
                    <button 
                      className={`research-tab-btn ${activeResearchTab === 'projects' ? 'active' : ''}`}
                      onClick={() => setActiveResearchTab('projects')}
                    >
                      <span>🔬 Funded Research Projects</span>
                      <span className="tab-count-pill">{projectRows.length}</span>
                    </button>
                  )}

                  {consultancyRows.length > 0 && (
                    <button 
                      className={`research-tab-btn ${activeResearchTab === 'consultancy' ? 'active' : ''}`}
                      onClick={() => setActiveResearchTab('consultancy')}
                    >
                      <span>💼 Consultancy</span>
                      <span className="tab-count-pill">{consultancyRows.length}</span>
                    </button>
                  )}
                </div>

                {/* Tab Content Body */}
                <div className="research-tab-content">
                  {activeResearchTab === 'journals' && pubRows.length > 0 && (
                    <div className="pub-scroll-container">
                      <div className="pub-list">
                        {pubRows.map((pub, idx) => {
                          const title = pub["Title"] || pub["Title of the Paper"] || pub["Name of Journal/Books/Book chapter/ Proceedings"] || `Publication #${idx + 1}`;
                          const authors = pub["Author(s)"] || pub["Authors"] || name;
                          const journalName = pub["Name of Journal/Books/Book chapter/ Proceedings"] || pub["Journal"] || pub["Journal Name"] || "";
                          const year = pub["Year"] || pub["Year of Publication"] || pub["Publication Year"] || "";
                          
                          const vol = pub["Volume No"] || pub["Volume"] || pub["Vol No"] || pub["Volume Number"] || pub["Vol"];
                          const issue = pub["Issue No"] || pub["Issue"] || pub["Issue Number"] || pub["No"];
                          const pages = pub["Page No"] || pub["Page Nos"] || pub["Pages"] || pub["Page Number"] || pub["Page Range"];
                          const doi = pub["DOI"] || pub["DOI Number"] || pub["Link"] || pub["URL"] || pub["Paper Link"];
                          const issn = pub["ISSN"] || pub["ISBN"] || pub["ISSN / ISBN No"] || pub["ISSN/ISBN"];
                          const impactFactor = pub["Impact Factor"];
                          const publisher = pub["Publisher"] || pub["Publishing House"];

                          return (
                            <div key={idx} className="pub-item">
                              <div className="pub-title" style={{ fontSize: '15px', fontWeight: 600, color: '#0f172a', marginBottom: '4px', wordBreak: 'break-word' }}>
                                {idx + 1}. {cleanTitle(title)}
                              </div>
                              
                              <div className="pub-authors" style={{ fontSize: '13px', color: '#475569', marginBottom: '6px', wordBreak: 'break-word' }}>
                                ✍️ {authors}
                              </div>

                              {journalName && (
                                <div style={{ fontSize: '13px', fontWeight: 500, color: '#0369a1', marginBottom: '6px' }}>
                                  📖 <em>{journalName}</em> {year ? `(${year})` : ''}
                                </div>
                              )}

                              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center', marginTop: '6px', fontSize: '12px' }}>
                                {vol && <span style={{ background: '#e0f2fe', color: '#0369a1', padding: '2px 8px', borderRadius: '6px', fontWeight: 600 }}>Vol. {vol}</span>}
                                {issue && <span style={{ background: '#f0fdf4', color: '#15803d', padding: '2px 8px', borderRadius: '6px', fontWeight: 600 }}>Issue: {issue}</span>}
                                {pages && <span style={{ background: '#fef3c7', color: '#b45309', padding: '2px 8px', borderRadius: '6px', fontWeight: 500 }}>pp. {pages}</span>}
                                {issn && <span style={{ background: '#f1f5f9', color: '#475569', padding: '2px 8px', borderRadius: '6px', fontWeight: 500 }}>ISSN: {issn}</span>}
                                {impactFactor && <span style={{ background: '#fce7f3', color: '#be185d', padding: '2px 8px', borderRadius: '6px', fontWeight: 600 }}>IF: {impactFactor}</span>}
                                {publisher && <span style={{ background: '#f3e8ff', color: '#7e22ce', padding: '2px 8px', borderRadius: '6px', fontWeight: 500 }}>{publisher}</span>}
                                {doi && (
                                  <a href={doi.startsWith('http') ? doi : `https://doi.org/${doi}`} target="_blank" rel="noopener noreferrer" style={{ color: '#0284c7', textDecoration: 'none', fontWeight: 500 }}>
                                    🔗 DOI / Link ↗
                                  </a>
                                )}
                              </div>

                              <div className="pub-tags" style={{ marginTop: '8px' }}>
                                <span className="tag-sci">SCI</span>
                                <span className="tag-scopus">Scopus</span>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {activeResearchTab === 'conf' && confRows.length > 0 && (
                    <div className="pub-scroll-container">
                      <div className="pub-list">
                        {confRows.map((item, idx) => {
                          const cTitle = item["Title of Paper"] || item["Title"] || `Conference Paper #${idx + 1}`;
                          const cName = item["Title of Conference"] || item["Conference Name"] || item["Organized by"] || "International Conference";
                          const cYear = item["Year"] || item["Year of Publication"] || item["Date"] || "";
                          const cVol = item["Volume No"] || item["Volume"] || item["Vol No"];
                          const cIssue = item["Issue No"] || item["Issue"];
                          const cPages = item["Page No"] || item["Page Nos"] || item["Pages"];
                          const cDoi = item["DOI"] || item["Link"] || item["URL"];
                          const cIssn = item["ISSN"] || item["ISBN"];

                          return (
                            <div key={idx} className="pub-item">
                              <div className="pub-title" style={{ fontSize: '15px', fontWeight: 600, color: '#0f172a', marginBottom: '4px' }}>
                                {idx + 1}. {cleanTitle(cTitle)}
                              </div>
                              <div className="pub-authors" style={{ fontSize: '13px', color: '#0369a1', marginBottom: '6px' }}>
                                🎤 <em>{cName}</em> {cYear ? `(${cYear})` : ''}
                              </div>

                              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center', marginTop: '6px', fontSize: '12px' }}>
                                {cVol && <span style={{ background: '#e0f2fe', color: '#0369a1', padding: '2px 8px', borderRadius: '6px', fontWeight: 600 }}>Vol. {cVol}</span>}
                                {cIssue && <span style={{ background: '#f0fdf4', color: '#15803d', padding: '2px 8px', borderRadius: '6px', fontWeight: 600 }}>Issue: {cIssue}</span>}
                                {cPages && <span style={{ background: '#fef3c7', color: '#b45309', padding: '2px 8px', borderRadius: '6px', fontWeight: 500 }}>pp. {cPages}</span>}
                                {cIssn && <span style={{ background: '#f1f5f9', color: '#475569', padding: '2px 8px', borderRadius: '6px', fontWeight: 500 }}>ISSN: {cIssn}</span>}
                                {cDoi && (
                                  <a href={cDoi.startsWith('http') ? cDoi : `https://doi.org/${cDoi}`} target="_blank" rel="noopener noreferrer" style={{ color: '#0284c7', textDecoration: 'none', fontWeight: 500 }}>
                                    🔗 DOI / Link ↗
                                  </a>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {activeResearchTab === 'patents' && patentRows.length > 0 && (
                    <div className="pub-scroll-container">
                      <div className="pub-list">
                        {patentRows.map((p, idx) => (
                          <div key={idx} className="pub-item">
                            <div className="pub-title" style={{ fontSize: '15px', fontWeight: 600, color: '#0f172a' }}>
                              📜 {idx + 1}. {cleanTitle(p["Title of the Patent"] || p["Title"])}
                            </div>
                            <div className="pub-authors" style={{ fontSize: '13px', color: '#64748b', marginTop: '4px' }}>
                              Type: {p["Type of Patent"] || "Indian Patent"} · {p["Application Number"] ? `App No: ${p["Application Number"]}` : ''}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {activeResearchTab === 'projects' && projectRows.length > 0 && (
                    <div className="pub-scroll-container">
                      <div className="pub-list">
                        {projectRows.map((proj, idx) => (
                          <div key={idx} className="pub-item">
                            <div className="pub-title" style={{ fontSize: '15px', fontWeight: 600, color: '#0f172a' }}>
                              🔬 {cleanTitle(proj["Title of Project"] || proj["Title"])}
                            </div>
                            <div className="pub-authors" style={{ fontSize: '13px', color: '#64748b', marginTop: '4px' }}>
                              Funding Agency: <strong style={{ color: '#0284c7' }}>{proj["Funding Agency"] || "UGC / DST / Govt"}</strong>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {activeResearchTab === 'consultancy' && consultancyRows.length > 0 && (
                    <div className="pub-scroll-container">
                      <div className="pub-list">
                        {consultancyRows.map((cons, idx) => {
                          const client = cons["Name of the Industry/Organization"] || cons["Client"] || cons["Industry"] || "Industry Client";
                          const workType = cons["Type of Consultancy"] || cons["Nature of Consultancy"] || cons["Title of Consultancy"] || "Consultancy Project";
                          const rawAmt = cons["Revenue Generated (amount in Rupees without GST)"] || cons["Revenue Generated"] || cons["Amount"] || "";
                          const formattedAmt = rawAmt && !isNaN(Number(rawAmt)) ? `₹${Number(rawAmt).toLocaleString('en-IN')}` : (rawAmt ? `₹${rawAmt}` : "");
                          const fromDate = cons["Date of Consultancy (From)"] || cons["Start Date"] || cons["From Date"] || "";
                          const toDate = cons["Date of Consultancy (To)"] || cons["End Date"] || cons["To Date"] || "";
                          const datePeriod = fromDate ? `${fromDate}${toDate ? ` — ${toDate}` : ''}` : (cons["Date"] || cons["Period"] || "");

                          return (
                            <div key={idx} className="pub-item">
                              <div className="pub-title" style={{ fontSize: '15px', fontWeight: 600, color: '#0f172a' }}>
                                💼 {idx + 1}. {cleanTitle(workType)} {client ? `— ${client}` : ''}
                              </div>
                              <div className="pub-authors" style={{ fontSize: '13px', color: '#64748b', marginTop: '4px', display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center' }}>
                                <span>Client: <strong style={{ color: '#0284c7' }}>{client}</strong></span>
                                {formattedAmt && <span>Revenue: <strong style={{ color: '#16a34a' }}>{formattedAmt}</strong></span>}
                                {datePeriod && <span>📅 {datePeriod}</span>}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>

              </div>
            </div>
          )}

          {/* 4. AWARDS & ACHIEVEMENTS */}
          {awardRows.length > 0 && (
            <div id="awards-section" className="portfolio-section" style={{ width: '100%', marginBottom: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px', width: '100%' }}>
                <h3 className="section-title" style={{ margin: 0 }}>Awards & Achievements</h3>
                <span className="section-badge-count">{awardRows.length} {awardRows.length === 1 ? 'Award' : 'Awards'}</span>
              </div>
              <div className="awards-grid-3col">
                {awardRows.map((award, idx) => {
                  const icons = ['⭐', '🏆', '🧪', '📄', '🎓'];
                  const awardName = toTitleCase(award["Name of Award/Achievement"] || award["Award Name"] || award["Title"] || "Academic Award");
                  const agency = toTitleCase(award["Awarded by"] || award["Agency"] || "Kongu Engineering College");
                  const dateStr = award["Date"] || award["Year"] || "Awarded";

                  return (
                    <div key={idx} className="award-item-ditto">
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: 1, minWidth: 0 }}>
                        <div className="award-icon-circle">{icons[idx % icons.length]}</div>
                        <div style={{ minWidth: 0, flex: 1 }}>
                          <div className="award-name" style={{ fontSize: '13.5px', fontWeight: 600, color: '#0f172a', lineHeight: 1.35, wordBreak: 'break-word' }}>{awardName}</div>
                          <div className="award-agency" style={{ fontSize: '12px', color: '#64748b', marginTop: '2px', wordBreak: 'break-word' }}>{agency}</div>
                        </div>
                      </div>
                      <span className="award-year-pill">{dateStr}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* 6. TEACHING INNOVATIONS & PEDAGOGIES (ZERO HTML TABLES) */}
          {teachingInnovationRows.length > 0 && (
            <div id="teaching-innovations-section" className="portfolio-section" style={{ width: '100%', marginBottom: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px', width: '100%' }}>
                <h3 className="section-title" style={{ margin: 0 }}>Teaching Innovations & Pedagogies</h3>
                <span className="section-badge-count">{teachingInnovationRows.length} {teachingInnovationRows.length === 1 ? 'Innovation' : 'Innovations'}</span>
              </div>
              <div className="innovations-grid-3col-scroll">
                {teachingInnovationRows.map((item, idx) => {
                  const courseCode = item["Course code"] || item["Course Code"] || "";
                  const courseName = item["Course Name"] || item["Course"] || "";
                  const innovation = item["Name of the Innovation (TLM)"] || item["Innovation"] || item["Methodology"] || item["Title"] || "Pedagogical Innovation";
                  const platform = item["Name of Platform"] || item["Platform"] || item["LMS"] || "";
                  const dateStr = item["Date"] || item["Year"] || "";
                  const link = item["Website Link (Faculty Profile)"] || item["Website Link"] || item["Link"] || item["URL"] || "";

                  return (
                    <div key={idx} className="modern-innovation-card">
                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', marginBottom: '8px', flexWrap: 'wrap' }}>
                          <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                            {courseCode && <span className="modern-role-badge" style={{ background: '#ecfdf5', color: '#047857', borderColor: '#a7f3d0' }}>📘 {courseCode}</span>}
                            {platform && <span className="modern-platform-badge">💻 {platform}</span>}
                          </div>
                          {dateStr && <span className="modern-card-date-pill" style={{ padding: '2px 8px', fontSize: '11px' }}>📅 {dateStr}</span>}
                        </div>

                        {courseName && (
                          <div style={{ fontSize: '14.5px', fontWeight: 600, color: '#0f172a', marginBottom: '6px' }}>
                            {courseName}
                          </div>
                        )}

                        <div style={{ fontSize: '13px', color: '#334155', lineHeight: '1.4' }}>
                          💡 <strong>Methodology / TLM:</strong> {innovation}
                        </div>
                      </div>

                      {link && (
                        <div style={{ marginTop: '8px', paddingTop: '8px', borderTop: '1px dashed #e2e8f0' }}>
                          <a 
                            href={link.startsWith('http') ? link : `https://${link}`} 
                            target="_blank" 
                            rel="noreferrer" 
                            style={{ color: '#0284c7', fontSize: '12px', fontWeight: 600, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                          >
                            🔗 View Teaching Material / Resource ↗
                          </a>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* 7. OUTSIDE WORLD INTERACTION */}
          {outsideRows.length > 0 && (
            <div id="outside-world-section" className="portfolio-section" style={{ width: '100%', marginBottom: '24px' }}>
              <h3 className="section-title">Outside World Interaction</h3>
              <div className="outside-cards-grid-2col">
                {outsideRows.map((item, idx) => {
                  const icons = ['👥', '🏛️', '🎤', '📜', '💼', '🔨', '⭐', '🧪'];
                  const iconBgColors = ['#eff6ff', '#f3e8ff', '#f0fdf4', '#fff7ed', '#fef3c7', '#fce7f3'];
                  const iconColors = ['#2563eb', '#7c3aed', '#16a34a', '#ea580c', '#d97706', '#db2777'];
                  
                  const title = extractEventTitle(item) || item["Title of the Program"] || item["Title"] || "Academic Contribution";
                  const role = item["Role"] || item["Capacity"] || item["Designation"] || "Expert / Member";
                  const dateStr = item["Start Date"] || item["Period"] || item["Date"] || item["Year"] || "Recorded";

                  return (
                    <div key={idx} className="outside-card-item">
                      <div className="outside-card-left">
                        <div 
                          className="outside-card-icon" 
                          style={{ background: iconBgColors[idx % iconBgColors.length], color: iconColors[idx % iconColors.length] }}
                        >
                          {icons[idx % icons.length]}
                        </div>
                        <div className="outside-card-content">
                          <div className="outside-card-title">{title}</div>
                          <div className="outside-card-role">
                            Role: <span className="outside-role-badge">{role}</span>
                          </div>
                        </div>
                      </div>
                      {dateStr && (
                        <div className="outside-card-date-pill">
                          📅 {dateStr}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* 8. INSTITUTE COMMITTEE & CELL CONTRIBUTIONS */}
          {(committeeRows.length > 0 || clubRows.length > 0) && (
            <div id="committee-section" className="portfolio-section" style={{ width: '100%', marginBottom: '24px' }}>
              <h3 className="section-title">Institute Committee & Cell Contributions</h3>
              <div className="committee-grid-2col">
                {committeeRows.map((comm, idx) => {
                  const commName = comm["Name of Committee (Institute level Committee)"] || comm["Name of Committee"] || comm["Committee Name"] || "Institute Committee";
                  const role = comm["Role"] || comm["Position"] || "Member";
                  const startDate = comm["Start Date"] || comm["From Date"] || "";
                  const endDate = comm["End Date"] || comm["To Date"] || "";
                  const period = startDate ? `${startDate}${endDate ? ` — ${endDate}` : ' — Present'}` : "";

                  return (
                    <div key={`comm-${idx}`} className="modern-committee-card">
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: 1 }}>
                        <div style={{ fontSize: '20px', width: '36px', height: '36px', borderRadius: '8px', background: '#fef3c7', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          🏛️
                        </div>
                        <div>
                          <div style={{ fontSize: '13.5px', fontWeight: 600, color: '#0f172a' }}>{commName}</div>
                          <div style={{ marginTop: '3px' }}>
                            <span className="modern-role-badge" style={{ background: '#fffbeb', color: '#b45309', borderColor: '#fde68a' }}>
                              Role: {role}
                            </span>
                          </div>
                        </div>
                      </div>
                      {period && (
                        <span className="modern-card-date-pill">📅 {period}</span>
                      )}
                    </div>
                  );
                })}

                {clubRows.map((club, idx) => {
                  const cName = club["Name of Club/Cell"] || club["Name of the Club"] || club["Club/Cell Name"] || "Student Club / Cell";
                  const role = club["Role"] || club["Position"] || "Faculty Coordinator";
                  const period = club["Period"] || club["Date"] || club["Year"] || "";

                  return (
                    <div key={`club-${idx}`} className="modern-committee-card" style={{ borderLeftColor: '#3b82f6' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: 1 }}>
                        <div style={{ fontSize: '20px', width: '36px', height: '36px', borderRadius: '8px', background: '#eff6ff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          👥
                        </div>
                        <div>
                          <div style={{ fontSize: '13.5px', fontWeight: 600, color: '#0f172a' }}>{cName}</div>
                          <div style={{ marginTop: '3px' }}>
                            <span className="modern-role-badge">
                              Role: {role}
                            </span>
                          </div>
                        </div>
                      </div>
                      {period && (
                        <span className="modern-card-date-pill">📅 {period}</span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* 10. PH.D. SCHOLARS GUIDED (FULL WIDTH) */}
          {phdRows.length > 0 && (
            <div id="phd-section" className="portfolio-section" style={{ width: '100%', marginBottom: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                <h3 className="section-title" style={{ margin: 0 }}>Ph.D. Scholars Guided</h3>
                <span className="section-badge-count">{phdRows.length} Scholars</span>
              </div>
              <div className="phd-guided-card-banner fullwidth">
                <div className="phd-card-left">
                  <div className="phd-icon-circle">🎓</div>
                  <div>
                    <div className="phd-big-number">{phdRows.length}</div>
                    <div className="phd-title-text">Ph.D. Research Scholars Guided</div>
                    <div className="phd-sub-text">Anna University Recognized Research Supervisor</div>
                  </div>
                </div>
                <div className="phd-illustration">🎓</div>
              </div>
            </div>
          )}

          {/* 11. SUBJECTS HANDLED / COURSES TAUGHT - FULL WIDTH */}
          {allSubjectsHandled.length > 0 && (
            <div className="portfolio-section" style={{ width: '100%', marginBottom: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                <h3 className="section-title" style={{ margin: 0 }}>Subjects Handled / Courses Taught</h3>
                <span className="section-badge-count">{allSubjectsHandled.length} Courses</span>
              </div>
              <div className="subjects-fullwidth-container">
                <div className="subjects-fullwidth-header">
                  <span className="subjects-banner-subtitle">Core Engineering, Electives & Laboratory Courses</span>
                </div>
                <div className="subjects-fullwidth-chips">
                  {allSubjectsHandled.map((sub, i) => (
                    <span key={i} className="subject-fullwidth-chip">
                      <span className="subject-chip-icon">📗</span>
                      <span className="subject-chip-text">{sub}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* 12. PROFESSIONAL MEMBERSHIPS - FULL WIDTH REDESIGNED CARDS */}
          {membershipRows.length > 0 && (
            <div id="memberships-section" className="portfolio-section" style={{ width: '100%', marginBottom: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                <h3 className="section-title" style={{ margin: 0 }}>Professional Memberships</h3>
                <span className="section-badge-count">{membershipRows.length} {membershipRows.length === 1 ? 'Society' : 'Societies'}</span>
              </div>
              <div className="membership-cards-grid">
                {membershipRows.map((m, idx) => {
                  const details = extractMembershipDetails(m, idx);
                  if (!details) return null;
                  return (
                    <div key={idx} className="membership-card-item">
                      <div className="membership-card-header">
                        <div className="membership-icon-wrapper">
                          🌐
                        </div>
                        <div className="membership-title-block">
                          <h4 className="membership-org-name">{details.orgName}</h4>
                          <div className="membership-tags-row">
                            {details.position && (
                              <span className="membership-position-badge">
                                🏅 {details.position}
                              </span>
                            )}
                            {details.level && (
                              <span className="membership-level-badge">
                                🌍 {details.level}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                      {(details.validity || details.memId) && (
                        <div className="membership-card-footer">
                          {details.validity && (
                            <span className="membership-meta-item">
                              📅 {details.validity}
                            </span>
                          )}
                          {details.memId && (
                            <span className="membership-meta-item">
                              🆔 ID: {details.memId}
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* 5. EVENTS ORGANIZED & FACULTY DEVELOPMENT PROGRAMS (BOTTOM SECTION) */}
          {allEventItems.length > 0 && (
            <div id="events-fdp-section" className="portfolio-section" style={{ width: '100%', marginBottom: '24px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '16px', width: '100%' }}>
                <h3 className="section-title" style={{ marginBottom: 0 }}>
                  Events Organized & Faculty Development Programs
                </h3>

                <div className="research-category-tabs" style={{ background: '#f1f5f9', padding: '3px', borderRadius: '10px' }}>
                  <button
                    className={`research-tab-btn ${activeEventsTab === 'all' ? 'active' : ''}`}
                    onClick={() => setActiveEventsTab('all')}
                    style={{ padding: '6px 14px', fontSize: '12.5px' }}
                  >
                    <span>All</span>
                    <span className="tab-count-pill">{allEventItems.length}</span>
                  </button>

                  {eventRows.length > 0 && (
                    <button
                      className={`research-tab-btn ${activeEventsTab === 'events' ? 'active' : ''}`}
                      onClick={() => setActiveEventsTab('events')}
                      style={{ padding: '6px 14px', fontSize: '12.5px' }}
                    >
                      <span>📅 Events ({eventRows.length})</span>
                    </button>
                  )}

                  {fdpRows.length > 0 && (
                    <button
                      className={`research-tab-btn ${activeEventsTab === 'fdp' ? 'active' : ''}`}
                      onClick={() => setActiveEventsTab('fdp')}
                      style={{ padding: '6px 14px', fontSize: '12.5px' }}
                    >
                      <span>🎓 FDP ({fdpRows.length})</span>
                    </button>
                  )}
                </div>
              </div>

              <div className="event-portfolio-scroll-list" style={{ width: '100%', boxSizing: 'border-box' }}>
                {displayedEvents.map((item, idx) => {
                  const isFdp = item._category === 'fdp';
                  const title = extractEventTitle(item) || item["Name of Event"] || item["Title of Event"] || (isFdp ? "Faculty Development Program" : "Academic Event");
                  const role = item["Role played"] || item["Role"] || "";
                  const eventType = item["Type of Event"] || item["Select Programme"] || item["Type"] || "";
                  const sponsor = item["Collaboration/Sponsored by"] || item["Sponsored by"] || "";
                  const org = item["Organized by"] || sponsor || "";
                  const place = item["Place"] || item["Venue"] || "";
                  const fromDate = item["Start Date"] || item["Period"] || item["Date"] || item["Year"] || "";
                  const toDate = item["End Date"] || item["To Date"] || "";
                  const dateStr = fromDate ? `${fromDate}${toDate && toDate !== fromDate ? ` — ${toDate}` : ''}` : (toDate || "");

                  return (
                    <div key={idx} className={`event-portfolio-card ${isFdp ? 'is-fdp' : ''}`} style={{ width: '100%', boxSizing: 'border-box' }}>
                      <div className="event-card-left-group">
                        <div className="event-card-icon-badge">
                          {isFdp ? '🎓' : '📅'}
                        </div>
                        <div className="event-card-details">
                          <div className="event-card-title-text">{title}</div>
                          <div className="event-card-tags-row">
                            {role && <span className="event-badge-role">Role: {role}</span>}
                            {eventType && <span className="event-badge-tag">{eventType}</span>}
                            {org && <span className="event-badge-tag">🏛️ {org}</span>}
                            {place && <span className="event-badge-tag">📍 {place}</span>}
                          </div>
                        </div>
                      </div>
                      {dateStr && (
                        <div className="event-card-date-badge">
                          📅 {dateStr}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* 10. FACULTY NETWORK & CITATIONS */}
          {hasSpecificNetworkLinks && (
            <div className="portfolio-section" style={{ width: '100%', marginBottom: '24px' }}>
              <h3 className="section-title">Faculty Network & Citations</h3>
              <div className="network-cards-grid">

                {matchedFaculty?.googleScholar && (
                  <a href={matchedFaculty.googleScholar} target="_blank" rel="noreferrer" className="network-card-ditto">
                    <div className="net-icon net-gs">GS</div>
                    <div>
                      <div className="net-title">Google Scholar ↗</div>
                      <div className="net-sub">Academic citations & metrics</div>
                    </div>
                  </a>
                )}

                {matchedFaculty?.orcid && (
                  <a href={matchedFaculty.orcid} target="_blank" rel="noreferrer" className="network-card-ditto">
                    <div className="net-icon net-orcid">ID</div>
                    <div>
                      <div className="net-title">ORCID ↗</div>
                      <div className="net-sub">Researcher unique identifier</div>
                    </div>
                  </a>
                )}

                {matchedFaculty?.scopus && (
                  <a href={matchedFaculty.scopus} target="_blank" rel="noreferrer" className="network-card-ditto">
                    <div className="net-icon net-scopus">SC</div>
                    <div>
                      <div className="net-title">Scopus ↗</div>
                      <div className="net-sub">Indexed publications & h-index</div>
                    </div>
                  </a>
                )}

                {matchedFaculty?.researchGate && (
                  <a href={matchedFaculty.researchGate} target="_blank" rel="noreferrer" className="network-card-ditto">
                    <div className="net-icon net-rg">RG</div>
                    <div>
                      <div className="net-title">ResearchGate ↗</div>
                      <div className="net-sub">Research network & publications</div>
                    </div>
                  </a>
                )}
              </div>
            </div>
          )}

        </div>

        {/* 8. BOTTOM DARK BLUE CONTACT FOOTER BANNER (FLUSH AT BOTTOM) */}
        <div className="portfolio-contact-footer-banner">
          <div className="footer-contact-left">
            <div style={{ fontSize: '10px', color: '#38bdf8', letterSpacing: '1.2px', fontWeight: 600, marginBottom: '2px' }}>CONTACT</div>
            <div style={{ fontSize: '16px', fontWeight: 600, color: '#ffffff' }}>{name} — {designation}</div>
            <div style={{ fontSize: '12px', color: '#93c5fd' }}>Kongu Engineering College (Autonomous) · NAAC A++</div>
          </div>

          <div className="footer-contact-right">
            <span>🏬 {department}</span>
            {email && <span>✉️ {email}</span>}
            {mobile && <span>📞 {mobile}</span>}
            <span>☎️ 04294-226570 (Ext: 226454)</span>
            <span>📅 Mon–Sat, 9 AM–5 PM</span>
          </div>
          
          <div className="footer-kec-watermark">KEC</div>
        </div>

      </div>
    </div>
  );
};

export default FacultyPortfolioPage;
