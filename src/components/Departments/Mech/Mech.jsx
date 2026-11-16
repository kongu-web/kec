import { getFacultyByDepartment } from "../../../utils/facultyHelper";
import { getFormattedImageUrl } from "../../../utils/imageHelper";
import React, { useState, useEffect } from "react";
import DbFacultySection from "../DbFacultySection";
import Navbar from "../../HomePage/navbar/Navbar";
import Footer from "../../HomePage/Footer/Footer";
import "../Deptstyle.css";
import DeptHighlightsSection from "../DeptHighlightsSection";
import LabImageSlider from "../LabImageSlider";
import staticData from "./mechanical.json";
import Slider from "./Slider";
import Deptimg from "../../../assets/images/Department Banner/mech.webp";
import Depthomeimg from "../../../assets/images/Department Banner/mech_home.webp";

const API_URL = ((typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')) ? 'http://localhost:8000' : (process.env.REACT_APP_API_URL || 'https://api.kongu.edu'));

const NAV_ITEMS = [
  "Home",
  "Highlights",
  "Laboratories",
  "Faculty",
  "Library",
  "Patents",
  "Testing/Consultancy",
  "R&D (Academic)",
  "R&D (Activities)",
];

const Mech = () => {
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
            const cleanLocalName = "mechanical engineering".toLowerCase();
            const normDb = normalizeStr(cleanDbName);
            const normLocal = normalizeStr(cleanLocalName);
            return normDb.includes(normLocal) || normLocal.includes(normDb);
          });
          if (matched && matched.content) {
            const hasTestingFields = matched.content.testing && Array.isArray(matched.content.testing.fields) && matched.content.testing.fields.length > 0;
            const validTesting = hasTestingFields
              ? matched.content.testing
              : (staticData.testing || matched.content.testing || {});

            setAutoData((prev) => ({
              ...prev,
              ...matched.content,
              testing: validTesting,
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
    const data = getFacultyByDepartment("BE - Mechanical Engineering");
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

  return (
    <div>
      <div className="navbar-section-wrapper">
        <Navbar />
        {/* <Section/> */}
      </div>

      <div className="auto-container">
        <div className="auto-banner-container">
          <img src={autoData.image && autoData.image.trim() !== "" && autoData.image.toLowerCase() !== "n/a" ? (autoData.image.startsWith('http') ? autoData.image : (autoData.image.startsWith('/uploads') || autoData.image.startsWith('uploads') ? `${API_URL}${autoData.image.startsWith('/') ? '' : '/'}${autoData.image}` : (autoData.image.startsWith('/assets') || autoData.image.startsWith('assets') ? autoData.image : Deptimg))) : Deptimg} alt="Department Banner" className="auto-banner" />
          <div className="overlay"></div>
          <h1 className="auto-header">{autoData["dept-name"]}</h1>
        </div>

        <nav className="auto-navbar">
          {NAV_ITEMS.filter(item => !(autoData.disabled_tabs || []).includes(item)).map((item) => (
            <button
              key={item}
              className={activeSection === item ? "active" : ""}
              onClick={() => setActiveSection(item)}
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
                        autoData.mission.map((point, index) => (
                          <li key={index}>{point}</li>
                        ))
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

                {selectedLab !== null && autoData.labs[selectedLab] && (
                  <div className="lab-detail">
                    <h3>{autoData.labs[selectedLab].topic}</h3>

                    {/* Render Lab Image or Slideshow */}
                    <LabImageSlider
                      lab={autoData.labs[selectedLab]}
                      fallbackImage={Deptimg}
                    />

                    {/* Render Lab Details */}
                    {Array.isArray(autoData.labs[selectedLab].detail) ? (
                      autoData.labs[selectedLab].detail.map((item, index) => {
                        if (item.startsWith("* ")) {
                          return <h2 key={index}>{item.substring(2)}</h2>;
                        } else if (item.startsWith("- ")) {
                          return <li key={index}>{item.substring(2)}</li>;
                        } else {
                          return <p key={index}>{item}</p>;
                        }
                      })
                    ) : (
                      <p dangerouslySetInnerHTML={{ __html: autoData.labs[selectedLab].detail }}></p>
                    )}

                    {/* Render Software Table Only If Software Exists */}
                    {/* Render Software Table Only If Software Exists */}
                    {autoData.labs[selectedLab].table &&
                      autoData.labs[selectedLab].table.length > 0 ? (
                      <table className="lab-table">
                        <thead>
                          <tr>
                            <th>S.No</th>
                            <th>Name of the Software</th>
                            <th>Version</th>
                            <th>Users</th>
                          </tr>
                        </thead>
                        <tbody>
                          {autoData.labs[selectedLab].table.map(
                            (table, index) => (
                              <tr key={index}>
                                <td>{table.s_no}</td>
                                <td>{table.name}</td>
                                <td>{table.version}</td>
                                <td>{table.users}</td>
                              </tr>
                            )
                          )}
                        </tbody>
                      </table>
                    ) : (
                      <div></div>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}

          {activeSection === "Faculty" && (
            <div>
              <h2>Faculty Members</h2>
              <DbFacultySection deptName="MECH" />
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

          {activeSection === "Patents" && autoData.patents && (
            <div className="patents-container">
              <h2>Patents</h2>

              <table className="patent-table">
                <thead>
                  <tr>
                    <th>S.No</th>
                    <th>Title</th>
                    <th>Name of the Inventors / Department</th>
                    <th>Patent No</th>
                  </tr>
                </thead>
                <tbody>
                  {(autoData.patents.details || []).map((patent, index) => {
                    const students = Array.isArray(patent.students_involved)
                      ? patent.students_involved.join(", ")
                      : (patent.students_involved || patent.Students || patent.Name || "");
                    const title = patent.title || patent.Title || "";
                    const status = patent.status || patent.Status || patent["Patent No"] || "";

                    return (
                      <tr key={index}>
                        <td>{index + 1}</td>
                        <td>{title}</td>
                        <td>{students}</td>
                        <td>{status}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>

              <h2>Patents Journals</h2>

              <table className="patent-table">
                <thead>
                  <tr>
                    <th>S.No</th>
                    <th>Title</th>
                    <th>Students Involved</th>
                    <th>Project Guide</th>
                    <th>Patent Journal No</th>
                  </tr>
                </thead>
                <tbody>
                  {autoData.patent_journals.details.map(
                    (patent_journals, index) => (
                      <tr key={index}>
                        <td>{index + 1}</td>
                        <td>{patent_journals.title}</td>
                        <td>{patent_journals.students_involved.join(", ")}</td>
                        <td>{patent_journals.faculty}</td>
                        <td>{patent_journals.status}</td>
                      </tr>
                    )
                  )}
                </tbody>
              </table>
            </div>
          )}

          {activeSection === "Testing/Consultancy" && autoData.testing && (
            <div className="library-container">
              <h2>{autoData.testing.category || "Testing"}</h2>
              <p className="library-description">
                {autoData.testing.description && autoData.testing.description !== "Testing and consultancy details are provided below."
                  ? autoData.testing.description
                  : "The Testing and consultancy facilities available in the department are"}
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
            </div>
          )}
        </div>
      </div>

      <Slider />
      <Footer />
    </div>
  );
};

export default Mech;

