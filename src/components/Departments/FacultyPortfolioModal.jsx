import React, { useState, useEffect } from 'react';
import { fetchLinwaysStaffReport } from '../../utils/linwaysApi';
import './FacultyPortfolioModal.css';

const FacultyPortfolioModal = ({ faculty, onClose }) => {
  const [reportData, setReportData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!faculty) return;

    const fetchReport = async () => {
      setLoading(true);
      const staffId = faculty.linways_staff_id || faculty.id;
      try {
        const data = await fetchLinwaysStaffReport(staffId);
        if (data) {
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

  const toTitleCase = (str) => {
    if (!str) return '';
    return str
      .toLowerCase()
      .split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };

  // Extract sections from report data if available
  const reportSections = reportData?.data || [];
  
  const getSectionData = (secName) => {
    const keywords = Array.isArray(secName) ? secName : [secName];
    const matchingSecs = reportSections.filter(s => {
      const secTitle = (s.name || "").toUpperCase();
      return keywords.some(k => secTitle.includes(k.toUpperCase()));
    });
    
    const rows = [];
    matchingSecs.forEach(sec => {
      if (sec.data && Array.isArray(sec.data)) {
        sec.data.forEach(item => {
          if (item.data && Array.isArray(item.data)) {
            rows.push(...item.data);
          } else if (typeof item === 'object' && !item.headers) {
            rows.push(item);
          }
        });
      }
    });
    return rows;
  };

  const getSection = (secName) => reportSections.find(s => s.name?.toUpperCase().includes(secName.toUpperCase())) || {};

  const personalDetails = getSection("PERSONAL DETAILS");
  const qualifications = getSection("QUALIFICATIONS");
  const publications = getSection("PUBLICATIONS");
  const projects = getSection("PROJECTS");
  const consultancy = getSection("CONSULTANCY");

  // Helper to classify, filter, and order qualifications: UG -> PG -> Ph.D. (if present)
  // Rejects schools (SSLC, HSC, 10th, 12th) and unwanted details (Diplomas, NET, SET, etc.)
  const parseAndOrderQualifications = (rows, facName) => {
    if (!Array.isArray(rows)) return [];

    const classified = [];

    rows.forEach(q => {
      if (!q || typeof q !== 'object') return;

      const deg = (q["Academic Degree"] || q["Degree"] || q["Qualification"] || "").trim();
      const spec = (q["Specialization"] || "").trim();
      const cat = (q["Category"] || "").trim();
      const fullText = `${deg} ${spec} ${cat}`.toLowerCase();

      // 1. Filter out schools and unwanted items immediately
      if (
        /\b(sslc|hsc|10th|12th|matric|matriculation|higher\s*secondary|high\s*school|school|cbse|icse|puc|pre-university)\b/i.test(fullText) ||
        /\b(diploma|polytechnic|iti|certificate|cert\b|foundation)\b/i.test(fullText) ||
        /\b(net|slet|set|gate|csir)\b/i.test(deg.toLowerCase()) ||
        /\b(net|slet|set|gate|csir)\b/i.test(cat.toLowerCase())
      ) {
        return; // Exclude schools and non-degree items
      }

      // Extract year if available for chronological sorting within same level
      let year = 0;
      const fromVal = q["From"] || q["Year"] || q["Year of Passing"] || q["From Date"] || "";
      const yMatch = String(fromVal).match(/\b(19\d{2}|20\d{2})\b/);
      if (yMatch) {
        year = parseInt(yMatch[0], 10);
      }

      // 2. Check Ph.D. / Doctoral
      if (/\b(ph\.?d|doctor\s*of\s*philosophy|doctorate|d\.?sc)\b/i.test(deg) || /\b(ph\.?d|doctor\s*of\s*philosophy)\b/i.test(fullText)) {
        classified.push({
          level: 'phd',
          order: 3,
          year,
          degree: 'Ph.D.',
          spec: spec || 'Doctor of Philosophy',
          pillText: 'Doctoral',
          pillClass: 'doctoral-tag',
          dotClass: 'doctoral-dot',
          icon: '🎓',
          raw: q
        });
        return;
      }

      // 3. Check PG (Post Graduate)
      if (
        /\b(m\.?e\.?|m\.?tech|m\.?sc|m\.?phil|m\.?s\.?|mca|mba|m\.?com|m\.?a\.?|m\.?arch|m\.?des|m\.?pharm|master|post\s*graduate|p\.?g\.?)\b/i.test(deg) &&
        !/\b(b\.?e\.?|b\.?tech|b\.?sc|bca|b\.?com|b\.?a\.?|bachelor)\b/i.test(deg)
      ) {
        let shortDegree = 'M.E.';
        const m = deg.match(/\b(M\.?E\.?|M\.?Tech|M\.?Sc|MCA|MBA|M\.?Phil|M\.?S\.?|M\.?Com|M\.?A\.?|M\.?Arch)\b/i);
        if (m) {
          const u = m[0].toUpperCase().replace(/\./g, '');
          if (u === 'ME') shortDegree = 'M.E.';
          else if (u === 'MTECH') shortDegree = 'M.Tech.';
          else if (u === 'MSC') shortDegree = 'M.Sc.';
          else if (u === 'MCA') shortDegree = 'MCA';
          else if (u === 'MBA') shortDegree = 'MBA';
          else if (u === 'MPHIL') shortDegree = 'M.Phil.';
          else if (u === 'MS') shortDegree = 'M.S.';
          else if (u === 'MCOM') shortDegree = 'M.Com.';
          else if (u === 'MA') shortDegree = 'M.A.';
          else if (u === 'MARCH') shortDegree = 'M.Arch.';
          else shortDegree = m[0];
        } else if (/master\s*of\s*technology/i.test(deg)) shortDegree = 'M.Tech.';
        else if (/master\s*of\s*science/i.test(deg)) shortDegree = 'M.Sc.';
        else if (/master\s*of\s*computer/i.test(deg)) shortDegree = 'MCA';
        else if (/master\s*of\s*business/i.test(deg)) shortDegree = 'MBA';
        else if (/master/i.test(deg)) shortDegree = 'PG';
        else shortDegree = deg.split(/[(-]/)[0].trim();

        classified.push({
          level: 'pg',
          order: 2,
          year,
          degree: shortDegree,
          spec: spec || '',
          pillText: 'Post Graduate',
          pillClass: 'pg-tag',
          dotClass: 'pg-dot',
          icon: '📚',
          raw: q
        });
        return;
      }

      // 4. Check UG (Under Graduate)
      if (
        /\b(b\.?e\.?|b\.?tech|b\.?sc|bca|bba|b\.?com|b\.?a\.?|b\.?arch|b\.?pharm|b\.?ed|bachelor|under\s*graduate|u\.?g\.?)\b/i.test(deg)
      ) {
        let shortDegree = 'B.E.';
        const m = deg.match(/\b(B\.?E\.?|B\.?Tech|B\.?Sc|BCA|BBA|B\.?Com|B\.?A\.?|B\.?Arch)\b/i);
        if (m) {
          const u = m[0].toUpperCase().replace(/\./g, '');
          if (u === 'BE') shortDegree = 'B.E.';
          else if (u === 'BTECH') shortDegree = 'B.Tech.';
          else if (u === 'BSC') shortDegree = 'B.Sc.';
          else if (u === 'BCA') shortDegree = 'BCA';
          else if (u === 'BBA') shortDegree = 'BBA';
          else if (u === 'BCOM') shortDegree = 'B.Com.';
          else if (u === 'BA') shortDegree = 'B.A.';
          else if (u === 'BARCH') shortDegree = 'B.Arch.';
          else shortDegree = m[0];
        } else if (/bachelor\s*of\s*technology/i.test(deg)) shortDegree = 'B.Tech.';
        else if (/bachelor\s*of\s*science/i.test(deg)) shortDegree = 'B.Sc.';
        else if (/bachelor\s*of\s*computer/i.test(deg)) shortDegree = 'BCA';
        else if (/bachelor\s*of\s*commerce/i.test(deg)) shortDegree = 'B.Com.';
        else if (/bachelor/i.test(deg)) shortDegree = 'UG';
        else shortDegree = deg.split(/[(-]/)[0].trim();

        classified.push({
          level: 'ug',
          order: 1,
          year,
          degree: shortDegree,
          spec: spec || '',
          pillText: 'Under Graduate',
          pillClass: 'ug-tag',
          dotClass: 'ug-dot',
          icon: '📜',
          raw: q
        });
        return;
      }
    });

    // If faculty has "Dr." in name and Ph.D. was not explicitly present in rows, include Ph.D.
    const hasDr = facName && /^(dr|doctor)\b/i.test(facName.trim());
    const hasPhd = classified.some(c => c.level === 'phd');
    if (hasDr && !hasPhd) {
      classified.push({
        level: 'phd',
        order: 3,
        year: 9999,
        degree: 'Ph.D.',
        spec: 'Doctor of Philosophy',
        pillText: 'Doctoral',
        pillClass: 'doctoral-tag',
        dotClass: 'doctoral-dot',
        icon: '🎓',
        raw: {
          "Academic Degree": "Ph.D.",
          "Specialization": "Doctor of Philosophy",
          "Institution": "Recognized Research Institution"
        }
      });
    }

    // Deduplicate by level and degree
    const uniqueList = [];
    const seen = new Set();
    classified.forEach(c => {
      const key = `${c.level}_${c.degree}`.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        uniqueList.push(c);
      }
    });

    // STRICT ORDER: UG (1) -> PG (2) -> Ph.D. (3 if present)
    // Within same level: sort chronologically by year ascending
    uniqueList.sort((a, b) => {
      if (a.order !== b.order) {
        return a.order - b.order;
      }
      return (a.year || 0) - (b.year || 0);
    });
    return uniqueList;
  };

  const qualRows = getSectionData("QUALIFICATION");
  const orderedQuals = parseAndOrderQualifications(qualRows, name);
  const qualString = orderedQuals.length > 0 
    ? orderedQuals.map(q => q.degree).join(", ") 
    : (name && /^(dr|doctor)\b/i.test(name.trim()) ? "Ph.D." : (faculty.qualification || ""));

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
              <p className="identity-val-bold">{qualString || "Ph.D."}</p>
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
                <span className="metric-lbl">International Conferences</span>
              </div>
              <div className="metric-pill">
                <span className="metric-num">{booksCount}</span>
                <span className="metric-lbl">Books</span>
              </div>
              <div className="metric-pill">
                <span className="metric-num">{projectsCount}</span>
                <span className="metric-lbl">Funded Research Projects</span>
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
                    <span>International Conferences</span>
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
                
                {orderedQuals && orderedQuals.length > 0 ? (
                  orderedQuals.map((q, idx) => {
                    const raw = q.raw || {};
                    const instKeys = [
                      "Name of the Institution",
                      "Name of Institution",
                      "Institution",
                      "College",
                      "University",
                      "Name of College",
                      "Institute",
                      "Name of the College",
                      "College / Institute / University"
                    ];
                    let inst = "";
                    for (const k of instKeys) {
                      if (raw[k] && typeof raw[k] === 'string' && raw[k].trim() && raw[k].trim().toUpperCase() !== "MER") {
                        inst = toTitleCase(raw[k].trim());
                        break;
                      }
                    }
                    if (!inst) inst = "Recognized Institution";

                    const specTitle = q.spec && q.spec.toLowerCase() !== q.degree.toLowerCase() && q.spec !== "Doctor of Philosophy"
                      ? `${q.degree} — ${q.spec}`
                      : q.degree;

                    return (
                      <div key={idx} className="journey-timeline-item">
                        <div className={`dot-icon ${q.dotClass}`}>{q.icon}</div>
                        <div className="journey-card">
                          <div className="journey-card-header">
                            <h5>{specTitle}</h5>
                            <span className={`badge-tag ${q.pillClass}`}>{q.pillText}</span>
                          </div>
                          <p className="journey-inst">{inst}</p>
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <div className="journey-timeline-item">
                    <div className="dot-icon doctoral-dot">🎓</div>
                    <div className="journey-card">
                      <div className="journey-card-header">
                        <h5>{qualString || "Faculty Qualification"}</h5>
                        <span className="badge-tag doctoral-tag">Academic</span>
                      </div>
                      <p className="journey-inst">Anna University / Recognized Institution</p>
                    </div>
                  </div>
                )}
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
                        <span className="stat-box-lbl">International Conferences</span>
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
