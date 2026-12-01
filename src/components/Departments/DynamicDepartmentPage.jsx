import DeptExploreSection from "./DeptExplore/DeptExploreSection";
import React, { useState, useEffect } from "react";
import { renderBulletList, hasPoints, formatLibraryContent , renderLabDetail } from "../../utils/deptFormatting";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../HomePage/navbar/Navbar";
import Footer from "../HomePage/Footer/Footer";
import DbFacultySection from "./DbFacultySection";
import { getFacultyByDepartment, formatFacultyName } from "../../utils/facultyHelper";
import { getFormattedImageUrl } from "../../utils/imageHelper";
import "./Deptstyle.css";
import Deptimg from "../../assets/images/Department Banner/auto.webp";
import Depthomeimg from "../../assets/images/Department Banner/auto_home.webp";

import DeptHighlightsSection from "./DeptHighlightsSection";
import LabImageSlider from "./LabImageSlider";

const API_URL = ((typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')) ? 'http://localhost:8000' : (process.env.REACT_APP_API_URL || 'https://api.kongu.edu'));

const NAV_ITEMS = [
  "Home",
  "Activities",
  "Milestones",
  "Highlights",
  "Laboratories",
  "Faculty",
  "Library",
  "Patents",
  "Testing/Consultancy",
  "R&D (Academic)",
  "R&D (Activities)",
];

const normalizeDeptSlug = (str) => {
  if (!str) return "";
  return str
    .toLowerCase()
    .replace(/^(b\.e|b\.tech|m\.e|m\.tech|be|me|bsc|msc|master of business administration \(mba\)|master of computer applications \(mca\))\s*-?\s*/i, "")
    .replace(/&/g, "and")
    .replace(/\+/g, "and")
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
    const staticFac = getFacultyByDepartment(slug);
    setFacultyData(staticFac);

    fetch(`${API_URL}/kec/departments`)
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          const normSlug = normalizeDeptSlug(slug);
          const rawSlug = (slug || "").toLowerCase().trim();

          const matched = data.find((d) => {
            if (!d) return false;
            if (String(d.id) === rawSlug) return true;
            const dNorm = normalizeDeptSlug(d.name);
            const dRaw = (d.name || "").toLowerCase().trim().replace(/[^a-z0-9]/g, "-");
            return dNorm === normSlug || dRaw === rawSlug || dNorm === rawSlug || dRaw === normSlug || dNorm.includes(normSlug) || normSlug.includes(dNorm);
          });

          if (matched) {
            setDeptData(matched);
            const fac = getFacultyByDepartment(matched.name);
            if (fac && fac.length > 0) {
              setFacultyData(fac);
            }
          }
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching department:", err);
        setLoading(false);
      });
  }, [slug]);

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
        <div className="auto-banner-container">
          <img 
            src={getFormattedImageUrl(content.image, Deptimg)} 
            alt="Department Banner" 
            className="auto-banner"
            onError={(e) => { e.target.onerror = null; e.target.src = Deptimg; }}
          />
          <div className="overlay"></div>
          <h1 className="auto-header">{deptData.name}</h1>
        </div>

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
                  <img src={getFormattedImageUrl(content.home_image || content.about_image, Depthomeimg)} alt="About the Department" onError={(e) => { e.target.onerror = null; e.target.src = Depthomeimg; }} />
                </div>
              </div>

              <h2>Department Details</h2>
              <div className="dept-stats-grid">
                <div className="dept-stat-card">
                  <div className="stat-label">Head of Department</div>
                  <div className="stat-value">{formatFacultyName(content.hod_name) || "N/A"}</div>
                </div>
                <div className="dept-stat-card">
                  <div className="stat-label">Total Intake</div>
                  <div className="stat-value">{content.intake || "N/A"}</div>
                </div>
              </div>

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
          {activeSection === "Activities" && (
            <DeptExploreSection deptSlug={slug} deptName={deptData?.name || "Department"} />
          )}


          {activeSection === "Milestones" && (
            <div className="animate-fade-in">
              <h2>Department Milestones</h2>
              {content.milestones && content.milestones.length > 0 ? (
                <div className="space-y-4 mt-6">
                  {content.milestones.map((m, idx) => (
                    <div key={idx} className="p-5 bg-white rounded-2xl border border-slate-200/80 shadow-xs text-left">
                      <span className="inline-block px-3 py-1 bg-blue-50 text-blue-600 font-bold rounded-lg text-sm mb-2">
                        {m.year}
                      </span>
                      {(() => {
                        const raw = Array.isArray(m.events) ? m.events : (Array.isArray(m.event) ? m.event : String(m.event || m.events || '').split('\n'));
                        const pts = raw.map(pt => {
                          if (typeof pt !== 'string') return pt;
                          const s = pt.trim();
                          return (s.startsWith('•') || s.startsWith('-') || s.startsWith('*')) ? s.substring(1).trim() : s;
                        }).filter(Boolean);
                        if (pts.length > 1) {
                          return (
                            <ul className="list-disc list-inside text-slate-700 space-y-1.5 text-sm mt-1 leading-relaxed">
                              {pts.map((pt, pIdx) => (
                                <li key={pIdx}>{pt}</li>
                              ))}
                            </ul>
                          );
                        } else if (pts.length === 1) {
                          return <p className="text-slate-700 text-sm mt-1 leading-relaxed">{pts[0]}</p>;
                        }
                        return null;
                      })()}
                    </div>
                  ))}
                </div>
              ) : (
                <p className="no-data-msg">No milestones recorded yet.</p>
              )}
            </div>
          )}

          {activeSection === "Highlights" && (
            <div className="animate-fade-in">
              <h2>Department Highlights</h2>
              <DeptHighlightsSection highlights={content.highlights} />
            </div>
          )}

          {activeSection === "Laboratories" && (
            <div className="animate-fade-in">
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
                      {/* Render Lab Image or Slideshow */}
                      <LabImageSlider
                        lab={content.labs[selectedLab]}
                        fallbackImage={Deptimg}
                      />
                      {renderLabDetail(autoData.labs[selectedLab].detail)}
                    </div>
                  )}
                </div>
              ) : (
                <p className="no-data-msg">No laboratory information has been added yet.</p>
              )}
            </div>
          )}

          {activeSection === "Faculty" && (
            <div className="animate-fade-in">
              <h2>Faculty Members</h2>
              <DbFacultySection deptName={slug || deptData?.name || "Department"} />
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
                        <td>{formatFacultyName(patent.faculty)}</td>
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
                    {content.testing.description && content.testing.description !== "Testing and consultancy details are provided below."
                      ? content.testing.description
                      : "The Testing and consultancy facilities available in the department are"}
                  </p>
                  {content.testing.fields && content.testing.fields.length > 0 && (
                    <table className="library-table">
                      <tbody>
                        {content.testing.fields.map((item, index) => (
                          <tr key={index}>
                            <td className="library-key">{item}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                  {Array.isArray(content.testing.sections) &&
                    content.testing.sections.map((sec, sIdx) => (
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
                    ))}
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
