import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import Navbar from '../HomePage/navbar/Navbar';
import { getFacultyByDepartment } from '../../utils/facultyHelper';
import { getFormattedImageUrl } from '../../utils/imageHelper';
import './FacultyPortfolioModal.css';

const API_BASE = process.env.REACT_APP_API_URL || (typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') ? 'http://localhost:8000' : 'https://api.kongu.edu');

const cleanName = (s) => (s || "").toLowerCase().replace(/^(dr|mr|mrs|ms|prof)\.?:?\s*/i, "").replace(/[^a-z0-9]/g, "").trim();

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
  const { staffId, deptSlug, facultyName } = useParams();
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const queryId = searchParams.get('id');
  
  const exactStaffId = queryId || (staffId && /^\d+$/.test(staffId) ? staffId : null);
  const targetIdentifier = exactStaffId || facultyName || staffId;

  const navigate = useNavigate();
  const [reportData, setReportData] = useState(null);
  const [matchedFaculty, setMatchedFaculty] = useState(null);
  const [expandedSection, setExpandedSection] = useState('journals');

  useEffect(() => {
    window.scrollTo(0, 0);
    if (!targetIdentifier) return;

    const fetchDetails = async () => {
      try {
        // 1. Fetch direct staff report using exact ID
        if (exactStaffId || /^\d+$/.test(targetIdentifier)) {
          const idToFetch = exactStaffId || targetIdentifier;
          const res = await fetch(`${API_BASE}/kec/linways/staff/${idToFetch}/report`);
          if (res.ok) {
            const data = await res.json();
            setReportData(data);
            return;
          }
        }

        // 2. Fallback search by name if ID was not provided
        const listRes = await fetch(`${API_BASE}/kec/linways/staffs`);
        if (listRes.ok) {
          const listData = await listRes.json();
          const allStaffs = listData.data || [];
          const normT = cleanName(targetIdentifier);
          const normDept = (deptSlug || "").toLowerCase().replace(/[^a-z0-9]/g, "");

          // Filter candidate staff by department first to prevent matching same-name faculty in other departments
          let candidateStaffs = allStaffs;
          if (normDept) {
            candidateStaffs = allStaffs.filter(s => {
              const sDept = (s.departmentName || s.department || "").toLowerCase().replace(/[^a-z0-9]/g, "");
              return sDept === normDept || sDept.includes(normDept) || normDept.includes(sDept);
            });
            if (candidateStaffs.length === 0) candidateStaffs = allStaffs;
          }

          const found = candidateStaffs.find(s => {
            const normS = cleanName(s.name);
            return normS === normT || normS.includes(normT) || normT.includes(normS);
          });

          if (found && found.id) {
            const reportRes = await fetch(`${API_BASE}/kec/linways/staff/${found.id}/report`);
            if (reportRes.ok) {
              const repData = await reportRes.json();
              setReportData(repData);
            }
          }
        }
      } catch (err) {
        console.log("Linways report fetch error:", err);
      }
    };

    fetchDetails();
  }, [exactStaffId, targetIdentifier, deptSlug]);

  useEffect(() => {
    let targetName = null;
    if (reportData?.staff_info?.name && reportData.staff_info.name !== "Faculty Member") {
      targetName = reportData.staff_info.name;
    } else if (reportData?.staff_name && reportData.staff_name !== "Faculty Member") {
      targetName = reportData.staff_name;
    } else {
      targetName = facultyName || staffId;
    }

    if (!targetName) return;

    const normT = cleanName(targetName);
    const rawDept = (reportData?.staff_info?.department && reportData.staff_info.department !== "Academics") 
      ? reportData.staff_info.department 
      : deptSlug || "";

    // 1. Try matching within current department first
    let candidateList = [];
    if (rawDept) {
      candidateList = getFacultyByDepartment(rawDept);
    }
    if (candidateList.length === 0 && deptSlug) {
      candidateList = getFacultyByDepartment(deptSlug);
    }

    let found = candidateList.find(f => {
      const normF = cleanName(f.name);
      return normF === normT || (normF.length >= 4 && normT.length >= 4 && (normF.includes(normT) || normT.includes(normF)));
    });

    // 2. If not found in current dept, search across all depts prioritizing URL deptSlug
    if (!found) {
      const preferredDept = (deptSlug || "").toUpperCase();
      const allDepts = ["IT", "CSE", "CIVIL", "MECH", "ECE", "EEE", "EIE", "AIDS", "AIML", "AUTO", "CHEMICAL", "CHEMISTRY", "CSD", "CTPG", "CTUG", "ENGLISH", "FOODTECH", "MATHS", "MBA", "MCA", "MTS", "PHYSICS"];
      const sortedDepts = preferredDept ? [preferredDept, ...allDepts.filter(d => d !== preferredDept)] : allDepts;

      for (const d of sortedDepts) {
        const list = getFacultyByDepartment(d);
        found = list.find(f => {
          const normF = cleanName(f.name);
          return normF === normT || (normF.length >= 4 && normT.length >= 4 && (normF.includes(normT) || normT.includes(normF)));
        });
        if (found) break;
      }
    }

    setMatchedFaculty(found || null);
  }, [staffId, facultyName, reportData, deptSlug]);

  // Helper to extract rows from Linways API sections
  const reportSections = reportData?.data || [];
  
  const getSectionData = (secName) => {
    const sec = reportSections.find(s => s.name?.toUpperCase().includes(secName.toUpperCase()));
    if (!sec || !sec.data) return [];
    
    const rows = [];
    sec.data.forEach(item => {
      if (item.data && Array.isArray(item.data)) {
        rows.push(...item.data);
      } else if (typeof item === 'object' && !item.headers) {
        rows.push(item);
      }
    });
    return rows;
  };

  const personalRows = getSectionData("PERSONAL DETAILS");
  const personal = personalRows[0] || {};

  let rawName = personal["Name"];
  if (!rawName || rawName === "Faculty Member") {
    rawName = (reportData?.staff_info?.name && reportData.staff_info.name !== "Faculty Member") ? reportData.staff_info.name : null;
  }
  if (!rawName || rawName === "Faculty Member") {
    rawName = matchedFaculty?.name;
  }
  if (!rawName || rawName === "Faculty Member") {
    const fallbackSource = facultyName || staffId;
    if (fallbackSource && fallbackSource !== "Faculty Member") {
      rawName = fallbackSource.split(/[-_]/).map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
    }
  }
  const formatDrName = (rawStr) => {
    if (!rawStr) return "Faculty Member";
    let str = rawStr.trim();
    str = str.replace(/^DR\.\s*/i, "Dr. ");
    str = str.replace(/^DR\s+/i, "Dr. ");
    if (str.startsWith("DR.")) {
      str = "Dr. " + str.slice(3);
    }
    if (str.startsWith("Dr. ")) {
      const namePart = str.slice(4).trim();
      if (namePart === namePart.toUpperCase()) {
        const formattedRest = namePart.split(/(\s+|\.)/).map(part => {
          if (!part || part === "." || part.trim() === "") return part;
          if (part.length === 1) return part.toUpperCase();
          return part.charAt(0).toUpperCase() + part.slice(1).toLowerCase();
        }).join("");
        return `Dr. ${formattedRest}`;
      }
    }
    return str;
  };

  const name = formatDrName(rawName);

  let rawDesig = personal["Designation"];
  if (!rawDesig || rawDesig === "Faculty Member" || rawDesig === "Academics") {
    rawDesig = (reportData?.staff_info?.designation && reportData.staff_info.designation !== "Faculty Member") ? reportData.staff_info.designation : null;
  }
  if (!rawDesig || rawDesig === "Faculty Member" || rawDesig === "Academics") {
    rawDesig = matchedFaculty?.designation || "Assistant Professor";
  }
  const designation = rawDesig;
  const rawDepartment = personal["Department"] || reportData?.staff_info?.department || "";
  const department = getFullDepartmentName(rawDepartment);
  const email = personal["E-mail"] || personal["Email"] || reportData?.staff_info?.email || "";
  const mobile = personal["Mobile"] || personal["Mobile Number"] || "";
  const dateOfJoining = personal["Date of joining in KEC"] || personal["Date of Joining In KEC"] || "";
  const specialization = personal["Area of Specialisation"] || "";

  // Experience Calculations
  const calculateYearsExp = (dojStr) => {
    if (!dojStr) return null;
    const yearMatch = dojStr.match(/\d{4}/);
    if (yearMatch) {
      const startYear = parseInt(yearMatch[0], 10);
      const currentYear = new Date().getFullYear();
      const diff = currentYear - startYear;
      if (diff > 0) return `${diff}+ Years`;
      if (diff === 0) return `< 1 Year`;
    }
    return null;
  };

  const teachingExp = personal["Teaching Experience"] || calculateYearsExp(dateOfJoining) || "10+ Years";
  const industryExp = personal["Industry Experience"] || personal["Industrial Experience"] || "Nil";

  // Dynamic Qualifications from Linways API
  const qualRows = getSectionData("QUALIFICATIONS");
  const qualificationsList = qualRows.map(q => q["Academic Degree"] || q["Degree"] || q["Qualification"]).filter(Boolean);
  const qualString = qualificationsList.join(" · ");

  // Dynamic Sections from Linways API
  const pubRows = getSectionData("PUBLICATIONS");
  const confRows = getSectionData("CONFERENCE");
  const patentRows = getSectionData("PATENT");
  const projectRows = getSectionData("PROJECTS");
  const consultancyRows = getSectionData("CONSULTANCY");
  const membershipRows = getSectionData("MEMBERSHIP");
  const awardRows = getSectionData("AWARDS");
  const positionRows = getSectionData("ACADEMIC POSITION");
  const expRows = getSectionData("PREVIOUS EXPERIENCE");
  const eventRows = getSectionData("EVENTS ORGANIZED");
  const fdpRows = getSectionData("FACULTY DEVELOPMENT PROGRAM");
  const phdRows = getSectionData("PHD");
  const outsideRows = getSectionData("OUTSIDE WORLD INTERACTION");

  const rawImage = reportData?.staff_info?.image_url || matchedFaculty?.image || null;
  const image = getFormattedImageUrl(rawImage);

  const hasSpecificNetworkLinks = matchedFaculty && (matchedFaculty.googleScholar || matchedFaculty.orcid || matchedFaculty.scopus || matchedFaculty.researchGate);
  const finalProfileLink = reportData?.staff_info?.profile_link || matchedFaculty?.profileLink || null;

  const handleBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      window.close();
    }
  };

  const toggleAccordion = (secKey) => {
    setExpandedSection(expandedSection === secKey ? '' : secKey);
  };

  return (
    <div style={{ background: '#f8fafc', minHeight: '100vh', width: '100%' }}>
      <Navbar />
      
      {/* FULL WIDTH PORTFOLIO CONTAINER */}
      <div className="portfolio-modal-container">
        
        {/* 1. HERO BANNER */}
        <div className="portfolio-hero-banner" style={{ position: 'relative' }}>
          
          {/* Back Button positioned on top right corner */}
          <div className="portfolio-back-btn-wrapper">
            <button 
              onClick={handleBack}
              className="portfolio-back-btn"
            >
              ← Back to Department
            </button>
          </div>

          {/* Left Column: Photo & Name */}
          <div className="hero-profile-col">
            <div className="hero-photo-wrapper">
              {image ? (
                <img src={image} alt={name} className="hero-photo" onError={(e) => { e.target.style.display = 'none'; }} />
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
            
            <div className="identity-2col-grid">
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

            {/* SUBJECTS HANDLED / COURSES TAUGHT */}
            <div className="identity-group" style={{ marginTop: '8px' }}>
              <span className="identity-label">Subjects Handled</span>
              <div className="specialization-pills">
                {(specialization || "Core Engineering, Applied Sciences, Laboratory Practice").split(',').map((sub, i) => (
                  <span key={i} className="spec-pill" style={{ background: 'rgba(56, 189, 248, 0.15)', borderColor: 'rgba(56, 189, 248, 0.3)', color: '#38bdf8' }}>
                    📚 {sub.trim()}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Contact & Metrics */}
          <div className="hero-contact-col">
            <h4 className="hero-section-title">CONTACT & METRICS</h4>
            
            <div className="contact-list">
              {email && <div>✉️ {email}</div>}
              {mobile && <div>📞 {mobile}</div>}
              <div>📍 KEC, Perundurai, Erode – 638 052</div>
            </div>

            <div className="metrics-grid">
              <div className="metric-pill">
                <span className="metric-num">{pubRows.length}</span>
                <span className="metric-lbl">Journals</span>
              </div>
              <div className="metric-pill">
                <span className="metric-num">{confRows.length}</span>
                <span className="metric-lbl">Conferences</span>
              </div>
              <div className="metric-pill">
                <span className="metric-num">{patentRows.length < 10 ? `0${patentRows.length}` : patentRows.length}</span>
                <span className="metric-lbl">Patents</span>
              </div>
              <div className="metric-pill">
                <span className="metric-num">{projectRows.length}</span>
                <span className="metric-lbl">Projects</span>
              </div>
            </div>
          </div>
        </div>

        {/* PORTFOLIO BODY */}
        <div className="portfolio-body">
          
          {/* 2. ACADEMIC SNAPSHOT */}
          {(pubRows.length > 0 || confRows.length > 0 || projectRows.length > 0 || consultancyRows.length > 0 || patentRows.length > 0 || membershipRows.length > 0 || positionRows.length > 0 || phdRows.length > 0) && (
            <div className="portfolio-section">
              <h3 className="section-title">Faculty Portfolio at a Glance</h3>

              {/* TOP ROW: 3 CARDS */}
              <div className="snapshot-cards-grid-3col">
                
                {/* Card 1: Total Publications */}
                {(pubRows.length > 0 || confRows.length > 0) && (
                  <div className="snapshot-card card-dark-navy">
                    <div>
                      <span className="navy-big-num">{pubRows.length + confRows.length}</span>
                      <span className="navy-lbl">Total Publications</span>
                    </div>
                    <div style={{ flex: 1 }}>
                      <div className="navy-stat-row">
                        <span>Int'l Journals</span>
                        <span className="stat-cyan-pill">{pubRows.length}</span>
                      </div>
                      <div className="navy-stat-row">
                        <span>Conferences</span>
                        <span className="stat-lime-pill">{confRows.length}</span>
                      </div>
                      <div className="progress-bar-bg">
                        <div className="progress-bar-fill" style={{ width: '80%' }}></div>
                      </div>
                      <span className="navy-subtext">SCI + Scopus Indexed (Live Linways API)</span>
                    </div>
                  </div>
                )}

                {/* Card 2: Research & Consultancy Projects */}
                {(projectRows.length > 0 || consultancyRows.length > 0) && (
                  <div className="snapshot-card">
                    <div className="card-icon-badge lime-icon">🧪</div>
                    <div className="card-big-num lime-text">{projectRows.length + consultancyRows.length}</div>
                    <div className="card-lbl">Research & Consultancy Projects</div>
                    <div style={{ display: 'flex', gap: '6px' }}>
                      {projectRows.length > 0 && <span className="blue-badge-sm">{projectRows.length} Funded</span>}
                      {consultancyRows.length > 0 && <span className="lime-badge-sm">{consultancyRows.length} Consultancy</span>}
                    </div>
                  </div>
                )}

                {/* Card 3: Registered Patents */}
                {patentRows.length > 0 && (
                  <div className="snapshot-card">
                    <div className="card-icon-badge" style={{ background: '#f3e8ff', color: '#9333ea' }}>📜</div>
                    <div className="card-big-num">{patentRows.length < 10 ? `0${patentRows.length}` : patentRows.length}</div>
                    <div className="card-lbl-bold">Patents Registered</div>
                    <div style={{ fontSize: '11px', color: '#94a3b8' }}>Recorded in Linways ExAT API</div>
                  </div>
                )}

              </div>

              {/* MIDDLE ROW: MEMBERSHIPS, POSITIONS, PHD */}
              {(membershipRows.length > 0 || positionRows.length > 0 || phdRows.length > 0) && (
                <div className="snapshot-cards-grid-3col" style={{ marginTop: '16px' }}>
                  
                  {/* Professional Memberships */}
                  {membershipRows.length > 0 && (
                    <div className="snapshot-card">
                      <div className="card-icon-badge" style={{ background: '#e0f2fe', color: '#0284c7' }}>🌐</div>
                      <div className="card-lbl-bold">Professional Memberships</div>
                      <div className="membership-badges" style={{ marginTop: '8px' }}>
                        {membershipRows.map((m, idx) => (
                          <span key={idx} className="mem-badge mem-ieee">
                            {m["Name of the Professional Body/Society"] || m["Professional Body"] || `Member #${idx + 1}`}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Ph.D. Scholars Guided */}
                  {phdRows.length > 0 && (
                    <div className="snapshot-card">
                      <div className="card-icon-badge" style={{ background: '#ecfdf5', color: '#059669' }}>🎓</div>
                      <div className="card-big-num" style={{ color: '#059669' }}>{phdRows.length}</div>
                      <div className="card-lbl-bold">Ph.D. Scholars Guided</div>
                      <div style={{ fontSize: '11px', color: '#94a3b8' }}>Anna University Supervisor</div>
                    </div>
                  )}

                </div>
              )}

            </div>
          )}

          {/* 3. EVENTS ORGANIZED & FACULTY DEVELOPMENT PROGRAMS (CLEAN 2-COLUMN TABLE FORMAT) */}
          {(eventRows.length > 0 || fdpRows.length > 0) && (
            <div className="portfolio-section">
              <h3 className="section-title">Events Organized & Faculty Development Programs</h3>

              <div className="events-table-wrapper">
                <table className="events-2col-table">
                  <thead>
                    <tr>
                      <th style={{ width: '75%' }}>Event / Program Title</th>
                      <th style={{ width: '25%', textAlign: 'right' }}>Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {eventRows.map((evt, idx) => (
                      <tr key={`evt-${idx}`}>
                        <td className="event-table-title-cell">
                          <span className="event-table-icon">🎯</span>
                          {cleanTitle(evt["Name of Event"] || evt["Title of Event"] || evt["Type of Event"])}
                        </td>
                        <td className="event-table-date-cell">
                          {evt["Start Date"] ? <span className="event-date-pill-table">{evt["Start Date"]}</span> : 'Recorded'}
                        </td>
                      </tr>
                    ))}

                    {fdpRows.map((fdp, idx) => (
                      <tr key={`fdp-${idx}`}>
                        <td className="event-table-title-cell">
                          <span className="event-table-icon fdp-table-icon">💻</span>
                          {cleanTitle(fdp["Title of the program"] || fdp["Select Programme"] || fdp["Title"])}
                        </td>
                        <td className="event-table-date-cell">
                          {(fdp["Start Date"] || fdp["Period"]) ? (
                            <span className="event-date-pill-table fdp-date-pill-table">
                              {fdp["Start Date"] || fdp["Period"]}
                            </span>
                          ) : 'Recorded'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 4. CAREER PATH -> ACADEMIC JOURNEY */}
          <div className="portfolio-section" style={{ width: '100%' }}>
            <span style={{ display: 'block', color: '#0284c7', fontSize: '11px', letterSpacing: '1.2px', fontWeight: 600, marginBottom: '2px' }}>
              CAREER PATH
            </span>
            <h3 style={{ fontSize: '20px', fontWeight: 600, color: '#1e293b', marginBottom: '20px' }}>
              Academic Journey
            </h3>

            <div className="responsive-2col-grid">
              
              {/* Left Column: EDUCATION TIMELINE (STRICTLY FROM LINWAYS API) */}
              <div>
                <span style={{ display: 'block', color: '#0284c7', fontSize: '11px', letterSpacing: '1px', fontWeight: 600, marginBottom: '14px' }}>
                  EDUCATION
                </span>

                <div className="education-timeline-list">
                  {qualRows.length > 0 ? (
                    qualRows.map((q, idx) => {
                      const degree = q["Academic Degree"] || q["Degree"] || "Degree";
                      const spec = q["Specialization"] || "";
                      const title = spec ? `${degree} — ${spec}` : degree;
                      const inst = q["Department"] ? `Department: ${q["Department"]}` : (q["Institution"] || "Kongu Engineering College");
                      
                      let pillText = "Graduate";
                      let pillClass = "pill-cyan";
                      const dLower = degree.toLowerCase();
                      if (dLower.includes('ph') || dLower.includes('doctor')) {
                        pillText = "Doctoral";
                        pillClass = "pill-navy";
                      } else if (dLower.includes('m.') || dLower.includes('master') || dLower.includes('me') || dLower.includes('mca') || dLower.includes('mba') || dLower.includes('m.sc') || dLower.includes('m.tech')) {
                        pillText = "Post Graduate";
                        pillClass = "pill-cyan";
                      } else {
                        pillText = "Under Graduate";
                        pillClass = "pill-lime";
                      }

                      const nodeColors = ['#1e1b4b', '#0284c7', '#84cc16'];
                      const icons = ['🎓', '📘', '📜'];

                      return (
                        <div key={idx} className="timeline-row">
                          <div className="timeline-node-col">
                            <div className="timeline-node-circle" style={{ background: nodeColors[idx % nodeColors.length] }}>
                              {icons[idx % icons.length]}
                            </div>
                            {idx < qualRows.length - 1 && <div className="timeline-connector-line"></div>}
                          </div>
                          <div className="timeline-card-box">
                            <div>
                              <div className="timeline-card-title">{title}</div>
                              <div className="timeline-card-sub">{inst}</div>
                            </div>
                            <span className={`timeline-pill ${pillClass}`}>{pillText}</span>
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
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <div>
                        <div style={{ fontSize: '16px', fontWeight: 600, color: '#1e293b' }}>{designation}</div>
                        <div style={{ fontSize: '13px', color: '#64748b', marginTop: '2px' }}>{department}</div>
                        <div style={{ fontSize: '12px', color: '#94a3b8' }}>Kongu Engineering College, Perundurai, Erode</div>
                      </div>
                      <span className="exp-years-pill">{calculateExperience(dateOfJoining, expRows)}</span>
                    </div>

                    <div style={{ fontSize: '12px', color: '#0284c7', marginTop: '12px', display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 500 }}>
                      📅 {dateOfJoining ? `${dateOfJoining} — Present` : 'Service at KEC — Present'}
                    </div>

                    {expRows.length > 0 && (
                      <div style={{ marginTop: '12px', paddingTop: '10px', borderTop: '1px dashed #e2e8f0' }}>
                        <span style={{ fontSize: '11px', fontWeight: 600, color: '#64748b', display: 'block', marginBottom: '6px' }}>PREVIOUS EXPERIENCE</span>
                        {expRows.map((ex, idx) => (
                          <div key={idx} style={{ fontSize: '12px', color: '#334155', marginBottom: '4px' }}>
                            • {ex["Designation"] || "Faculty"} — {ex["Name of the Institution"] || ex["Organization"] || "Previous Institution"} ({ex["No of Years"] ? `${ex["No of Years"]} Years` : ex["Period"] || "Prior Service"})
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="exp-stats-row">
                      <div className="exp-stat-box">
                        <div className="exp-stat-num">{pubRows.length}</div>
                        <div className="exp-stat-lbl">Journal Papers</div>
                      </div>
                      <div className="exp-stat-box">
                        <div className="exp-stat-num">{confRows.length}</div>
                        <div className="exp-stat-lbl">Conferences</div>
                      </div>
                      <div className="exp-stat-box">
                        <div className="exp-stat-num">{consultancyRows.length < 10 ? `0${consultancyRows.length}` : consultancyRows.length}</div>
                        <div className="exp-stat-lbl">Consultancy</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* 5. RESEARCH OUTPUT & PROJECTS (ALL ACCORDIONS WITH SMOOTH SCROLL CONTAINERS) */}
          {(pubRows.length > 0 || confRows.length > 0 || patentRows.length > 0 || projectRows.length > 0 || consultancyRows.length > 0) && (
            <div className="portfolio-section">
              <h3 className="section-title">Research & Academic Output</h3>

              <div className="accordion-wrapper">
                
                {/* Accordion 1: International Journal Papers */}
                {pubRows.length > 0 && (
                  <div className="accordion-item">
                    <div className="accordion-header" onClick={() => toggleAccordion('journals')}>
                      <div>
                        <span>International Journal Papers</span>
                        <span className="badge-count">{pubRows.length}</span>
                      </div>
                      <span>{expandedSection === 'journals' ? '▲' : '▼'}</span>
                    </div>

                    {expandedSection === 'journals' && (
                      <div className="accordion-content">
                        <div className="pub-scroll-container">
                          <div className="pub-list">
                            {pubRows.map((pub, idx) => {
                              const title = pub["Title"] || pub["Title of the Paper"] || pub["Name of Journal/Books/Book chapter/ Proceedings"] || `Publication #${idx + 1}`;
                              const authors = pub["Author(s)"] || pub["Authors"] || name;
                              const journalName = pub["Name of Journal/Books/Book chapter/ Proceedings"] || pub["Journal"] || "";
                              const year = pub["Year"] || pub["Year of Publication"] || "";
                              const vol = pub["Volume No"] ? `Vol. ${pub["Volume No"]}` : "";
                              const issue = pub["Issue No"] ? `Issue ${pub["Issue No"]}` : "";

                              return (
                                <div key={idx} className="pub-item">
                                  <div className="pub-title">{idx + 1}. {cleanTitle(title)}</div>
                                  <div className="pub-authors">{authors} {journalName ? `· ${journalName}` : ''} {vol} {issue} {year ? `(${year})` : ''}</div>
                                  <div className="pub-tags">
                                    <span className="tag-sci">SCI</span>
                                    <span className="tag-scopus">Scopus</span>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Accordion 2: Conference Papers */}
                {confRows.length > 0 && (
                  <div className="accordion-item">
                    <div className="accordion-header" onClick={() => toggleAccordion('conf')}>
                      <div>
                        <span>Conference Papers</span>
                        <span className="badge-count">{confRows.length}</span>
                      </div>
                      <span>{expandedSection === 'conf' ? '▲' : '▼'}</span>
                    </div>

                    {expandedSection === 'conf' && (
                      <div className="accordion-content">
                        <div className="pub-scroll-container">
                          <div className="pub-list">
                            {confRows.map((item, idx) => (
                              <div key={idx} className="pub-item">
                                <div className="pub-title">{idx + 1}. {cleanTitle(item["Title of Paper"] || item["Title"])}</div>
                                <div className="pub-authors">{item["Title of Conference"] || item["Organized by"] || "Conference"}</div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Accordion 3: Registered Patents */}
                {patentRows.length > 0 && (
                  <div className="accordion-item">
                    <div className="accordion-header" onClick={() => toggleAccordion('patents')}>
                      <div>
                        <span>Registered Patents</span>
                        <span className="badge-count">{patentRows.length}</span>
                      </div>
                      <span>{expandedSection === 'patents' ? '▲' : '▼'}</span>
                    </div>

                    {expandedSection === 'patents' && (
                      <div className="accordion-content">
                        <div className="pub-scroll-container">
                          <div className="pub-list">
                            {patentRows.map((p, idx) => (
                              <div key={idx} className="pub-item">
                                <div className="pub-title">{idx + 1}. {cleanTitle(p["Title of the Patent"] || p["Title"])}</div>
                                <div className="pub-authors">Type: {p["Type of Patent"] || "Indian Patent"} · {p["Application Number"] ? `App No: ${p["Application Number"]}` : ''}</div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Accordion 4: Funded Research Projects */}
                {projectRows.length > 0 && (
                  <div className="accordion-item">
                    <div className="accordion-header" onClick={() => toggleAccordion('projects')}>
                      <div>
                        <span>Funded Research Projects</span>
                        <span className="badge-count">{projectRows.length}</span>
                      </div>
                      <span>{expandedSection === 'projects' ? '▲' : '▼'}</span>
                    </div>

                    {expandedSection === 'projects' && (
                      <div className="accordion-content">
                        <div className="pub-scroll-container">
                          <div className="pub-list">
                            {projectRows.map((proj, idx) => (
                              <div key={idx} className="pub-item">
                                <div className="pub-title">🔬 {cleanTitle(proj["Title of Project"] || proj["Title"])}</div>
                                <div className="pub-authors">Funding Agency: <strong style={{ color: '#0284c7' }}>{proj["Funding Agency"] || "UGC / DST / Govt"}</strong></div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Accordion 5: Consultancy Projects */}
                {consultancyRows.length > 0 && (
                  <div className="accordion-item">
                    <div className="accordion-header" onClick={() => toggleAccordion('consultancy')}>
                      <div>
                        <span>Industry Consultancy Projects</span>
                        <span className="badge-count">{consultancyRows.length}</span>
                      </div>
                      <span>{expandedSection === 'consultancy' ? '▲' : '▼'}</span>
                    </div>

                    {expandedSection === 'consultancy' && (
                      <div className="accordion-content">
                        <div className="pub-scroll-container">
                          <div className="pub-list">
                            {consultancyRows.map((cons, idx) => (
                              <div key={idx} className="pub-item">
                                <div className="pub-title">💼 Consultancy: {cleanTitle(cons["Nature of Consultancy"] || cons["Name of the Industry/Organization"])}</div>
                                <div className="pub-authors">Industry Partner: <strong style={{ color: '#16a34a' }}>{cons["Name of the Industry/Organization"] || "Industry Partner"}</strong></div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}

              </div>
            </div>
          )}

          {/* 6. OUTSIDE WORLD INTERACTION (CLEAN 2-COLUMN GRID) */}
          {outsideRows.length > 0 && (
            <div className="portfolio-section">
              <h3 className="section-title">Outside World Interaction & Contributions</h3>

              <div className="outside-interaction-grid">
                {outsideRows.map((item, idx) => {
                  const icons = ['🌐', '🏛️', '🎤', '⚖️', '📜'];
                  return (
                    <div key={idx} className="outside-interaction-item">
                      <div className="outside-item-left">
                        <div className="outside-icon-badge">
                          {icons[idx % icons.length]}
                        </div>
                        <div>
                          <div className="outside-item-title">
                            {cleanTitle(item["Title of the Program"] || item["Title"])}
                          </div>
                          <div className="outside-item-role">
                            Role: <span className="outside-role-highlight">{item["Role"] || "Expert / Judge"}</span>
                          </div>
                        </div>
                      </div>
                      {item["Start Date"] && (
                        <span className="outside-date-pill">{item["Start Date"]}</span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* 7. RECOGNITION (AWARDS & ACHIEVEMENTS) & ACADEMIC PRESENCE (STRICTLY DATA-DRIVEN) */}
          {(awardRows.length > 0 || hasSpecificNetworkLinks || matchedFaculty?.profileLink) && (
            <div className="portfolio-section" style={{ width: '100%', marginBottom: '40px' }}>
              <div className={awardRows.length > 0 && (hasSpecificNetworkLinks || matchedFaculty?.profileLink) ? "responsive-2col-grid" : "responsive-1col"}>
                
                {/* Left Column: Recognition -> Awards & Achievements */}
                {awardRows.length > 0 && (
                  <div>
                    <span style={{ display: 'block', color: '#0284c7', fontSize: '11px', letterSpacing: '1.2px', fontWeight: 600, marginBottom: '4px' }}>
                      RECOGNITION
                    </span>
                    <h3 style={{ fontSize: '20px', fontWeight: 600, color: '#1e293b', marginBottom: '16px' }}>
                      Awards & Achievements
                    </h3>

                    <div className="awards-scroll-container">
                      {awardRows.map((award, idx) => {
                        const icons = ['⭐', '🏆', '🧪', '📄', '🎓'];
                        return (
                          <div key={idx} className="award-item-ditto">
                            <div className="award-icon-circle">{icons[idx % icons.length]}</div>
                            <div style={{ flex: 1 }}>
                              <div className="award-name">{toTitleCase(award["Name of Award/Achievement"] || award["Award Name"] || "")}</div>
                              <div className="award-agency">{toTitleCase(award["Awarded by"] || "Kongu Engineering College")}</div>
                            </div>
                            <span className="award-year-pill">{award["Date"] || award["Year"] || "Awarded"}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Right Column: Academic Presence -> Faculty Network (Only if specific links or profileLink exist) */}
                {(hasSpecificNetworkLinks || finalProfileLink) && (
                  <div>
                    <span style={{ display: 'block', color: '#0284c7', fontSize: '11px', letterSpacing: '1.2px', fontWeight: 600, marginBottom: '4px' }}>
                      ACADEMIC PRESENCE
                    </span>
                    <h3 style={{ fontSize: '20px', fontWeight: 600, color: '#1e293b', marginBottom: '16px' }}>
                      Faculty Network & Documents
                    </h3>

                    <div className="network-cards-grid">
                      {finalProfileLink && (
                        <a href={finalProfileLink} target="_blank" rel="noreferrer" className="network-card-ditto">
                          <div className="net-icon" style={{ background: '#3b82f6', color: '#fff', fontWeight: 'bold' }}>DOC</div>
                          <div>
                            <div className="net-title">External Profile / Document ↗</div>
                            <div className="net-sub">Google Site / Resume / Portfolio document</div>
                          </div>
                        </a>
                      )}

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
