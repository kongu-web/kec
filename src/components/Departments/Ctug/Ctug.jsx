import React, { useState, useEffect } from "react";
import Navbar from "../../HomePage/navbar/Navbar";
import Footer from "../../HomePage/Footer/Footer";
import "../Deptstyle.css";
import staticData from "./ct-ug.json";
import Slider from "./Slider";
import Deptimg from "../../../assets/images/Department Banner/ctug.webp";
import Depthomeimg from "../../../assets/images/Department Banner/Depthomeimg.webp";

const API_URL = process.env.REACT_APP_API_URL || (typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') ? 'http://localhost:8000' : 'https://admin-backend-5wj7.onrender.com');

const NAV_ITEMS = [
  "Home",
  "Highlights",
  "Laboratories",
  "Faculty",
  "Library",
  // "Patents",
  // "Testing/Consultancy",
  // "R&D (Academic)",
  // "R&D (Activities)",
];

const Ctug = () => {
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
            const cleanLocalName = "csd, is, ss".toLowerCase();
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
    fetch(`${API_URL}/kec/departments/faculty/BSc - CSD, IS, SS`)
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
                  <div className="stat-label">Programmes Offered</div>
                  <div className="stat-value">{autoData.prog_offr ? autoData.prog_offr.join(", ") : "N/A"}</div>
                </div>
                <div className="dept-stat-card">
                  <div className="stat-label">B.Sc CSD Intake</div>
                  <div className="stat-value">{autoData.csd || "N/A"}</div>
                </div>
                <div className="dept-stat-card">
                  <div className="stat-label">B.Sc IS Intake</div>
                  <div className="stat-value">{autoData.is || "N/A"}</div>
                </div>
                <div className="dept-stat-card">
                  <div className="stat-label">B.Sc SS Intake</div>
                  <div className="stat-value">{autoData.ss || "N/A"}</div>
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
              {["objective", "po"].map((key) => (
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
              <br />
              <h2>B.Sc - Computer Systems and Design</h2>
              <p>{autoData.csddesc}</p>
              {["csd-peo", "csd-pso"].map((key) => (
                <div
                  key={key}
                  className={`dropdown-section ${dropdowns[key] ? "active" : ""
                    }`}
                >
                  <button onClick={() => toggleDropdown(key)}>
                    {key.toUpperCase().replace("-", " ")}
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
              <br />
              <h2>B.Sc - Information Systems</h2>
              <p>{autoData.isdesc}</p>
              {["is-peo", "is-pso"].map((key) => (
                <div
                  key={key}
                  className={`dropdown-section ${dropdowns[key] ? "active" : ""
                    }`}
                >
                  <button onClick={() => toggleDropdown(key)}>
                    {key.toUpperCase().replace("-", " ")}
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
              <br />
              <h2>B.Sc - Software Systems</h2>
              <p>{autoData.ssdesc}</p>
              {["ss-peo", "ss-pso"].map((key) => (
                <div
                  key={key}
                  className={`dropdown-section ${dropdowns[key] ? "active" : ""
                    }`}
                >
                  <button onClick={() => toggleDropdown(key)}>
                    {key.toUpperCase().replace("-", " ")}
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
              <h2>Highlights</h2>
              <ul className="highlights-list">
                {Object.entries(autoData.highlights || {}).map(
                  ([category, details], index) =>
                    details === true || details === "" ? (
                      <li key={index}>{category.replace(/_/g, " ")}</li>
                    ) : null
                )}
              </ul>

              <table className="highlights-table">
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

              {autoData.milestones && (
                <>
                  <h2>Milestones</h2>
                  <div className="milestone-container">
                    {autoData.milestones.map((milestone, index) => (
                      <div key={index} className="milestone">
                        <div className="milestone-year">{milestone.year}</div>
                        <div className="milestone-events">
                          {Array.isArray(milestone.events) ? (
                            <ul>
                              {milestone.events.map((event, idx) => (
                                <li key={idx}>{event}</li>
                              ))}
                            </ul>
                          ) : (
                            <p>{milestone.event}</p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}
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

                {selectedLab !== null && (
                  <div className="lab-detail">
                    <h3>{autoData.labs[selectedLab].topic}</h3>
                    <img
                      src={autoData.labs[selectedLab].image}
                      alt={autoData.labs[selectedLab].topic}
                    />
                    {Array.isArray(autoData.labs[selectedLab].detail) ? (
                      autoData.labs[selectedLab].detail.map((item, index) => {
                        if (typeof item === 'string') {
                          if (item.startsWith("* ")) {
                            return <h2 key={index}>{item.substring(2)}</h2>;
                          } else if (item.startsWith("- ")) {
                            return <li key={index}>{item.substring(2)}</li>;
                          }
                        }
                        return <p key={index}>{item}</p>;
                      })
                    ) : (
                      <p dangerouslySetInnerHTML={{ __html: autoData.labs[selectedLab].detail }}></p>
                    )}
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
                {facultyData.map((faculty, index) => (
                  <div
                    key={index}
                    className="civil-faculty-card"
                    onClick={() => window.open(faculty.profileLink, "_blank")}
                  >
                    <div className="faculty-photo">
                      <img
                        src={faculty.image}
                        alt={faculty.name} loading="lazy"
                      />
                    </div>

                    <div className="faculty-info">
                      <h4>{faculty.name}</h4>
                      <p>{faculty.designation}</p>
                    </div>
                  </div>
                ))}
              </div>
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
        </div>
      </div>

      <Slider />
      <Footer />
    </div>
  );
};

export default Ctug;

