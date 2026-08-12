import React, { useState, useEffect } from 'react';
import './FacultyPortfolioModal.css';

const API_BASE = process.env.REACT_APP_API_URL || (typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') ? 'http://localhost:8000' : 'https://kecbackend.navaneeth.space');

const FacultyPortfolioModal = ({ faculty, onClose }) => {
  const [reportData, setReportData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!faculty) return;

    const fetchReport = async () => {
      setLoading(true);
      const staffId = faculty.linways_staff_id || faculty.id;
      try {
        const res = await fetch(`${API_BASE}/kec/linways/staff/${staffId}/report`);
        if (res.ok) {
          const data = await res.json();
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

  const formatDrName = (rawStr) => {
    if (!rawStr) return "Dr. Faculty Member";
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

  const name = formatDrName(faculty.name);
  const designation = faculty.designation || "Associate Professor";
  const department = faculty.department || "Dept. of Information Technology";
  const email = faculty.email || `${name.toLowerCase().replace(/[^a-z]/g, '')}@kongu.ac.in`;
  const image = faculty.image_url || faculty.image || null;
  const profileLink = faculty.profile_link || faculty.profileLink;

  // Extract sections from report data if available
  const reportSections = reportData?.data || [];
  const getSection = (secName) => reportSections.find(s => s.name?.toUpperCase().includes(secName.toUpperCase())) || {};

  const personalDetails = getSection("PERSONAL DETAILS");
  const qualifications = getSection("QUALIFICATIONS");
  const publications = getSection("PUBLICATIONS");
  const projects = getSection("PROJECTS");
  const consultancy = getSection("CONSULTANCY");

  // Fallbacks / Samples
  const journalsCount = publications?.data?.length || 40;
  const confCount = 31;
  const booksCount = 4;
  const projectsCount = projects?.data?.length || 3;
  const totalPubs = journalsCount + confCount;

  return (
    <div className="portfolio-modal-overlay" onClick={onClose}>
      <div className="portfolio-modal-container" onClick={(e) => e.stopPropagation()}>
        
        {/* Close Button */}
        <button className="portfolio-modal-close" onClick={onClose}>&times;</button>

        {/* SECTION 1: HERO BANNER (FIGMA BLUE GRADIENT) */}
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
              <p className="identity-val-bold">Ph.D. · M.E. (CSE) · MCA</p>
            </div>

            <div className="identity-group">
              <span className="identity-label">Teaching Experience</span>
              <p className="identity-val-bold">20+ Years (Since 12-11-2003)</p>
            </div>

            <div className="identity-group">
              <span className="identity-label">Industry Experience</span>
              <p className="identity-val-bold">Nil</p>
            </div>

            <div className="identity-group">
              <span className="identity-label">Research Specializations</span>
              <div className="specialization-pills">
                <span className="spec-pill">🔍 Wireless Sensor Networks</span>
                <span className="spec-pill">🔍 Soft Computing</span>
                <span className="spec-pill">🔍 Data Mining</span>
              </div>
            </div>
          </div>

          {/* Right Column: Contact & Metrics */}
          <div className="hero-contact-col">
            <h4 className="hero-section-title">CONTACT & METRICS</h4>
            
            <div className="contact-list">
              <div className="contact-item">✉️ {email}</div>
              <div className="contact-item">📞 9788654804</div>
              <div className="contact-item">☎️ 04294-226570 (Ext: 226454)</div>
              <div className="contact-item">📍 KEC, Perundurai, Erode – 638 052</div>
            </div>

            {/* Glass Metrics Grid */}
            <div className="metrics-grid">
              <div className="metric-pill">
                <span className="metric-num">{journalsCount}</span>
                <span className="metric-lbl">Journals</span>
              </div>
              <div className="metric-pill">
                <span className="metric-num">{confCount}</span>
                <span className="metric-lbl">Conferences</span>
              </div>
              <div className="metric-pill">
                <span className="metric-num">{booksCount}</span>
                <span className="metric-lbl">Books</span>
              </div>
              <div className="metric-pill">
                <span className="metric-num">{projectsCount}</span>
                <span className="metric-lbl">Projects</span>
              </div>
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
              
              {/* Card 1: Publications (Dark Navy) */}
              <div className="snapshot-card card-dark-navy">
                <div className="card-navy-left">
                  <span className="navy-big-num">{totalPubs}</span>
                  <span className="navy-lbl">Total Publications</span>
                </div>
                <div className="card-navy-right">
                  <div className="navy-stat-row">
                    <span>Int'l Journals</span>
                    <span className="stat-cyan-pill">{journalsCount}</span>
                  </div>
                  <div className="navy-stat-row">
                    <span>Conferences</span>
                    <span className="stat-lime-pill">{confCount}</span>
                  </div>
                  <div className="progress-bar-bg">
                    <div className="progress-bar-fill" style={{ width: '60%' }}></div>
                  </div>
                  <span className="navy-subtext">SCI + Scopus indexed: 30+</span>
                </div>
              </div>

              {/* Card 2: Teaching Exp */}
              <div className="snapshot-card">
                <div className="card-icon-badge">💼</div>
                <div className="card-big-num">20+</div>
                <div className="card-lbl">Years Teaching Experience</div>
                <span className="lime-badge-sm">Since 2003</span>
              </div>

              {/* Card 3: Research & Consultancy */}
              <div className="snapshot-card">
                <div className="card-icon-badge lime-icon">🧪</div>
                <div className="card-big-num lime-text">09</div>
                <div className="card-lbl">Research & Consultancy Projects</div>
                <div className="pill-row-sm">
                  <span className="blue-badge-sm">3 Funded</span>
                  <span className="lime-badge-sm">6 Consultancy</span>
                </div>
              </div>

              {/* Card 4: Books Published */}
              <div className="snapshot-card">
                <div className="card-icon-badge">📖</div>
                <div className="card-big-num">04</div>
                <div className="card-lbl">Books Published</div>
                <p className="card-desc-sm">Technical Publications & Academic Press</p>
              </div>

              {/* Card 5: Professional Memberships */}
              <div className="snapshot-card">
                <div className="card-icon-badge">🌐</div>
                <div className="card-lbl-bold">Professional Memberships</div>
                <div className="membership-badges">
                  <span className="mem-badge mem-ieee">IEEE</span>
                  <span className="mem-badge mem-iste">ISTE</span>
                  <span className="mem-badge mem-csi">CSI</span>
                  <span className="mem-badge mem-acm">ACM</span>
                </div>
              </div>

              {/* Card 6: Administrative Roles */}
              <div className="snapshot-card">
                <div className="card-icon-badge orange-icon">🥞</div>
                <div className="card-lbl-bold">Administrative Roles</div>
                <ul className="admin-roles-list">
                  <li><span className="check-icon">✓</span> NBA Coordinator</li>
                  <li><span className="check-icon">✓</span> Research Coordinator</li>
                  <li><span className="check-icon">✓</span> Placement Coordinator</li>
                </ul>
                <span className="more-roles-text">+3 more roles</span>
              </div>

            </div>
          </div>

          {/* SECTION 3: COURSES HANDLED */}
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
                {[
                  "Data Structures", "Computer Networks", "Database Management Systems",
                  "Operating Systems", "Wireless Networks", "Data Mining",
                  "Cloud Computing", "Internet of Things", "Artificial Intelligence",
                  "Advanced Data Mining", "Machine Learning Techniques",
                  "Wireless Sensor Networks", "Research Methodology", "Big Data Analytics"
                ].map((course, idx) => (
                  <span key={idx} className="course-pill-tag">{course}</span>
                ))}
              </div>
            </div>
          </div>

          {/* SECTION 4: ACADEMIC JOURNEY */}
          <div className="portfolio-section">
            <span className="section-subtitle">CAREER PATH</span>
            <h3 className="section-title">Academic Journey</h3>

            <div className="journey-grid">
              
              {/* Left Column: Education */}
              <div className="journey-col">
                <h4 className="journey-col-title">EDUCATION</h4>
                
                <div className="journey-timeline-item">
                  <div className="dot-icon doctoral-dot">🎓</div>
                  <div className="journey-card">
                    <div className="journey-card-header">
                      <h5>Ph.D. — Information Technology</h5>
                      <span className="badge-tag doctoral-tag">Doctoral</span>
                    </div>
                    <p className="journey-inst">Anna University, Chennai</p>
                  </div>
                </div>

                <div className="journey-timeline-item">
                  <div className="dot-icon pg-dot">🎓</div>
                  <div className="journey-card">
                    <div className="journey-card-header">
                      <h5>M.E. — Computer Science & Engineering</h5>
                      <span className="badge-tag pg-tag">Post Graduate</span>
                    </div>
                    <p className="journey-inst">Kongu Engineering College</p>
                  </div>
                </div>

                <div className="journey-timeline-item">
                  <div className="dot-icon ug-dot">🎓</div>
                  <div className="journey-card">
                    <div className="journey-card-header">
                      <h5>MCA — Computer Applications</h5>
                      <span className="badge-tag ug-tag">Under Graduate</span>
                    </div>
                    <p className="journey-inst">Kongu Engineering College</p>
                  </div>
                </div>
              </div>

              {/* Right Column: Professional Experience */}
              <div className="journey-col">
                <h4 className="journey-col-title">PROFESSIONAL EXPERIENCE</h4>

                <div className="journey-timeline-item">
                  <div className="dot-icon exp-dot">💼</div>
                  <div className="journey-card">
                    <div className="journey-card-header">
                      <h5>Associate Professor</h5>
                      <span className="badge-tag exp-tag">20+ Years</span>
                    </div>
                    <p className="journey-inst">Dept. of Information Technology</p>
                    <p className="journey-sub">Kongu Engineering College, Perundurai, Erode</p>
                    <p className="journey-dates">📅 12 November 2003 — Present</p>

                    <div className="journey-stats-row">
                      <div className="stat-box">
                        <span className="stat-box-num">{journalsCount}</span>
                        <span className="stat-box-lbl">Journal Papers</span>
                      </div>
                      <div className="stat-box">
                        <span className="stat-box-num">{confCount}</span>
                        <span className="stat-box-lbl">Conferences</span>
                      </div>
                      <div className="stat-box">
                        <span className="stat-box-num">06</span>
                        <span className="stat-box-lbl">Consultancy</span>
                      </div>
                    </div>
                  </div>
                </div>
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
                <h4 className="research-col-title">FUNDED RESEARCH PROJECTS</h4>

                <div className="project-card">
                  <div className="project-icon">🔬</div>
                  <div className="project-info">
                    <h5>QoS-Aware Energy Efficient Routing Protocol for Wireless Sensor Networks</h5>
                    <p className="project-agency">DST-SERB · 2018–2021</p>
                  </div>
                  <span className="status-tag status-completed">Completed</span>
                </div>

                <div className="project-card">
                  <div className="project-icon">🔬</div>
                  <div className="project-info">
                    <h5>IoT-Based Healthcare Monitoring System using AI/ML</h5>
                    <p className="project-agency">AICTE · 2020–2022</p>
                  </div>
                  <span className="status-tag status-completed">Completed</span>
                </div>

                <div className="project-card">
                  <div className="project-icon lime-icon">🔬</div>
                  <div className="project-info">
                    <h5>Deep Learning Framework for Medical Image Analysis</h5>
                    <p className="project-agency">DST · 2022–2024</p>
                  </div>
                  <span className="status-tag status-ongoing">Ongoing</span>
                </div>
              </div>

              {/* Right Column: Consultancy & Programmes */}
              <div className="research-col-right">
                <h4 className="research-col-title">CONSULTANCY</h4>
                
                <div className="consultancy-card">
                  <ul className="consultancy-list">
                    <li>
                      <span className="check-lime">✓</span>
                      <div>
                        <strong>Network Security Audit & Penetration Testing</strong>
                        <p>Industry Partner · 2022</p>
                      </div>
                    </li>
                    <li>
                      <span className="check-lime">✓</span>
                      <div>
                        <strong>AI-based Predictive Analytics for Manufacturing</strong>
                        <p>MSME Unit, Erode · 2021</p>
                      </div>
                    </li>
                    <li>
                      <span className="check-lime">✓</span>
                      <div>
                        <strong>IoT Infrastructure Design for Smart Campus</strong>
                        <p>Educational Institution · 2020</p>
                      </div>
                    </li>
                    <li>
                      <span className="check-lime">✓</span>
                      <div>
                        <strong>Data Analytics & Reporting Dashboard</strong>
                        <p>Healthcare Organization · 2019</p>
                      </div>
                    </li>
                  </ul>
                </div>

                <div className="programmes-card">
                  <span className="prog-subtitle">PROGRAMMES ORGANISED</span>
                  <div className="prog-big-num">02</div>
                  <p className="prog-desc">Funded Programmes Organised for the academic community</p>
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
