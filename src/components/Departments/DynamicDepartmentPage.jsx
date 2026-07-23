import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../HomePage/navbar/Navbar";
import Footer from "../HomePage/Footer/Footer";
import "./Deptstyle.css";
import Deptimg from "../../assets/images/Department Banner/auto.webp";
import Depthomeimg from "../../assets/images/Department Banner/auto_home.webp";

const API_URL = process.env.REACT_APP_API_URL || (typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') ? 'http://localhost:8000' : 'https://admin-backend-5wj7.onrender.com');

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

const getSlug = (name) => {
  if (!name) return "";
  return name
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
};

const DynamicDepartmentPage = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [deptData, setDeptData] = useState(null);
  const [facultyData, setFacultyData] = useState([]);
  const [activeSection, setActiveSection] = useState("Home");
  const [selectedLab, setSelectedLab] = useState(0);
  const [loading, setLoading] = useState(true);

  const [dropdowns, setDropdowns] = useState({
    vision: false,
    mission: false,
    po: false,
    pso: false,
    peo: false
  });

  const toggleDropdown = (section) => {
    setDropdowns((prevState) => ({
      ...prevState,
      [section]: !prevState[section],
    }));
  };

  useEffect(() => {
    setLoading(true);
    fetch(`${API_URL}/kec/departments`)
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          const matched = data.find((d) => getSlug(d.name) === slug);
          if (matched) {
            setDeptData(matched);
            // Fetch faculty using matched database department name
            fetch(`${API_URL}/kec/departments/faculty/${matched.name}`)
              .then((response) => response.json())
              .then((facRes) => {
                const formatted = facRes.map((row) => {
                  let img = row.image_url || "";
                  if (img) {
                    if (img.startsWith("http://localhost:8000") || img.startsWith("http://127.0.0.1:8000")) {
                      img = `${API_URL}${img.replace(/^http:\/\/(localhost|127\.0\.0\.1):8000/, "")}`;
                    } else if (img.startsWith("/assets/")) {
                      img = img;
                    } else if (!img.startsWith("http")) {
                      img = `${API_URL}${img.startsWith("/") ? "" : "/"}${img}`;
                    }
                  }
                  return {
                    image: img,
                    name: row.name,
                    designation: row.designation,
                    profileLink: row.profile_link || "",
                  };
                });
                setFacultyData(formatted);
              })
              .catch((err) => console.error("Error fetching faculty:", err));
          }
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching department:", err);
        setLoading(false);
      });
  }, [slug]);

  // Redirect to R&D sections if active
  useEffect(() => {
    const content = deptData?.content;
    if (content?.rnd) {
      if (activeSection === "R&D (Academic)" && content.rnd.academic) {
        window.location.href = content.rnd.academic;
      }
      if (activeSection === "R&D (Activities)" && content.rnd.activities) {
        window.location.href = content.rnd.activities;
      }
    }
  }, [activeSection, deptData]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-slate-50">
        <div className="text-center">
          <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Loading Department...</p>
        </div>
      </div>
    );
  }

  if (!deptData) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-slate-50 text-slate-600 p-4">
        <h2 className="text-xl font-bold">Department Not Found</h2>
        <button 
          onClick={() => navigate('/')} 
          className="mt-4 px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-all"
        >
          Return Home
        </button>
      </div>
    );
  }

  const content = deptData.content || {};

  return (
    <div>
      <div className="navbar-section-wrapper">
        <Navbar />
      </div>

      <div className="auto-container">
        {/* Banner Section */}
        <div className="auto-banner-container">
          <img 
            src={content.image && content.image.trim() !== "" && content.image.toLowerCase() !== "n/a" ? (content.image.startsWith('http') ? content.image : (content.image.startsWith('/uploads') || content.image.startsWith('uploads') ? `${API_URL}${content.image.startsWith('/') ? '' : '/'}${content.image}` : (content.image.startsWith('/assets') || content.image.startsWith('assets') ? content.image : Deptimg))) : Deptimg} 
            alt="Department Banner" 
            className="auto-banner" 
          />
          <div className="overlay"></div>
          <h1 className="auto-header">{deptData.name}</h1>
        </div>

        {/* Tab Menu Navigation */}
        <nav className="auto-navbar">
          {NAV_ITEMS.filter(item => !(content.disabled_tabs || []).includes(item)).map((item) => (
            <button
              key={item}
              className={activeSection === item ? "active" : ""}
              onClick={() => setActiveSection(item)}
            >
              {item}
            </button>
          ))}
        </nav>

        {/* Section Contents */}
        <div className="auto-content">
          {activeSection === "Home" && (
            <div className="auto-content animate-fade-in">
              <div className="about-section">
                <div className="about-text">
                  <h2 className="about-title">About the Department</h2>
                  <div className="about-underline"></div>
                  <p>
                    {content.about || "Content is being updated. Please check back soon."}
                  </p>
                </div>
                <div className="about-image">
                  <img src={Depthomeimg} alt="About the Department" />
                </div>
              </div>

              <h2>Department Details</h2>
              <div className="dept-stats-grid">
                <div className="dept-stat-card">
                  <div className="stat-label">Head of Department</div>
                  <div className="stat-value">{content.hod_name || "N/A"}</div>
                </div>
                <div className="dept-stat-card">
                  <div className="stat-label">Total Intake</div>
                  <div className="stat-value">{content.intake || "N/A"}</div>
                </div>
              </div>

              {/* Vision & Mission Sections */}
              <div className="vision-mission-grid">
                <div className="vm-card">
                  <h3 className="vm-title">Vision</h3>
                  <div className="vm-content">
                    <ul>
                      {Array.isArray(content.vision) ? (
                        content.vision.map((point, index) => (
                          <li key={index}>{point}</li>
                        ))
                      ) : (
                        <li>{content.vision || "N/A"}</li>
                      )}
                    </ul>
                  </div>
                </div>
                <div className="vm-card">
                  <h3 className="vm-title">Mission</h3>
                  <div className="vm-content">
                    <ul>
                      {Array.isArray(content.mission) ? (
                        content.mission.map((point, index) => (
                          <li key={index}>{point}</li>
                        ))
                      ) : (
                        <li>{content.mission || "N/A"}</li>
                      )}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Outcomes Accordions */}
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
                      {Array.isArray(content[key]) && content[key].filter(x => x && x.trim() !== "").length > 0 ? (
                        content[key].filter(x => x && x.trim() !== "").map((point, index) => (
                          <li key={index}>{point}</li>
                        ))
                      ) : (
                        <li>{(!Array.isArray(content[key]) && content[key]) || "N/A"}</li>
                      )}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeSection === "Highlights" && (
            <div className="highlights-content animate-fade-in">
              <h2>Department Highlights</h2>
              {content.highlights && content.highlights.length > 0 ? (
                <ul className="highlights-list" style={{ marginTop: "2rem" }}>
                  {content.highlights.map((hl, index) => (
                    <li key={index}>{hl}</li>
                  ))}
                </ul>
              ) : (
                <p className="no-data-msg">No highlights available currently.</p>
              )}

              {/* Department Milestones */}
              <div className="milestones-section" style={{ marginTop: "3rem" }}>
                <h3 className="milestones-title">Department Milestones</h3>
                <div className="milestones-grid">
                  {(content.milestones || []).map((m, index) => (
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
              {content.labs && content.labs.length > 0 ? (
                <div className="lab-wrapper">
                  <div className="lab-list">
                    {content.labs.map((lab, index) => (
                      <div
                        key={index}
                        className={`lab-card ${selectedLab === index ? "active" : ""}`}
                        onClick={() => setSelectedLab(index)}
                      >
                        {lab.topic || lab.name}
                      </div>
                    ))}
                  </div>

                  {selectedLab !== null && content.labs[selectedLab] && (
                    <div className="lab-detail">
                      <h3>{content.labs[selectedLab].topic || content.labs[selectedLab].name}</h3>
                      {content.labs[selectedLab].image && (
                        <img
                          src={
                            content.labs[selectedLab].image.startsWith("http") || content.labs[selectedLab].image.startsWith("/assets")
                              ? content.labs[selectedLab].image
                              : `${API_URL}${content.labs[selectedLab].image.startsWith('/') ? '' : '/'}${content.labs[selectedLab].image}`
                          }
                          alt={content.labs[selectedLab].topic || content.labs[selectedLab].name}
                        />
                      )}
                      <p dangerouslySetInnerHTML={{ __html: content.labs[selectedLab].detail || content.labs[selectedLab].description }}></p>
                    </div>
                  )}
                </div>
              ) : (
                <p className="no-data-msg">No laboratory information has been added yet.</p>
              )}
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
            <div className="library-container animate-fade-in">
              <h2>Department Library</h2>
              {content.library ? (
                <>
                  <p className="library-description">
                    {content.library.description || "Comprehensive collection of books, journals, and digital learning resources."}
                  </p>

                  <table className="library-table">
                    <tbody>
                      <tr>
                        <td className="library-key">Volumes of Books</td>
                        <td className="library-value">{content.library.books || "0"}</td>
                      </tr>
                      <tr>
                        <td className="library-key">National Journals</td>
                        <td className="library-value">{content.library.journals || "0"}</td>
                      </tr>
                      {content.library.area && (
                        <tr>
                          <td className="library-key">Total Floor Area</td>
                          <td className="library-value">{content.library.area}</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </>
              ) : (
                <p className="no-data-msg">Library information is currently unavailable.</p>
              )}
            </div>
          )}

          {activeSection === "Patents" && (
            <div className="patents-container animate-fade-in">
              <h2>Patents</h2>
              {content.patents && content.patents.details && content.patents.details.length > 0 ? (
                <table className="patent-table">
                  <thead>
                    <tr>
                      <th>Title</th>
                      <th>Students Involved</th>
                      <th>Faculty</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {content.patents.details.map((patent, index) => (
                      <tr key={index}>
                        <td>{patent.title}</td>
                        <td>{patent.students_involved}</td>
                        <td>{patent.faculty}</td>
                        <td>{patent.status || 'Published'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <p className="no-data-msg">No patent publications are available currently.</p>
              )}
            </div>
          )}

          {activeSection === "Testing/Consultancy" && (
            <div className="library-container animate-fade-in">
              <h2>Testing & Consultancy</h2>
              {content.testing ? (
                <>
                  <p className="library-description">
                    {content.testing.description || "Testing and consultancy details are provided below."}
                  </p>
                  {content.testing.details && content.testing.details.length > 0 && (
                    <table className="library-table">
                      <thead>
                        <tr style={{ background: '#f8fafc' }}>
                          <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: '700', fontSize: '0.85rem', color: '#475569' }}>Activity / Equipment</th>
                          <th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: '700', fontSize: '0.85rem', color: '#475569' }}>Charges</th>
                        </tr>
                      </thead>
                      <tbody>
                        {content.testing.details.map((item, index) => (
                          <tr key={index}>
                            <td className="library-key">{item.equipment || item.activity}</td>
                            <td className="library-value" style={{ fontWeight: '700', color: '#0f172a' }}>{item.charges || item.value}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </>
              ) : (
                <p className="no-data-msg">Testing and consultancy data is not configured.</p>
              )}
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default DynamicDepartmentPage;
