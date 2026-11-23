import { getFacultyByDepartment } from "../../../utils/facultyHelper";
import { getFormattedImageUrl } from "../../../utils/imageHelper";
import React, { useState, useEffect } from "react";
import DbFacultySection from "../DbFacultySection";
import Navbar from "../../HomePage/navbar/Navbar";
import Footer from "../../HomePage/Footer/Footer";
import "../Deptstyle.css";
import DeptHighlightsSection from "../DeptHighlightsSection";
import staticData from "./cse.json";
import Slider from "./Slider";
import LabImageSlider from "../LabImageSlider";
import Deptimg from "../../../assets/images/Department Banner/cse.webp";
import Depthomeimg from "../../../assets/images/Department Banner/cse_home.webp";
import facultyDetailsPdf from "../../../assets/docs/department pdfs/CSE-Faculty Details (1).pdf";
import studentDetailsPdf from "../../../assets/docs/department pdfs/CSE-Student Details (1).pdf";
import placementDetailsPdf from "../../../assets/docs/department pdfs/CSE-Placement Details (1).pdf";

const API_URL = ((typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')) ? 'http://localhost:8000' : (process.env.REACT_APP_API_URL || 'https://api.kongu.edu'));

const NAV_ITEMS = [
  "Home",
  "Highlights",
  "Laboratories",
  "Faculty Details",
  "Student Details",
  "Placement Details",
  "Faculty",
  "Library",
  // "Patents",
  // "Testing/Consultancy",
  "R&D (Academic)",
  "R&D (Activities)",
];

const knowledgeAndAttitudeProfile = [
  "WK1: A systematic, theory-based understanding of the natural sciences applicable to the discipline and awareness of relevant social sciences.",
  "WK2: Conceptually-based mathematics, numerical analysis, data analysis, statistics and formal aspects of computer and information science to support detailed analysis and modelling applicable to the discipline.",
  "WK3: A systematic, theory-based formulation of engineering fundamentals required in the engineering discipline.",
  "WK4: Engineering specialist knowledge that provides theoretical frameworks and bodies of knowledge for the accepted practice areas in the engineering discipline; much is at the forefront of the discipline.",
  "WK5: Knowledge, including efficient resource use, environmental impacts, whole-life cost, re- use of resources, net zero carbon, and similar concepts, that supports engineering design and operations in a practice area.",
  "WK6: Knowledge of engineering practice (technology) in the practice areas in the engineering discipline.",
  "WK7: Knowledge of the role of engineering in society and identified issues in engineering practice in the discipline, such as the professional responsibility of an engineer to public safety and sustainable development.",
  "WK8: Engagement with selected knowledge in the current research literature of the discipline, awareness of the power of critical thinking and creative approaches to evaluate emerging issues.",
  "WK9: Ethics, inclusive behaviour and conduct. Knowledge of professional ethics, responsibilities, and norms of engineering practice. Awareness of the need for diversity by reason of ethnicity, gender, age, physical ability etc. with mutual understanding and respect, and of inclusive attitudes."
];

const Cse = () => {
  const [autoData, setAutoData] = useState(staticData);

  useEffect(() => {
    fetch(`${API_URL}/kec/departments?t=${Date.now()}`, { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          const normalizeStr = (str) => (str || "").toLowerCase().replace(/&/g, "and").replace(/\+/g, "and").replace(/[^a-z0-9]/g, "");
          const matched = data.find((d) => {
            const cleanDbName = d.name
              .replace(/^(B\.E|B\.Tech|M\.E|M\.Tech|BE|ME|BSc|MSc|Master of Business Administration \(MBA\)|Master of Computer Applications \(MCA\))\s*-?\s*/i, "")
              .trim()
              .toLowerCase();
            const cleanLocalName = "computer science and engineering".toLowerCase();
            const normDb = normalizeStr(cleanDbName);
            const normLocal = normalizeStr(cleanLocalName);
            return normDb.includes(normLocal) || normLocal.includes(normDb);
          });
          if (matched && matched.content) {
            setAutoData((prev) => ({
              ...prev,
              ...matched.content,
              po: matched.content.po && matched.content.po.length > 0 ? matched.content.po : (staticData.po || []),
              pso: matched.content.pso && matched.content.pso.length > 0 ? matched.content.pso : (staticData.pso || []),
              peo: matched.content.peo && matched.content.peo.length > 0 ? matched.content.peo : (staticData.peo || []),
              milestones: matched.content.milestones && matched.content.milestones.length > 0 
                ? matched.content.milestones 
                : (staticData.milestones || []),
              labs: matched.content.labs && matched.content.labs.length > 0 ? matched.content.labs : (staticData.labs || [])
            }));
          }
        }
      })
      .catch((err) => console.error("Error fetching department details:", err));
  }, []);
  const [facultyData, setFacultyData] = useState([]);
  const [activeSection, setActiveSection] = useState("Home");
  const [selectedLab, setSelectedLab] = useState(0);

  const [dropdowns, setDropdowns] = useState({
    vision: false,
    mission: false,
    po: false,
    pso: false,
  });

  // Toggle dropdown function
  const toggleDropdown = (section) => {
    setDropdowns((prevState) => ({
      ...prevState,
      [section]: !prevState[section],
    }));
  };

  useEffect(() => {
    const data = getFacultyByDepartment("BE - Computer Science and Engineering");
    setFacultyData(data);
  }, []);

  // Redirect to R&D sections
  useEffect(() => {
    if (activeSection === "R&D (Academic)" && autoData.rnd?.academic) {
      window.location.href = autoData.rnd.academic;
    }
    if (activeSection === "R&D (Activities)" && autoData.rnd?.activities) {
      window.location.href = autoData.rnd.activities;
    }
  }, [activeSection]);

  const handleNavClick = (item) => {
    if (item === "Faculty Details") {
      window.open(facultyDetailsPdf, "_blank");
      return;
    }
    if (item === "Student Details") {
      window.open(studentDetailsPdf, "_blank");
      return;
    }
    if (item === "Placement Details") {
      window.open(placementDetailsPdf, "_blank");
      return;
    }
    setActiveSection(item);
  };

  return (
    <div>
      <div className="navbar-section-wrapper">
        <Navbar />
        {/* <Section/> */}
      </div>

      <div className="auto-container">
        <div className="auto-banner-container">
          <img src={autoData.image && autoData.image.trim() !== "" && autoData.image.toLowerCase() !== "n/a" ? (autoData.image.startsWith('http') ? autoData.image : (autoData.image.startsWith('/uploads') || autoData.image.startsWith('uploads') ? `${API_URL}${autoData.image.startsWith('/') ? '' : '/'}${autoData.image}` : (autoData.image.startsWith('/assets') || autoData.image.startsWith('assets') ? autoData.image : Deptimg))) : Deptimg} alt="Department Banner" className="auto-banner" />
          <h1 className="auto-header">
            {autoData["dept-name"]
              ? autoData["dept-name"].replace(/^(B\.?E\.?|B\.?Tech|M\.?E\.?|M\.?Tech)\s*[-–:]\s*/i, "")
              : "Computer Science and Engineering"}
          </h1>
        </div>

        <nav className="auto-navbar compact-navbar">
          {NAV_ITEMS.filter(item => !(autoData.disabled_tabs || []).includes(item)).map((item) => (
            <button
              key={item}
              className={activeSection === item ? "active" : ""}
              onClick={() => handleNavClick(item)}
            >
              {item}
            </button>
          ))}
        </nav>

        <div className="auto-content">
          {activeSection === "Home" && autoData && (
            <div className="auto-content">
              <div className="about-section">
                <div className="about-text">
                  <h2 className="about-title">About the Department</h2>
                  <div className="about-underline"></div>
                  <p>
                    {autoData.about || "N/A"}
                  </p>
                </div>
                <div className="about-image">
                 <img
                    src={Depthomeimg}
                    alt="Department"
                  />
                </div>
              </div>

              <h2>Department Details</h2>
              <div className="dept-stats-grid">
                <div className="dept-stat-card">
                  <div className="stat-label">Head of Department</div>
                  <div className="stat-value">{autoData.hod_name || "N/A"}</div>
                </div>
                <div className="dept-stat-card">
                  <div className="stat-label">Total Intake</div>
                  <div className="stat-value">{autoData.intake || autoData.Intake || "N/A"}</div>
                </div>
                <div className="dept-stat-card">
                  <div className="stat-label">M.E / Post Graduate</div>
                  <div className="stat-value">{autoData.me || "N/A"}</div>
                </div>
                <div 
                  className="dept-stat-card" 
                  onClick={() => autoData.rnd?.academic && window.open(`${autoData.rnd.academic}?tab=supervisors`, "_blank")}
                  style={{ cursor: "pointer" }}
                >
                  <div className="stat-label">Ph.D</div>
                  <div className="stat-value">{autoData.phd === "Supervisor" ? "List" : (autoData.phd || "N/A")}</div>
                </div>
              </div>

              {/* Vision and Mission Section */}
              <div className="vision-mission-grid">
                <div className="vm-card">
                  <h3 className="vm-title">Vision</h3>
                  <div className="vm-content">
                    <ul>
                      {Array.isArray(autoData.vision) ? (
                        autoData.vision.map((point, index) => (
                          <li key={index}>{point}</li>
                        ))
                      ) : (
                        <li>{autoData.vision || "N/A"}</li>
                      )}
                    </ul>
                  </div>
                </div>
                <div className="vm-card">
                  <h3 className="vm-title">Mission</h3>
                  <div className="vm-content">
                    <ul>
                      {Array.isArray(autoData.mission) ? (
                        autoData.mission.map((point, index) => {
                          const str = String(point || "").trim();
                          if (str.includes('\n') || str.includes('•')) {
                            const lines = str.split('\n').map(l => l.trim()).filter(Boolean);
                            return (
                              <React.Fragment key={index}>
                                {lines.map((line, lIdx) => {
                                  const clean = line.replace(/^[•\t\-\*]+\s*/, '').trim();
                                  return clean ? <li key={`${index}-${lIdx}`}>{clean}</li> : null;
                                })}
                              </React.Fragment>
                            );
                          }
                          const clean = str.replace(/^[•\t\-\*]+\s*/, '').trim();
                          return <li key={index}>{clean}</li>;
                        })
                      ) : (
                        <li>{autoData.mission || "N/A"}</li>
                      )}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Remaining Dropdowns */}
              {["peo", "po", "pso"].map((key) => (
                <div
                  key={key}
                  className={`dropdown-section ${dropdowns[key] ? "active" : ""
                    }`}
                >
                  <button onClick={() => toggleDropdown(key)}>
                    {key.toUpperCase()}
                  </button>
                  <div className="dropdown-content">
                    <ul>
                      {Array.isArray(autoData[key]) && autoData[key].filter(x => x && x.trim() !== "").length > 0 ? (
                        autoData[key].filter(x => x && x.trim() !== "").map((point, index) => {
                          const str = String(point || "").trim();
                          if (str.includes('\n') || str.includes('•')) {
                            const lines = str.split('\n').map(l => l.trim()).filter(Boolean);
                            return (
                              <React.Fragment key={index}>
                                {lines.map((line, lIdx) => {
                                  const clean = line.replace(/^[•\t\-\*]+\s*/, '').trim();
                                  return clean ? <li key={`${index}-${lIdx}`}>{clean}</li> : null;
                                })}
                              </React.Fragment>
                            );
                          }
                          const clean = str.replace(/^[•\t\-\*]+\s*/, '').trim();
                          return <li key={index}>{clean}</li>;
                        })
                      ) : (
                        <li>{(!Array.isArray(autoData[key]) && autoData[key]) || "N/A"}</li>
                      )}
                    </ul>

                    {key === "po" && (
                      <div className="po-knowledge-profile" style={{ marginTop: "24px" }}>
                        <div style={{ margin: "24px 0 18px 0", borderTop: "1px dashed #cbd5e1" }} />
                        <h4 style={{
                          color: "#1a3c87",
                          fontSize: "1.15rem",
                          fontWeight: 700,
                          marginBottom: "16px",
                          letterSpacing: "0.2px"
                        }}>
                          Knowledge and Attitude Profile
                        </h4>
                        <ul>
                          {knowledgeAndAttitudeProfile.map((point, index) => (
                            <li key={index}>{point}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeSection === "Highlights" && (
            <div>
              <h2>Department Highlights</h2>
              <DeptHighlightsSection highlights={autoData.highlights} />

              <h2>Milestones</h2>
              <div className="milestone-container">
                {autoData.milestones.map((milestone, index) => (
                  <div key={index} className="milestone">
                    <div className="milestone-year">{milestone.year}</div>
                    <div className="milestone-events">
                          {(() => {
                            const rawEvents = Array.isArray(milestone.events)
                              ? milestone.events
                              : (Array.isArray(milestone.event) ? milestone.event : (typeof (milestone.event || milestone.events) === 'string' ? (milestone.event || milestone.events).split('\n') : []));
                            const cleanEvents = rawEvents.map(e => {
                              if (typeof e !== 'string') return e;
                              const s = e.trim();
                              return (s.startsWith('•') || s.startsWith('-') || s.startsWith('*')) ? s.substring(1).trim() : s;
                            }).filter(Boolean);

                            if (cleanEvents.length > 1) {
                              return (
                                <ul>
                                  {cleanEvents.map((event, idx) => (
                                    <li key={idx}>{event}</li>
                                  ))}
                                </ul>
                              );
                            }
                            if (cleanEvents.length === 1) {
                              return <p>{cleanEvents[0]}</p>;
                            }
                            return null;
                          })()}
                        </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeSection === "Laboratories" && (
            <div>
              <h2>Laboratories</h2>
              <div className="lab-wrapper">
                <div className="lab-list">
                  {autoData.labs.map((lab, index) => (
                    <div
                      key={index}
                      className={`lab-card ${selectedLab === index ? "active" : ""
                        }`}
                      onClick={() => setSelectedLab(index)}
                    >
                      {lab.topic}
                    </div>
                  ))}
                </div>

                {selectedLab !== null && autoData.labs && autoData.labs[selectedLab] && (
                  <div className="lab-detail">
                    <h3>{autoData.labs[selectedLab].topic}</h3>
                    <LabImageSlider
                      lab={autoData.labs[selectedLab]}
                      fallbackImage={Deptimg}
                    />
                    {(() => {
                      const detail = autoData.labs[selectedLab].detail || "";
                      if (detail.includes("<p>") || detail.includes("<ul>") || detail.includes("<div>") || detail.includes("<br>")) {
                        return <p dangerouslySetInnerHTML={{ __html: detail }}></p>;
                      }
                      if (detail.includes("•") || detail.includes("\n")) {
                        const lines = detail.split('\n').map(l => l.trim()).filter(Boolean);
                        return (
                          <div className="lab-detail-points" style={{ marginTop: "12px", display: "flex", flexDirection: "column", gap: "6px" }}>
                            {lines.map((l, lIdx) => {
                              const isBullet = l.startsWith('•') || l.startsWith('-') || l.startsWith('*');
                              const clean = l.replace(/^[•\t\-\*]+\s*/, '').trim();
                              return isBullet ? (
                                <div key={lIdx} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', color: '#475569', lineHeight: '1.6' }}>
                                  <span style={{ color: '#319143', fontWeight: 'bold' }}>•</span>
                                  <span>{clean}</span>
                                </div>
                              ) : (
                                <p key={lIdx} style={{ margin: 0, color: '#475569', lineHeight: '1.6' }}>{clean}</p>
                              );
                            })}
                          </div>
                        );
                      }
                      return <p>{detail}</p>;
                    })()}
                  </div>
                )}
              </div>
            </div>
          )}

          {activeSection === "Faculty" && (
            <div>
              <h2>Faculty Members</h2>
              <DbFacultySection deptName="CSE" />
            </div>
          )}

          {activeSection === "Library" && autoData.library && (
            <div className="library-container">
              <h2>
                {autoData.library.name && autoData.library.name.includes("(") ? (
                  <>
                    {autoData.library.name.split("(")[0]}
                    <span className="title-bracket">
                      ({autoData.library.name.split("(")[1]}
                    </span>
                  </>
                ) : (
                  autoData.library.name || "Library"
                )}
              </h2>
              <p className="library-description">
                {autoData.library.description ||
                  "Library details are provided below."}
              </p>

              <table className="library-table">
                <tbody>
                  {Object.entries(autoData.library.details || {}).map(
                    ([key, value], index) => (
                      <tr key={index}>
                        <td className="library-key">
                          {key.replace(/_/g, " ")}
                        </td>
                        <td className="library-value">{value}</td>
                      </tr>
                    )
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      <Slider />
      <Footer />
    </div>
  );
};

export default Cse;

