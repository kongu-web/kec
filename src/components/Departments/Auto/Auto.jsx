import React, { useState, useEffect } from "react";
import Navbar from "../../HomePage/navbar/Navbar";
import Footer from "../../HomePage/Footer/Footer";
import "../Deptstyle.css";
import staticData from "./Auto.json";
import Slider from "./Slider";
import Deptimg from "../../../assets/images/Department Banner/auto.webp";
import Depthomeimg from "../../../assets/images/Department Banner/auto_home.webp";

const API_URL = process.env.REACT_APP_API_URL || 'https://admin-backend-5wj7.onrender.com';

const NAV_ITEMS = [
  "Home",
  "Highlights",
  "Laboratories",
  "Faculty",
  "Library",
  "R&D (Academic)",
  "R&D (Activities)",
];

const Auto = () => {
  const [autoData, setAutoData] = useState(staticData);
  const [facultyData, setFacultyData] = useState([]);
  const [activeSection, setActiveSection] = useState("Home");
  const [selectedLab, setSelectedLab] = useState(0);

  const [dropdowns, setDropdowns] = useState({
    vision: false,
    mission: false,
    po: false,
    pso: false,
  });

  useEffect(() => {
    fetch(`${API_URL}/kec/departments`)
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          const matched = data.find((d) => {
            const cleanDbName = d.name
              .replace(/^(B\.E|B\.Tech|M\.E|M\.Tech|BE|ME|BSc|MSc|Master of Business Administration \(MBA\)|Master of Computer Applications \(MCA\))\s*-?\s*/i, "")
              .trim()
              .toLowerCase();
            const cleanLocalName = "automobile engineering".toLowerCase();
            return cleanDbName.includes(cleanLocalName) || cleanLocalName.includes(cleanDbName);
          });
          if (matched && matched.content) {
            setAutoData((prev) => ({
              ...prev,
              ...matched.content,
              hod_name: matched.content.hod_name || matched.content.hodName || prev.hod_name,
              intake: matched.content.intake !== undefined && matched.content.intake !== null ? matched.content.intake : prev.intake,
              about: (matched.content.about && matched.content.about.trim() !== "" && matched.content.about.toLowerCase() !== "n/a") ? matched.content.about : prev.about,
              po: matched.content.po && matched.content.po.length > 0 ? matched.content.po : (staticData.po || []),
              pso: matched.content.pso && matched.content.pso.length > 0 ? matched.content.pso : (staticData.pso || []),
              peo: matched.content.peo && matched.content.peo.length > 0 ? matched.content.peo : (staticData.peo || []),
              milestones: matched.content.milestones && matched.content.milestones.length > 0 
                ? matched.content.milestones 
                : (staticData.milestones || []),
              labs: matched.content.labs && matched.content.labs.length > 0 ? matched.content.labs : (staticData.labs || []),
              faculty: matched.content.faculty || []
            }));
          }
        }
      })
      .catch((err) => console.error("Error fetching department details:", err));
  }, []);

  const toggleDropdown = (section) => {
    setDropdowns((prevState) => ({
      ...prevState,
      [section]: !prevState[section],
    }));
  };

  useEffect(() => {
    fetch(`${API_URL}/kec/departments/faculty/BE - Automobile Engineering`)
      .then((response) => response.json())
      .then((data) => {
        const formattedData = data.map((row) => ({
          image: row.image_url ? `${API_URL}${row.image_url}` : "",
          name: row.name,
          designation: row.designation,
          profileLink: row.profile_link || "",
        }));
        setFacultyData(formattedData);
      })
      .catch((error) => console.error("Error fetching faculty:", error));
  }, []);

  // Redirect to R&D sections
  useEffect(() => {
    if (activeSection === "R&D (Academic)" && autoData.rnd?.academic) {
      window.location.href = autoData.rnd.academic;
    }
    if (activeSection === "R&D (Activities)" && autoData.rnd?.activities) {
      window.location.href = autoData.rnd.activities;
    }
  }, [activeSection, autoData.rnd]);

  return (
    <div>
      <div className="navbar-section-wrapper">
        <Navbar />
      </div>

      <div className="auto-container">
        <div className="auto-banner-container">
          <img src={autoData.image && autoData.image.trim() !== "" && autoData.image.toLowerCase() !== "n/a" ? (autoData.image.startsWith('http') ? autoData.image : (autoData.image.startsWith('/uploads') || autoData.image.startsWith('uploads') ? `${API_URL}${autoData.image.startsWith('/') ? '' : '/'}${autoData.image}` : (autoData.image.startsWith('/assets') || autoData.image.startsWith('assets') ? autoData.image : Deptimg))) : Deptimg} alt="Department Banner" className="auto-banner" />
          <div className="overlay"></div>
          <h1 className="auto-header">{autoData["dept-name"] || "BE - Automobile Engineering"}</h1>
        </div>

        <nav className="auto-navbar">
          {NAV_ITEMS.map((item) => (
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
          {activeSection === "Home" && (
            <div>
              <div className="auto-dept-overview">
                <p className="auto-text">{autoData.about || "Automobile Engineering is a branch of engineering that focuses on the design, development, manufacturing, and maintenance of automobiles."}</p>
                <div className="dept-home-image-container">
                  <img src={Depthomeimg} alt="Automobile Engineering Lab" className="dept-home-image" />
                </div>
              </div>

              <h2 className="section-title">Department Details</h2>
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
                  className={`dropdown-section ${dropdowns[key] ? "active" : ""}`}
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

              {/* Department Milestones Section */}
              <div className="milestones-section">
                <h3 className="milestones-title">Department Milestones</h3>
                <div className="milestones-grid">
                  {(autoData.milestones || []).map((m, index) => (
                    <div key={index} className="milestone-card">
                      <div className="milestone-year">{m.year}</div>
                      {Array.isArray(m.events) ? (
                        m.events.map((e, i) => (
                          <p key={i} className="milestone-event">{e}</p>
                        ))
                      ) : (
                        <p className="milestone-event">{m.event || m.events}</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeSection === "Highlights" && (
            <div className="highlights-content">
              <h2 className="section-title">Department Highlights</h2>
              <Slider />
            </div>
          )}

          {activeSection === "Laboratories" && (
            <div className="labs-container">
              <h2 className="section-title">Laboratories</h2>
              <div className="labs-grid">
                <div className="labs-sidebar">
                  {(autoData.labs || []).map((lab, index) => (
                    <button
                      key={index}
                      className={`lab-tab ${selectedLab === index ? "active" : ""}`}
                      onClick={() => setSelectedLab(index)}
                    >
                      {lab.topic}
                    </button>
                  ))}
                </div>
                <div className="lab-details">
                  {autoData.labs && autoData.labs[selectedLab] && (
                    <div>
                      <h3>{autoData.labs[selectedLab].topic}</h3>
                      <div dangerouslySetInnerHTML={{ __html: autoData.labs[selectedLab].detail }} />
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {activeSection === "Faculty" && (
            <div className="faculty-content">
              <h2 className="section-title">Faculty Details</h2>
              <div className="faculty-grid">
                {facultyData.map((faculty, index) => (
                  <div key={index} className="faculty-card">
                    {faculty.image && <img src={faculty.image} alt={faculty.name} className="faculty-img" />}
                    <h3>{faculty.name}</h3>
                    <p>{faculty.designation}</p>
                    {faculty.profileLink && (
                      <a href={faculty.profileLink} target="_blank" rel="noopener noreferrer">View Profile</a>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeSection === "Library" && (
            <div className="library-content">
              <h2 className="section-title">Department Library</h2>
              <p>{autoData.library?.description || "Comprehensive collection of books, journals, and digital learning resources."}</p>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Auto;
