import DeptExploreSection from "../DeptExplore/DeptExploreSection";
import { getFacultyByDepartment } from "../../../utils/facultyHelper";
import { renderBulletList, hasPoints, formatLibraryContent , renderLabDetail } from "../../../utils/deptFormatting";
import { getFormattedImageUrl } from "../../../utils/imageHelper";
import React, { useState, useEffect } from "react";
import DbFacultySection from "../DbFacultySection";
import Navbar from "../../HomePage/navbar/Navbar";
import Footer from "../../HomePage/Footer/Footer";
import "../Deptstyle.css";
import DeptHighlightsSection from "../DeptHighlightsSection";
import staticData from "./eee.json";
import Slider from "./Slider";
import LabImageSlider from "../LabImageSlider";
import Deptimg from "../../../assets/images/Department Banner/eee.webp";
import Depthomeimg from "../../../assets/images/Department Banner/eee_home.webp";
import facultyDetailsPdf from "../../../assets/docs/department pdfs/EEE-Faculty Details.pdf";
import studentDetailsPdf from "../../../assets/docs/department pdfs/EEE-Student Details (1).pdf";
import placementDetailsPdf from "../../../assets/docs/department pdfs/EEE-Placement Details (1).pdf";

const API_URL = ((typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')) ? 'http://localhost:8000' : (process.env.REACT_APP_API_URL || 'https://api.kongu.edu'));

const NAV_ITEMS = [
  "Home",
  "Activities",
  "Highlights",
  "Laboratories",
  "Faculty Details",
  "Student Details",
  "Placement Details",
  "Faculty",
  "Library",
  "Patents",
  "Testing/Consultancy",
  "R&D (Academic)",
  "R&D (Activities)",
];

const Eee = () => {
  const [autoData, setAutoData] = useState(staticData);

  useEffect(() => {
    fetch(`${API_URL}/kec/departments`)
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          const normalizeStr = (str) => (str || "").toLowerCase().replace(/&/g, "and").replace(/\+/g, "and").replace(/[^a-z0-9]/g, "");
          const matched = data.find((d) => {
            const cleanDbName = d.name
              .replace(/^(B\.E|B\.Tech|M\.E|M\.Tech|BE|ME|BSc|MSc|Master of Business Administration \(MBA\)|Master of Computer Applications \(MCA\))\s*-?\s*/i, "")
              .trim()
              .toLowerCase();
            const cleanLocalName = "electrical and electronics engineering".toLowerCase();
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
    const data = getFacultyByDepartment("BE - Electrical and Electronics Engineering");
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
              : "Electrical and Electronics Engineering"}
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
                {Number(autoData.intake) > 0 && (
                <div className="dept-stat-card">
                  <div className="stat-label">Total Intake</div>
                  <div className="stat-value">{autoData.intake || autoData.Intake || "N/A"}</div>
                </div>
                )}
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
                  <div className={`vm-content ${hasPoints(autoData.vision) ? "has-points" : ""}`}>
                    <ul>
                      {renderBulletList(autoData.vision)}
                    </ul>
                  </div>
                </div>
                <div className="vm-card">
                  <h3 className="vm-title">Mission</h3>
                  <div className={`vm-content ${hasPoints(autoData.mission) ? "has-points" : ""}`}>
                    <ul>
                      {renderBulletList(autoData.mission)}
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
                        autoData[key].filter(x => x && x.trim() !== "").map((point, index) => (
                          <li key={index}>{point}</li>
                        ))
                      ) : (
                        <li>{(!Array.isArray(autoData[key]) && autoData[key]) || "N/A"}</li>
                      )}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          )}
          {activeSection === "Activities" && (
            <DeptExploreSection deptSlug="eee" deptName="Electrical and Electronics Engineering" />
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
                    {renderLabDetail(autoData.labs[selectedLab].detail)}
                  </div>
                )}
              </div>
            </div>
          )}

          {activeSection === "Faculty" && (
            <div>
              <h2>Faculty Members</h2>
              <DbFacultySection deptName="EEE" />
            </div>
          )}

          {activeSection === "Library" && autoData.library && (
            <div className="library-container">
              <h2>{autoData.library.name || "Library"}</h2>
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
                          {formatLibraryContent(key.replace(/_/g, " "))}
                        </td>
                        <td className="library-value">{formatLibraryContent(value)}</td>
                      </tr>
                    )
                  )}
                </tbody>
              </table>
            </div>
          )}

          {activeSection === "Patents" && autoData.patents && (
            <div className="patents-container">
              <h2>Patents</h2>

              <table className="patent-table">
                <thead>
                  <tr>
                    <th>Title</th>
                    <th>Students Involved</th>
                    <th>Faculty</th>
                    <th>Status / Patent No</th>
                  </tr>
                </thead>
                <tbody>
                  {(autoData.patents.details || []).map((patent, index) => {
                    const title = patent.title || patent.Title || "";
                    const students = Array.isArray(patent.students_involved)
                      ? patent.students_involved.join(", ")
                      : (patent.students_involved || (Array.isArray(patent.Students) ? patent.Students.join(", ") : patent.Students) || patent.Name || "");
                    const faculty = Array.isArray(patent.faculty)
                      ? patent.faculty.join(", ")
                      : (patent.faculty || (Array.isArray(patent.Guide) ? patent.Guide.join(", ") : patent.Guide) || "");
                    const status = patent.status || patent.Status || patent["Patent No"] || patent.Year || "";

                    return (
                      <tr key={index}>
                        <td>{title}</td>
                        <td>{students}</td>
                        <td>{faculty}</td>
                        <td>{status}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          {activeSection === "Testing/Consultancy" && autoData.testing && (
            <div className="library-container">
              <h2>{autoData.testing.category || "Testing/Consultancy"}</h2>
              <p className="library-description">
                {autoData.testing.description ||
                  "Testing and consultancy details are provided below."}
              </p>

              <table className="library-table">
                <tbody>
                  {(autoData.testing.fields || []).map((item, index) => (
                    <tr key={index}>
                      <td className="library-key">{item}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {Array.isArray(autoData.testing.sections) ? (
                autoData.testing.sections.map((sec, sIdx) => (
                  <React.Fragment key={sIdx}>
                    <br />
                    {sec.title && <h2 className="research-facilities-title">{sec.title}</h2>}
                    <table className="library-table">
                      <tbody>
                        {(sec.items || []).filter(Boolean).map((item, index) => (
                          <tr key={index}>
                            <td className="library-key">{item}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </React.Fragment>
                ))
              ) : (
                <>
                  <br />
                  <h2 className="research-facilities-title">Major Associated Companies</h2>

                  <table className="library-table">
                    <tbody>
                      {(autoData.testing.mac || []).map((item, index) => (
                        <tr key={index}>
                          <td className="library-key">{item}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <br />
                  <h2 className="research-facilities-title">Certified Energy Auditors & Manager</h2>
                  <table className="library-table">
                    <tbody>
                      {(autoData.testing.caa || []).map((item, index) => (
                        <tr key={index}>
                          <td className="library-key">{item}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </>
              )}
            </div>
          )}
        </div>
      </div>

      <Slider />
      <Footer />
    </div>
  );
};

export default Eee;

