import React, { useState, useEffect } from "react";
import Navbar from "../../HomePage/navbar/Navbar";
import Footer from "../../HomePage/Footer/Footer";
import "../Deptstyle.css";
import staticData from "./Auto.json";
import Slider from "./Slider";
import DbFacultySection from "../DbFacultySection";
import Deptimg from "../../../assets/images/Department Banner/auto.webp";
import Depthomeimg from "../../../assets/images/Department Banner/auto_home.webp";

const API_URL = process.env.REACT_APP_API_URL || (typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') ? 'http://localhost:8000' : 'https://admin-backend-5wj7.onrender.com');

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
  const [activeSection, setActiveSection] = useState("Home");
  const [selectedLab, setSelectedLab] = useState(0);
  const [facultyData, setFacultyData] = useState([]);

  const [dropdowns, setDropdowns] = useState({
    vision: false,
    mission: false,
    po: false,
    pso: false,
    peo: false
  });

  useEffect(() => {
    fetch(`${API_URL}/kec/departments/faculty/BE - Automobile Engineering`)
      .then((response) => response.json())
      .then((data) => {
        const formattedData = data.map((row) => ({
          image: (() => {
          let img = row.image_url || "";
          if (img) {
            if (img.startsWith("http://localhost:8000") || img.startsWith("http://127.0.0.1:8000")) {
              return `${API_URL}${img.replace(/^http:\/\/(localhost|127\.0\.0\.1):8000/, "")}`;
            } else if (img.startsWith("http")) {
              return img;
            } else if (img.startsWith("/assets/")) {
              return img;
            } else {
              return `${API_URL}${img.startsWith("/") ? "" : "/"}${img}`;
            }
          }
          return "";
        })(),
          name: row.name,
          designation: row.designation,
          profileLink: row.profile_link || "",
        }));
        setFacultyData(formattedData);
      })
      .catch((error) => console.error("Error fetching faculty:", error));
  }, []);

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
            const cleanLocalName = "automobile engineering".toLowerCase();
            const normDb = normalizeStr(cleanDbName);
            const normLocal = normalizeStr(cleanLocalName);
            return normDb.includes(normLocal) || normLocal.includes(normDb);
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
          <img 
            src={autoData.image && autoData.image.trim() !== "" && autoData.image.toLowerCase() !== "n/a" ? (autoData.image.startsWith('http') ? autoData.image : (autoData.image.startsWith('/uploads') || autoData.image.startsWith('uploads') ? `${API_URL}${autoData.image.startsWith('/') ? '' : '/'}${autoData.image}` : (autoData.image.startsWith('/assets') || autoData.image.startsWith('assets') ? autoData.image : Deptimg))) : Deptimg} 
            alt="Department Banner" 
            className="auto-banner" 
          />
          <div className="overlay"></div>
          <h1 className="auto-header">{autoData["dept-name"] || "BE - Automobile Engineering"}</h1>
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
                    {autoData.about || "Automobile Engineering is a branch of engineering that focuses on the design, development, manufacturing, and maintenance of automobiles. It integrates elements of mechanical, electrical, electronic, software, and safety engineering to create efficient and high-performance vehicles."}
                  </p>
                </div>
                <div className="about-image">
                  <img src={Depthomeimg} alt="Automobile Engineering" />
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

            </div>
          )}

          {activeSection === "Highlights" && (
            <div className="highlights-content">
              <h2>Department Highlights</h2>
              <Slider />

              {/* Highlights List & Table */}
              <ul className="highlights-list" style={{ marginTop: "2rem" }}>
                {Object.entries(autoData.highlights || {}).map(
                  ([category, details], index) =>
                    details === true || details === "" ? (
                      <li key={index}>{category.replace(/_/g, " ")}</li>
                    ) : null
                )}
              </ul>

              <table className="highlights-table" style={{ marginTop: "1.5rem", width: "100%" }}>
                <thead>
                  <tr>
                    <th>Category</th>
                    <th>Details</th>
                  </tr>
                </thead>
                <tbody>
                  {Object.entries(autoData.highlights || {}).map(
                    ([category, details], index) =>
                      details !== true && details !== "" ? (
                        <tr key={index}>
                          <td>{category.replace(/_/g, " ")}</td>
                          <td>
                            {Array.isArray(details)
                              ? details.join(", ")
                              : details}
                          </td>
                        </tr>
                      ) : null
                  )}
                </tbody>
              </table>

              {/* Department Milestones Section */}
              <div className="milestones-section" style={{ marginTop: "3rem" }}>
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

          {activeSection === "Laboratories" && (
            <div>
              <h2>Laboratories</h2>
              <div className="lab-wrapper">
                <div className="lab-list">
                  {(autoData.labs || []).map((lab, index) => (
                    <div
                      key={index}
                      className={`lab-card ${selectedLab === index ? "active" : ""}`}
                      onClick={() => setSelectedLab(index)}
                    >
                      {lab.topic}
                    </div>
                  ))}
                </div>

                {selectedLab !== null && autoData.labs && autoData.labs[selectedLab] && (
                  <div className="lab-detail">
                    <h3>{autoData.labs[selectedLab].topic}</h3>
                    {autoData.labs[selectedLab].image && (
                      <img
                        src={
                          autoData.labs[selectedLab].image.startsWith("http") || autoData.labs[selectedLab].image.startsWith("/assets")
                            ? autoData.labs[selectedLab].image
                            : `${API_URL}${autoData.labs[selectedLab].image.startsWith('/') ? '' : '/'}${autoData.labs[selectedLab].image}`
                        }
                        alt={autoData.labs[selectedLab].topic}
                      />
                    )}
                    <p dangerouslySetInnerHTML={{ __html: autoData.labs[selectedLab].detail }}></p>
                  </div>
                )}
              </div>
            </div>
          )}

          {activeSection === "Faculty" && (
            <div>
              <h2>Faculty Members</h2>
              {facultyData.length > 0 && (
                <h3>
                  <strong>Total Faculty Members: {facultyData.length}</strong>
                </h3>
              )}

              <div className="auto-faculty-container">
                {facultyData.map((faculty, index) => {
                  const imageUrl = faculty.image
                    ? faculty.image.startsWith("http")
                      ? faculty.image
                      : `${API_URL}${faculty.image.startsWith('/') ? '' : '/'}${faculty.image}`
                    : null;

                  return (
                    <div
                      key={index}
                      className="civil-faculty-card"
                      onClick={() => faculty.profileLink && window.open(faculty.profileLink, "_blank")}
                      style={{ cursor: faculty.profileLink ? "pointer" : "default" }}
                    >
                      <div className="faculty-photo">
                        {imageUrl ? (
                          <img src={imageUrl} alt={faculty.name} loading="lazy" />
                        ) : (
                          <div
                            style={{
                              width: "100%",
                              height: "100%",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              background: "#e0e7ff",
                              color: "#4f46e5",
                              fontSize: "2rem",
                              fontWeight: "bold",
                            }}
                          >
                            {faculty.name ? faculty.name.charAt(0).toUpperCase() : "F"}
                          </div>
                        )}
                      </div>
                      <div className="faculty-info">
                        <h4>{faculty.name}</h4>
                        <p>{faculty.designation}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeSection === "Library" && (
            <div className="library-container">
              <h2>
                {autoData.library?.name && autoData.library.name.includes("(") ? (
                  <>
                    {autoData.library.name.split("(")[0]}
                    <span className="title-bracket">
                      ({autoData.library.name.split("(")[1]}
                    </span>
                  </>
                ) : (
                  autoData.library?.name || "Department Library"
                )}
              </h2>
              <p className="library-description">
                {autoData.library?.description || "Comprehensive collection of books, journals, and digital learning resources."}
              </p>

              {autoData.library?.details && Object.keys(autoData.library.details).length > 0 && (
                <table className="library-table">
                  <tbody>
                    {Object.entries(autoData.library.details).map(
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
              )}
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Auto;
