import { formatFacultyName } from "../../utils/facultyHelper";
import React, { useState, useEffect } from 'react';
import { fetchLinwaysStaffReport } from '../../utils/linwaysApi';
import { getFormattedImageUrl } from '../../utils/imageHelper';
import './FacultyPortfolioModal.css';

const FULL_DEPT_NAMES = {
  "CER": "Department of Civil Engineering",
  "CSR": "Department of Computer Science and Engineering",
  "MER": "Department of Mechanical Engineering",
  "ECR": "Department of Electronics and Communication Engineering",
  "EER": "Department of Electrical and Electronics Engineering",
  "EIR": "Department of Electronics and Instrumentation Engineering",
  "ITR": "Department of Information Technology",
  "AI": "Department of Artificial Intelligence and Data Science",
  "CDR": "Department of Computer Science and Design",
  "CHR": "Department of Chemical Engineering",
  "FTR": "Department of Food Technology",
  "MTR": "Department of Mechatronics Engineering",
  "AUR": "Department of Automobile Engineering",
  "MBR": "Department of Management Studies (MBA)",
  "MCA": "Department of Computer Applications (MCA)",
  "BARCH": "Department of Architecture",
  "EGR": "Department of English",
  "MAR": "Department of Mathematics",
  "PHR": "Department of Physics",
  "CYR": "Department of Chemistry",
  "CTUG": "Department of Computer Technology (UG)",
  "CTPG": "Department of Computer Technology (PG)"
};

const getFullDepartmentName = (deptCode) => {
  if (!deptCode) return "Kongu Engineering College";
  const cleanCode = deptCode.trim().toUpperCase();
  return FULL_DEPT_NAMES[cleanCode] || (cleanCode.length <= 5 ? `Department of ${cleanCode}` : cleanCode);
};

const toTitleCase = (str) => {
  if (!str || typeof str !== 'string') return "";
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

const formatMetricCount = (count) => {
  const num = Number(count);
  if (!num || isNaN(num) || num <= 0) return "-";
  return num;
};

const parseExperienceMonths = (durationStr, startDateStr, endDateStr) => {
  let dur = String(durationStr || '').trim().toLowerCase();
  let totalMonths = 0;

  if (dur) {
    dur = dur.replace(/([a-zA-Z])(\d)/g, '$1 $2').replace(/(\d)([a-zA-Z])/g, '$1 $2');
    const yearMatch = dur.match(/(\d+(?:\.\d+)?)\s*(?:years?|yrs?|y)\b/i);
    const monthMatch = dur.match(/(\d+)\s*(?:months?|mos?|m)\b/i);

    const y = yearMatch ? parseFloat(yearMatch[1]) : 0;
    const m = monthMatch ? parseInt(monthMatch[1], 10) : 0;

    if (!yearMatch && !monthMatch) {
      const numVal = parseFloat(dur);
      if (!isNaN(numVal)) {
        totalMonths = Math.round(numVal * 12);
      }
    } else {
      totalMonths = Math.round(y * 12 + m);
    }
  }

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

const isValidLinwaysRow = (row) => {
  if (!row || typeof row !== 'object') return false;
  const values = Object.entries(row)
    .filter(([k]) => !['id', 'created_at', 'updated_at', '_id'].includes(k.toLowerCase()))
    .map(([, v]) => String(v || '').trim())
    .filter(v => v.length > 0 && v !== '-' && v.toLowerCase() !== 'null' && v.toLowerCase() !== 'undefined');
  return values.length > 0;
};

const filterAndPreserveRows = (rows) => {
  if (!rows || !Array.isArray(rows) || !rows.length) return [];
  const seen = new Set();
  const result = [];
  rows.forEach(r => {
    if (!isValidLinwaysRow(r)) return;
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

const FacultyPortfolioModal = ({ faculty, onClose }) => {
  const [reportData, setReportData] = useState(null);
  const [, setLoading] = useState(true);

  useEffect(() => {
    if (!faculty) return;

    const fetchReport = async () => {
      setLoading(true);
      const staffId = faculty.linways_staff_id || faculty.id;
      try {
        const data = await fetchLinwaysStaffReport(staffId);
        if (data) {
          setReportData(data);
        }
      } catch (err) {
        console.log("Linways report fetch fallback:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchReport();
  }, [faculty]);

  if (!faculty) return null;

  // Section extractor that handles nested Linways blocks via flatMap
  const reportSections = reportData?.data || [];
  
  const getSectionData = (secName) => {
    const keywords = Array.isArray(secName) ? secName : [secName];
    const matchingSecs = reportSections.filter(s => {
      const sName = (s.name || "").toUpperCase();
      return keywords.some(k => sName.includes(k.toUpperCase()));
    });
    
    return matchingSecs.flatMap(sec =>
      (sec.data || []).flatMap(block =>
        Array.isArray(block?.data) ? block.data : (typeof block === 'object' && !block.headers ? [block] : [])
      )
    );
  };

  const personalRows = getSectionData("PERSONAL DETAILS");
  const personal = personalRows[0] || {};

  const name = formatFacultyName(personal["Name"] || reportData?.staff_info?.name || faculty.name);
  const rawDesig = personal["Designation"] || reportData?.staff_info?.designation || faculty.designation || "Assistant Professor";
  const designation = formatDesignation(rawDesig);
  const rawDepartment = personal["Department"] || reportData?.staff_info?.department || faculty.department || "";
  const department = getFullDepartmentName(rawDepartment);
  const email = personal["E-mail"] || personal["Email"] || reportData?.staff_info?.email || faculty.email || "";
  const mobile = personal["Mobile"] || personal["Mobile Number"] || reportData?.staff_info?.phone || faculty.mobile || "";
  const dateOfJoining = personal["Date of joining in KEC"] || personal["Date of Joining In KEC"] || reportData?.staff_info?.date_of_joining || faculty.doj || "";
  const specializationStr = personal["Area of Specialisation"] || personal["Specialization"] || faculty.specialization || "";
  const profileLink = reportData?.staff_info?.profile_link || faculty.profile_link || faculty.profileLink || null;

  const fallbackStaticImage = faculty.image ? getFormattedImageUrl(faculty.image) : null;
  const rawImage = faculty.image_url || faculty.image || reportData?.staff_info?.image_url || null;
  const image = getFormattedImageUrl(rawImage, fallbackStaticImage);

  // Dynamic previous experience
  const expRows = getSectionData(["PREVIOUS EXPERIENCE", "EXPERIENCE"]);

  // Calculate industry experience dynamically
  let calculatedIndExp =
    personal["Industry Experience"] ||
    personal["Industrial Experience"] ||
    personal["Industry Exp"] ||
    faculty.industryExperience ||
    faculty.industry_experience ||
    null;

  if (!calculatedIndExp && expRows.length > 0) {
    let indMonths = 0;
    expRows.forEach((ex) => {
      const orgType = String(ex["Type of Organization"] || ex["Organization Type"] || "").trim().toLowerCase();
      const org = String(ex["Name of Institution/Organization"] || ex["Name of the Institution"] || ex["Institution"] || ex["Company"] || ex["Organization"] || "").trim().toLowerCase();
      const des = String(ex["Position/Designation"] || ex["Designation"] || "").trim().toLowerCase();

      const isExplicitIndustry = orgType.includes("industry") || orgType.includes("industrial") || orgType.includes("corporate") || orgType.includes("company") || orgType.includes("pvt");
      const isExplicitAcademia = orgType.includes("academic") || orgType.includes("academia") || orgType.includes("teaching") || org.includes("college") || org.includes("university") || org.includes("school") || org.includes("polytechnic") || org.includes("institute");
      const isIndustryKeywords = org.includes("ltd") || org.includes("pvt") || org.includes("inc") || org.includes("corp") || org.includes("tech") || org.includes("solutions") || org.includes("consultancy") || org.includes("services") || des.includes("engineer") || des.includes("developer") || des.includes("analyst") || des.includes("consultant");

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

  // Calculate teaching experience dynamically strictly from DOJ + previous academic rows
  let calculatedTeachingExp = personal["Teaching Experience"] || null;
  if (!calculatedTeachingExp) {
    let kecYears = 0;
    if (dateOfJoining) {
      const yearMatch = String(dateOfJoining).match(/\b(19|20)\d{2}\b/);
      if (yearMatch) {
        const startYear = parseInt(yearMatch[0], 10);
        const currentYear = new Date().getFullYear();
        kecYears = Math.max(0, currentYear - startYear);
      }
    }

    let prevAcadMonths = 0;
    if (expRows.length > 0) {
      expRows.forEach((ex) => {
        const orgType = String(ex["Type of Organization"] || ex["Organization Type"] || "").trim().toLowerCase();
        const org = String(ex["Name of Institution/Organization"] || ex["Name of the Institution"] || ex["Institution"] || "").trim().toLowerCase();
        const isExplicitIndustry = orgType.includes("industry") || orgType.includes("industrial") || orgType.includes("corporate");
        const isAcademic = orgType.includes("academic") || orgType.includes("teaching") || org.includes("college") || org.includes("university") || org.includes("school") || org.includes("institute") || !isExplicitIndustry;

        if (isAcademic && !isExplicitIndustry) {
          const m = parseExperienceMonths(ex["Duration"] || ex["Experience"] || ex["No of Years"], ex["Start Date"] || ex["From Date"] || ex["From"], ex["End Date"] || ex["To Date"] || ex["To"]);
          prevAcadMonths += m;
        }
      });
    }

    const totalTeachingYears = kecYears + Math.floor(prevAcadMonths / 12);
    if (totalTeachingYears > 0) {
      calculatedTeachingExp = `${totalTeachingYears}+ Years${dateOfJoining ? ` (Since ${dateOfJoining})` : ''}`;
    } else if (dateOfJoining) {
      calculatedTeachingExp = `Since ${dateOfJoining}`;
    } else {
      calculatedTeachingExp = "-";
    }
  }
  const teachingExp = calculatedTeachingExp;

  // Helper to parse and order qualifications (UG -> PG -> Ph.D.) strictly from Linways records
  const parseAndOrderQualifications = (rows) => {
    if (!Array.isArray(rows)) return [];
    const classified = [];

    rows.forEach(q => {
      if (!q || typeof q !== 'object') return;

      const deg = (q["Academic Degree"] || q["Degree"] || q["Qualification"] || "").trim();
      const spec = (q["Specialization"] || "").trim();
      const cat = (q["Category"] || "").trim();
      const fullText = `${deg} ${spec} ${cat}`.toLowerCase();

      // Filter out schools and non-degree items
      if (
        /\b(sslc|hsc|10th|12th|matric|matriculation|higher\s*secondary|high\s*school|school|cbse|icse|puc|pre-university)\b/i.test(fullText) ||
        /\b(diploma|polytechnic|iti|certificate|cert\b|foundation)\b/i.test(fullText) ||
        /\b(net|slet|set|gate|csir)\b/i.test(deg.toLowerCase()) ||
        /\b(net|slet|set|gate|csir)\b/i.test(cat.toLowerCase())
      ) {
        return;
      }

      let year = 0;
      const fromVal = q["From"] || q["Year"] || q["Year of Passing"] || q["From Date"] || "";
      const yMatch = String(fromVal).match(/\b(19\d{2}|20\d{2})\b/);
      if (yMatch) {
        year = parseInt(yMatch[0], 10);
      }

      // Doctoral / Ph.D.
      if (/\b(ph\.?d|doctor\s*of\s*philosophy|doctorate|d\.?sc)\b/i.test(deg) || /\b(ph\.?d|doctor\s*of\s*philosophy)\b/i.test(fullText)) {
        classified.push({
          level: 'phd',
          order: 3,
          year,
          degree: 'Ph.D.',
          spec: spec || 'Doctor of Philosophy',
          pillText: 'Doctoral',
          pillClass: 'doctoral-tag',
          dotClass: 'doctoral-dot',
          icon: '🎓',
          raw: q
        });
        return;
      }

      // PG (Post Graduate)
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
          pillClass: 'pg-tag',
          dotClass: 'pg-dot',
          icon: '📚',
          raw: q
        });
        return;
      }

      // UG (Under Graduate)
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
          pillClass: 'ug-tag',
          dotClass: 'ug-dot',
          icon: '📜',
          raw: q
        });
        return;
      }
    });

    const uniqueList = [];
    const seen = new Set();
    classified.forEach(c => {
      const key = `${c.level}_${c.degree}`.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        uniqueList.push(c);
      }
    });

    uniqueList.sort((a, b) => {
      if (a.order !== b.order) {
        return a.order - b.order;
      }
      return (a.year || 0) - (b.year || 0);
    });
    return uniqueList;
  };

  const qualRows = getSectionData(["QUALIFICATION", "QUALIFICATIONS"]);
  const orderedQuals = parseAndOrderQualifications(qualRows);
  const qualString = orderedQuals.length > 0 
    ? orderedQuals.map(q => q.degree).join(", ") 
    : (faculty.qualification || "-");

  // Dynamic sections extraction & filtering
  const pubRows = filterAndPreserveRows(getSectionData(["PUBLICATIONS", "JOURNAL", "BOOK", "CHAPTER"]));
  const confRows = filterAndPreserveRows(getSectionData(["CONFERENCE", "CONFERENCES", "PROCEEDING"]));
  const patentRows = filterAndPreserveRows(getSectionData(["PATENT", "PATENTS"]));
  const projectRows = filterAndPreserveRows(getSectionData(["PROJECTS", "PROJECT", "FUNDED"]));
  const consultancyRows = filterAndPreserveRows(getSectionData(["CONSULTANCY", "CONSULTING"]));
  const awardRows = filterAndPreserveRows(getSectionData(["AWARDS", "ACHIEVEMENT", "HONOUR", "HONOR"]));
  const fdpRows = filterAndPreserveRows(getSectionData(["FACULTY DEVELOPMENT PROGRAM", "FDP", "STTP", "TRAINING"]));
  const eventRows = filterAndPreserveRows(getSectionData(["EVENTS ORGANIZED", "EVENT", "WORKSHOP"]));
  const membershipRows = filterAndPreserveRows(getSectionData(["MEMBERSHIP", "MEMBER", "SOCIETY"]));
  const committeeRows = filterAndPreserveRows(getSectionData(["CONTRIBUTION THROUGH COMMITTEE", "INSTITUTE COMMITTEE", "COMMITTEE", "ADMINISTRATIVE"]));

  // Metric counts
  const journalsCount = pubRows.length;
  const confCount = confRows.length;
  const patentsCount = patentRows.length;
  const projectsCount = projectRows.length;
  const consultancyCount = consultancyRows.length;
  const totalPubs = journalsCount + confCount;
  const totalResearchProjects = projectsCount + consultancyCount;
  const totalEvents = eventRows.length + fdpRows.length;

  // Dynamic Specializations
  const specializations = specializationStr
    ? specializationStr.split(/[,;\n•]/).map(s => s.trim()).filter(Boolean)
    : [];

  // Dynamic Subjects Handled
  const allSubjectsHandled = (() => {
    const subjectsSet = new Set();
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

    const subjPersonal = personal["Subjects Handled"] || personal["Subjects"] || personal["Courses Handled"] || personal["Subject Handled"];
    if (subjPersonal && typeof subjPersonal === 'string') {
      subjPersonal.split(/[,;\n•]/).forEach(s => {
        if (s.trim().length > 2) subjectsSet.add(cleanTitle(s.trim()));
      });
    }

    if (faculty.subjectsHandled) {
      if (Array.isArray(faculty.subjectsHandled)) {
        faculty.subjectsHandled.forEach(s => subjectsSet.add(cleanTitle(String(s).trim())));
      } else if (typeof faculty.subjectsHandled === 'string') {
        faculty.subjectsHandled.split(/[,;\n•]/).forEach(s => {
          if (s.trim().length > 2) subjectsSet.add(cleanTitle(s.trim()));
        });
      }
    }

    return Array.from(subjectsSet);
  })();

  return (
    <div className="portfolio-modal-overlay" onClick={onClose}>
      <div className="portfolio-modal-container" onClick={(e) => e.stopPropagation()}>
        
        {/* Close Button */}
        <button className="portfolio-modal-close" onClick={onClose}>&times;</button>

        {/* SECTION 1: HERO BANNER */}
        <div className="portfolio-hero-banner">
          
          {/* Left Column: Photo & Name */}
          <div className="hero-profile-col">
            <div className="hero-photo-wrapper">
              {image ? (
                <img src={image} alt={name} className="hero-photo" />
              ) : (
                <div className="hero-photo-placeholder">
                  {name.charAt(0)}
                </div>
              )}
            </div>
            <h2 className="hero-name">{name}</h2>
            <p className="hero-designation">{designation}</p>
            {department && <p className="hero-dept">{department}</p>}
          </div>

          {/* Middle Column: Academic Identity */}
          <div className="hero-identity-col">
            <h4 className="hero-section-title">ACADEMIC IDENTITY</h4>
            
            <div className="identity-group">
              <span className="identity-label">Qualification</span>
              <p className="identity-val-bold">{qualString}</p>
            </div>

            <div className="identity-group">
              <span className="identity-label">Teaching Experience</span>
              <p className="identity-val-bold">{teachingExp}</p>
            </div>

            <div className="identity-group">
              <span className="identity-label">Industry Experience</span>
              <p className="identity-val-bold">{industryExp}</p>
            </div>

            <div className="identity-group">
              <span className="identity-label">Research Specializations</span>
              <div className="specialization-pills">
                {specializations.length > 0 ? (
                  specializations.map((spec, idx) => (
                    <span key={idx} className="spec-pill">🔍 {spec}</span>
                  ))
                ) : (
                  <span className="spec-pill">-</span>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Contact & Metrics */}
          <div className="hero-contact-col">
            <h4 className="hero-section-title">CONTACT & METRICS</h4>
            
            <div className="contact-list">
              <div className="contact-item">✉️ {email || "-"}</div>
              {mobile && <div className="contact-item">📞 {mobile}</div>}
              <div className="contact-item">📍 Kongu Engineering College, Perundurai, Erode – 638 060</div>
            </div>

            {/* Glass Metrics Grid */}
            <div className="metrics-grid">
              {Number(journalsCount) > 0 && (
                <div className="metric-pill">
                  <span className="metric-num">{journalsCount}</span>
                  <span className="metric-lbl">Publications</span>
                </div>
              )}
              {Number(confCount) > 0 && (
                <div className="metric-pill">
                  <span className="metric-num">{confCount}</span>
                  <span className="metric-lbl">Conferences</span>
                </div>
              )}
              {Number(patentsCount) > 0 && (
                <div className="metric-pill">
                  <span className="metric-num">{patentsCount}</span>
                  <span className="metric-lbl">Patents</span>
                </div>
              )}
              {Number(projectsCount) > 0 && (
                <div className="metric-pill">
                  <span className="metric-num">{projectsCount}</span>
                  <span className="metric-lbl">Funded Projects</span>
                </div>
              )}
            </div>
            
            {profileLink && (
              <a href={profileLink} target="_blank" rel="noopener noreferrer" className="hero-profile-btn">
                🌐 View External Google Profile
              </a>
            )}
          </div>

        </div>

        {/* BODY CONTENT AREA */}
        <div className="portfolio-body">
          
          {/* SECTION 2: ACADEMIC SNAPSHOT */}
          <div className="portfolio-section">
            <span className="section-subtitle">ACADEMIC SNAPSHOT</span>
            <h3 className="section-title">Faculty Portfolio at a Glance</h3>

            <div className="snapshot-cards-grid">
              
              {/* Card 1: Publications */}
              <div className="snapshot-card card-dark-navy">
                <div className="card-navy-left">
                  <span className="navy-big-num">{formatMetricCount(totalPubs)}</span>
                  <span className="navy-lbl">Total Publications</span>
                </div>
                <div className="card-navy-right">
                  <div className="navy-stat-row">
                    <span>Journals</span>
                    <span className="stat-cyan-pill">{formatMetricCount(journalsCount)}</span>
                  </div>
                  <div className="navy-stat-row">
                    <span>Conferences</span>
                    <span className="stat-lime-pill">{formatMetricCount(confCount)}</span>
                  </div>
                  <div className="progress-bar-bg">
                    <div 
                      className="progress-bar-fill" 
                      style={{ width: totalPubs > 0 ? `${Math.min(100, Math.round((journalsCount / totalPubs) * 100))}%` : '0%' }}
                    ></div>
                  </div>
                  <span className="navy-subtext">Verified Linways Records</span>
                </div>
              </div>

              {/* Card 2: Teaching Exp */}
              <div className="snapshot-card">
                <div className="card-icon-badge">💼</div>
                <div className="card-big-num">{teachingExp !== "-" ? teachingExp.split(" ")[0] : "-"}</div>
                <div className="card-lbl">Teaching Experience</div>
                <span className="lime-badge-sm">{dateOfJoining ? `Since ${dateOfJoining}` : 'Academic Service'}</span>
              </div>

              {/* Card 3: Research & Consultancy */}
              <div className="snapshot-card">
                <div className="card-icon-badge lime-icon">🧪</div>
                <div className="card-big-num lime-text">{formatMetricCount(totalResearchProjects)}</div>
                <div className="card-lbl">Research & Consultancy</div>
                <div className="pill-row-sm">
                  <span className="blue-badge-sm">{formatMetricCount(projectsCount)} Funded</span>
                  <span className="lime-badge-sm">{formatMetricCount(consultancyCount)} Consultancy</span>
                </div>
              </div>

              {/* Card 4: Patents & Awards */}
              <div className="snapshot-card">
                <div className="card-icon-badge">🏆</div>
                <div className="card-big-num">{formatMetricCount(patentRows.length + awardRows.length)}</div>
                <div className="card-lbl">Patents & Awards</div>
                <div className="pill-row-sm">
                  <span className="blue-badge-sm">{formatMetricCount(patentRows.length)} Patents</span>
                  <span className="lime-badge-sm">{formatMetricCount(awardRows.length)} Awards</span>
                </div>
              </div>

              {/* Card 5: Professional Memberships */}
              <div className="snapshot-card">
                <div className="card-icon-badge">🌐</div>
                <div className="card-lbl-bold">Professional Memberships</div>
                <div className="membership-badges">
                  {membershipRows.length > 0 ? (
                    membershipRows.slice(0, 6).map((m, idx) => {
                      const bName = m["Name of the Professional Body/Society"] || m["Professional Body"] || m["Society Name"] || m["Membership"] || `Member ${idx + 1}`;
                      return (
                        <span key={idx} className="mem-badge">{cleanTitle(bName)}</span>
                      );
                    })
                  ) : (
                    <span className="text-muted-sm">-</span>
                  )}
                </div>
              </div>

              {/* Card 6: Administrative Roles / Committees */}
              <div className="snapshot-card">
                <div className="card-icon-badge orange-icon">🥞</div>
                <div className="card-lbl-bold">Administrative & Committee Roles</div>
                {committeeRows.length > 0 ? (
                  <ul className="admin-roles-list">
                    {committeeRows.slice(0, 3).map((c, idx) => {
                      const rTitle = c["Name of the Committee"] || c["Committee"] || c["Role/Position"] || c["Designation"] || c["Position"] || `Role #${idx + 1}`;
                      return (
                        <li key={idx}><span className="check-icon">✓</span> {cleanTitle(rTitle)}</li>
                      );
                    })}
                    {committeeRows.length > 3 && (
                      <span className="more-roles-text">+{committeeRows.length - 3} more roles</span>
                    )}
                  </ul>
                ) : (
                  <p className="text-muted-sm">-</p>
                )}
              </div>

            </div>
          </div>

          {/* SECTION 3: COURSES HANDLED */}
          {allSubjectsHandled.length > 0 && (
            <div className="portfolio-section">
              <div className="courses-card-wrapper">
                <div className="courses-header">
                  <div>
                    <span className="section-subtitle">COURSES HANDLED</span>
                    <h4 className="courses-title">UG & PG Teaching Portfolio</h4>
                  </div>
                  <span className="mortarboard-icon">🎓</span>
                </div>
                <div className="courses-tag-cloud">
                  {allSubjectsHandled.map((course, idx) => (
                    <span key={idx} className="course-pill-tag">{course}</span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* SECTION 4: ACADEMIC JOURNEY */}
          <div className="portfolio-section">
            <span className="section-subtitle">CAREER PATH</span>
            <h3 className="section-title">Academic Journey</h3>

            <div className="journey-grid">
              
              {/* Left Column: Education */}
              <div className="journey-col">
                <h4 className="journey-col-title">EDUCATION</h4>
                
                {orderedQuals && orderedQuals.length > 0 ? (
                  orderedQuals.map((q, idx) => {
                    const raw = q.raw || {};
                    const instKeys = [
                      "Name of the Institution",
                      "Name of Institution",
                      "Institution",
                      "College",
                      "University",
                      "Name of College",
                      "Institute",
                      "Name of the College",
                      "College / Institute / University"
                    ];
                    let inst = "";
                    for (const k of instKeys) {
                      if (raw[k] && typeof raw[k] === 'string' && raw[k].trim() && raw[k].trim().toUpperCase() !== "MER") {
                        inst = toTitleCase(raw[k].trim());
                        break;
                      }
                    }
                    if (!inst) inst = "Recognized Institution";

                    const specTitle = q.spec && q.spec.toLowerCase() !== q.degree.toLowerCase() && q.spec !== "Doctor of Philosophy"
                      ? `${q.degree} — ${q.spec}`
                      : q.degree;

                    return (
                      <div key={idx} className="journey-timeline-item">
                        <div className={`dot-icon ${q.dotClass}`}>{q.icon}</div>
                        <div className="journey-card">
                          <div className="journey-card-header">
                            <h5>{specTitle}</h5>
                            <span className={`badge-tag ${q.pillClass}`}>{q.pillText}</span>
                          </div>
                          <p className="journey-inst">{inst}</p>
                          {q.year > 0 && <p className="journey-dates">📅 Year: {q.year}</p>}
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <div className="journey-timeline-item">
                    <div className="dot-icon ug-dot">🎓</div>
                    <div className="journey-card">
                      <div className="journey-card-header">
                        <h5>{qualString || "Faculty Qualification"}</h5>
                        <span className="badge-tag ug-tag">Academic</span>
                      </div>
                      <p className="journey-inst">Anna University / Recognized Institution</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Right Column: Professional Experience */}
              <div className="journey-col">
                <h4 className="journey-col-title">PROFESSIONAL EXPERIENCE</h4>

                {/* Current KEC Role */}
                <div className="journey-timeline-item">
                  <div className="dot-icon exp-dot">💼</div>
                  <div className="journey-card">
                    <div className="journey-card-header">
                      <h5>{designation}</h5>
                      <span className="badge-tag exp-tag">{teachingExp !== "-" ? teachingExp : "Present"}</span>
                    </div>
                    <p className="journey-inst">{department}</p>
                    <p className="journey-sub">Kongu Engineering College, Perundurai, Erode</p>
                    {dateOfJoining && <p className="journey-dates">📅 {dateOfJoining} — Present</p>}

                    <div className="journey-stats-row">
                      <div className="stat-box">
                        <span className="stat-box-num">{formatMetricCount(journalsCount)}</span>
                        <span className="stat-box-lbl">Journals</span>
                      </div>
                      <div className="stat-box">
                        <span className="stat-box-num">{formatMetricCount(confCount)}</span>
                        <span className="stat-box-lbl">Conferences</span>
                      </div>
                      <div className="stat-box">
                        <span className="stat-box-num">{formatMetricCount(consultancyCount)}</span>
                        <span className="stat-box-lbl">Consultancy</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Previous Experience from Linways */}
                {expRows.map((ex, idx) => {
                  const des = ex["Position/Designation"] || ex["Designation"] || "Faculty";
                  const inst = ex["Name of Institution/Organization"] || ex["Name of the Institution"] || ex["Institution"] || "Previous Organization";
                  const duration = ex["Duration"] || ex["Experience"] || ex["No of Years"] || "";
                  const sDate = ex["Start Date"] || ex["From Date"] || ex["From"] || "";
                  const eDate = ex["End Date"] || ex["To Date"] || ex["To"] || "";

                  return (
                    <div key={idx} className="journey-timeline-item">
                      <div className="dot-icon exp-dot">🏛️</div>
                      <div className="journey-card">
                        <div className="journey-card-header">
                          <h5>{cleanTitle(des)}</h5>
                          {duration && <span className="badge-tag exp-tag">{duration}</span>}
                        </div>
                        <p className="journey-inst">{cleanTitle(inst)}</p>
                        {(sDate || eDate) && (
                          <p className="journey-dates">📅 {sDate || 'Start'} — {eDate || 'End'}</p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

            </div>
          </div>

          {/* SECTION 5: RESEARCH SPOTLIGHT */}
          <div className="portfolio-section">
            <span className="section-subtitle">RESEARCH PROFILE</span>
            <h3 className="section-title">Research Spotlight</h3>

            <div className="research-grid">
              
              {/* Left Column: Funded Research Projects */}
              <div className="research-col-left">
                <h4 className="research-col-title">FUNDED RESEARCH PROJECTS ({formatMetricCount(projectsCount)})</h4>

                {projectRows.length > 0 ? (
                  projectRows.map((p, idx) => {
                    const title = p["Title of the Project"] || p["Project Title"] || p["Title"] || p["Name of the Project"] || `Research Project #${idx + 1}`;
                    const agency = p["Funding Agency"] || p["Agency"] || p["Sponsored Agency"] || "Research Grant Agency";
                    const amount = p["Grant Amount"] || p["Amount"] || p["Sanctioned Amount"] || "";
                    const status = p["Status"] || p["Project Status"] || "Completed";
                    const year = p["Year"] || p["Period"] || p["Sanctioned Year"] || "";

                    return (
                      <div key={idx} className="project-card">
                        <div className="project-icon">🔬</div>
                        <div className="project-info">
                          <h5>{cleanTitle(title)}</h5>
                          <p className="project-agency">
                            {cleanTitle(agency)} {year ? `· ${year}` : ''} {amount ? `· ${amount}` : ''}
                          </p>
                        </div>
                        <span className={`status-tag ${String(status).toLowerCase().includes('ongoing') ? 'status-ongoing' : 'status-completed'}`}>
                          {status}
                        </span>
                      </div>
                    );
                  })
                ) : (
                  <div className="consultancy-card">
                    <p className="text-muted-sm" style={{ padding: '16px', margin: 0 }}>No funded research project records available.</p>
                  </div>
                )}
              </div>

              {/* Right Column: Consultancy & Programmes */}
              <div className="research-col-right">
                <h4 className="research-col-title">CONSULTANCY ({formatMetricCount(consultancyCount)})</h4>
                
                <div className="consultancy-card">
                  {consultancyRows.length > 0 ? (
                    <ul className="consultancy-list">
                      {consultancyRows.map((c, idx) => {
                        const workTitle = c["Title of the Work"] || c["Consultancy Work"] || c["Title"] || c["Project Title"] || c["Name of Work"] || `Consultancy Project #${idx + 1}`;
                        const client = c["Name of the Client/Organization"] || c["Client"] || c["Organization"] || c["Industry Partner"] || "Industry Partner";
                        const amount = c["Amount"] || c["Amount Received"] || c["Revenue"] || "";
                        const year = c["Year"] || c["Period"] || "";

                        return (
                          <li key={idx}>
                            <span className="check-lime">✓</span>
                            <div>
                              <strong>{cleanTitle(workTitle)}</strong>
                              <p>{cleanTitle(client)} {year ? `· ${year}` : ''} {amount ? `· ${amount}` : ''}</p>
                            </div>
                          </li>
                        );
                      })}
                    </ul>
                  ) : (
                    <p className="text-muted-sm" style={{ padding: '16px', margin: 0 }}>No consultancy records available.</p>
                  )}
                </div>

                <div className="programmes-card">
                  <span className="prog-subtitle">PROGRAMMES ORGANISED</span>
                  <div className="prog-big-num">{formatMetricCount(totalEvents)}</div>
                  <p className="prog-desc">FDPs, Workshops, Seminars & Technical Conferences Organised</p>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default FacultyPortfolioModal;
