import React, { useState, useEffect } from "react";
import "./TrainingCell.css";
import Navbar from "../../HomePage/navbar/Navbar";
import Footer from "../../HomePage/Footer/Footer";
import Spinner from "../../Spinner";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBookOpen,
  faUserGraduate,
  faCertificate,
  faAward,
  faGraduationCap,
  faChartLine,
  faGear,
  faLightbulb,
  faLaptopCode,
  faBriefcase,
  faDownload,
  faCalendarAlt,
  faPhone,
  faEnvelope,
  faLocationDot,
  faUserTie,
  faBrain,
  faClock,
  faUsers,
  faChalkboardTeacher,
  faComments,
  faBullseye,
  faHandshake
} from "@fortawesome/free-solid-svg-icons";

const IS_LOCAL = typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');
const API_URL = IS_LOCAL ? 'http://localhost:8000' : (process.env.REACT_APP_API_URL || 'https://kongu.ac.in');
const PROD_API_URL = IS_LOCAL ? 'https://api.kongu.edu' : (process.env.REACT_APP_API_URL || 'https://kongu.ac.in');

const fetchWithFallback = async (endpoint) => {
  try {
    const res = await fetch(`${API_URL}${endpoint}`);
    if (res.ok) {
      const data = await res.json();
      return { data, baseUrl: API_URL };
    }
  } catch (err) {
    // If local fails, try production API
    if (API_URL !== PROD_API_URL) {
      try {
        const resProd = await fetch(`${PROD_API_URL}${endpoint}`);
        if (resProd.ok) {
          const data = await resProd.json();
          return { data, baseUrl: PROD_API_URL };
        }
      } catch (prodErr) {
        // Silently fail if offline
      }
    }
  }
  return { data: null, baseUrl: '' };
};

const TrainingCell = () => {
  const [trainingDetailsFiles, setTrainingDetailsFiles] = useState([]);
  const [trainingSchedulesFiles, setTrainingSchedulesFiles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch dynamic training details with fallback
    fetchWithFallback('/kec/training-details').then(({ data, baseUrl }) => {
      if (Array.isArray(data)) {
        const sorted = data.sort((a, b) => a.year.localeCompare(b.year));
        setTrainingDetailsFiles(
          sorted.map((item) => ({
            name: item.year,
            file: item.file_path?.startsWith('http') ? item.file_path : `${baseUrl}${item.file_path}`,
          }))
        );
      }
    });

    // Fetch dynamic training schedules with fallback
    fetchWithFallback('/kec/training-schedules').then(({ data, baseUrl }) => {
      if (Array.isArray(data)) {
        const sorted = data.sort((a, b) => a.year.localeCompare(b.year));
        setTrainingSchedulesFiles(
          sorted.map((item) => ({
            name: item.year,
            file: item.file_path?.startsWith('http') ? item.file_path : `${baseUrl}${item.file_path}`,
          }))
        );
      }
    });

    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const heroPillars = [
    { title: "SKILL DEVELOPMENT", subtitle: "Technical & Professional Skills" },
    { title: "INDUSTRY READINESS", subtitle: "Industry-Aligned Learning" },
    { title: "PERFORMANCE DEVELOPMENT", subtitle: "Assessment & Feedback" },
    { title: "CAREER SUCCESS", subtitle: "Placement & Employability" }
  ];

  const impactStats = [
    { number: "350+", label: "Training Hours", icon: faClock, colorClass: "stat-blue" },
    { number: "7,500+", label: "Students Trained", icon: faUsers, colorClass: "stat-green" },
    { number: "75+", label: "Training Programs", icon: faBookOpen, colorClass: "stat-purple" },
    { number: "320+", label: "Assessments Conducted", icon: faChartLine, colorClass: "stat-amber" },
    { number: "120+", label: "Industry Expert Sessions", icon: faChalkboardTeacher, colorClass: "stat-teal" },
    { number: "600+", label: "Mock Interviews", icon: faUserTie, colorClass: "stat-rose" }
  ];

  const trainingAreas = [
    {
      title: "Aptitude & Reasoning",
      icon: faBrain,
      colorClass: "area-blue",
      items: [
        "Quantitative Aptitude",
        "Logical Reasoning",
        "Speed Maths",
        "Shortcut Methods",
        "Problem Solving Skills"
      ]
    },
    {
      title: "Communication & Professional Skills",
      icon: faComments,
      colorClass: "area-teal",
      items: [
        "Verbal Ability",
        "Communication Skills",
        "Soft Skills",
        "Professional Grooming",
        "Interview Skills"
      ]
    },
    {
      title: "Technical & Digital Skills",
      icon: faLaptopCode,
      colorClass: "area-purple",
      items: [
        "Advanced Technical Training",
        "Full Stack Development",
        "Competitive Coding",
        "Programming Skills",
        "Core Technical Training"
      ]
    },
    {
      title: "Industry & Placement Readiness",
      icon: faBriefcase,
      colorClass: "area-orange",
      items: [
        "Company-Specific Training",
        "Placement Readiness",
        "Mock Interviews",
        "Industry Expert Sessions",
        "Technical & HR Interview Preparation"
      ]
    },
    {
      title: "Innovation & Competitive Skills",
      icon: faAward,
      colorClass: "area-rose",
      items: [
        "Boot Camps",
        "Hackathons",
        "Coding Contests",
        "Skill Enhancement Programs",
        "Project-Based Challenges"
      ]
    }
  ];

  const whyKec = [
    {
      title: "Industry Aligned",
      desc: "Training programs are designed around current industry requirements and trends.",
      icon: faHandshake,
      colorClass: "why-blue"
    },
    {
      title: "Continuous Assessment",
      desc: "Regular assessments help students measure their progress and improve continuously.",
      icon: faChartLine,
      colorClass: "why-green"
    },
    {
      title: "Expert Mentorship",
      desc: "Students learn from experienced trainers and industry professionals.",
      icon: faChalkboardTeacher,
      colorClass: "why-purple"
    },
    {
      title: "Technology Enabled",
      desc: "Modern platforms, coding environments and digital resources for effective learning.",
      icon: faLaptopCode,
      colorClass: "why-cyan"
    },
    {
      title: "Career Focused",
      desc: "Training progresses from foundational skills to placement readiness.",
      icon: faBullseye,
      colorClass: "why-orange"
    },
    {
      title: "Outcome Oriented",
      desc: "Focus on measurable improvement in skills, confidence and employability.",
      icon: faAward,
      colorClass: "why-rose"
    }
  ];

  return loading ? (
    <Spinner />
  ) : (
    <>
      <Navbar />
      <div className="tc-page">
        {/* ================= HERO SECTION ================= */}
        <section className="tc-hero">
          <div className="tc-hero-card">
            <div className="tc-hero-bg-icons">
              <FontAwesomeIcon icon={faGraduationCap} className="tc-bg-icon bg-cap" />
              <FontAwesomeIcon icon={faChartLine} className="tc-bg-icon bg-chart" />
              <FontAwesomeIcon icon={faGear} className="tc-bg-icon bg-gear" />
              <FontAwesomeIcon icon={faLightbulb} className="tc-bg-icon bg-bulb" />
            </div>
            <div className="tc-hero-container tc-hero-centered">
              <div className="tc-hero-content">
                <h1 className="tc-hero-title">
                  Training <span className="tc-gold">Cell</span>
                </h1>
                <p className="tc-hero-tagline">
                  Empowering Students with Skills for Industry and Career Success
                </p>
                <p className="tc-hero-desc">
                  The Training Cell empowers students with industry-relevant capabilities across core engineering and software domains. Our comprehensive training ecosystem integrates technical skills, programming, aptitude, communication, industry exposure, assessments, and interview preparation to transform students into confident, competent, and career-ready professionals.
                </p>

                {/* 4 Pillars Grid */}
                <div className="tc-pillars-grid">
                  {heroPillars.map((p, idx) => (
                    <div key={idx} className="tc-pillar-card">
                      <h4 className="tc-pillar-title">{p.title}</h4>
                      <p className="tc-pillar-sub">{p.subtitle}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Content Body Container */}
        <div className="tc-body-container">
          {/* ================= SECTION 1: ANNUAL TRAINING IMPACT ================= */}
          <section className="tc-section">
            <div className="tc-section-header">
              <span className="tc-badge-label">Key Milestones</span>
              <h2 className="tc-section-main-title">Annual Training Impact</h2>
              <p className="tc-section-intro">
                Demonstrating tangible outcomes through intensive training hours, wide student coverage, and rigorous mentorship.
              </p>
              <div className="tc-section-divider">
                <span className="tc-divider-line"></span>
                <span className="tc-divider-dot"></span>
                <span className="tc-divider-line"></span>
              </div>
            </div>

            <div className="tc-impact-grid">
              {impactStats.map((item, idx) => (
                <div key={idx} className={`tc-impact-card ${item.colorClass}`}>
                  <div className="tc-impact-icon-wrap">
                    <FontAwesomeIcon icon={item.icon} className="tc-impact-icon" />
                  </div>
                  <div className="tc-impact-info">
                    <h3 className="tc-impact-number">{item.number}</h3>
                    <p className="tc-impact-label">{item.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ================= SECTION 2: TRAINING AREAS ================= */}
          <section className="tc-section">
            <div className="tc-section-header">
              <span className="tc-badge-label">Curriculum Tracks</span>
              <h2 className="tc-section-main-title">Training Areas</h2>
              <p className="tc-section-intro">
                Comprehensive training verticals covering analytical problem-solving, software engineering, professional communication, and corporate readiness.
              </p>
              <div className="tc-section-divider">
                <span className="tc-divider-line"></span>
                <span className="tc-divider-dot"></span>
                <span className="tc-divider-line"></span>
              </div>
            </div>

            <div className="tc-areas-grid">
              {trainingAreas.map((area, idx) => (
                <div key={idx} className={`tc-area-card ${area.colorClass}`}>
                  <div className="tc-area-header">
                    <div className="tc-area-icon-wrap">
                      <FontAwesomeIcon icon={area.icon} className="tc-area-icon" />
                    </div>
                    <h3 className="tc-area-title">{area.title}</h3>
                  </div>
                  <ul className="tc-area-list">
                    {area.items.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* ================= SECTION 3: WHY KEC TRAINING? ================= */}
          <section className="tc-section">
            <div className="tc-section-header">
              <span className="tc-badge-label">Distinct Advantages</span>
              <h2 className="tc-section-main-title">Why KEC Training?</h2>
              <p className="tc-section-intro">
                Our structured training approach ensures continuous progression from foundational skills to super-dream placement success.
              </p>
              <div className="tc-section-divider">
                <span className="tc-divider-line"></span>
                <span className="tc-divider-dot"></span>
                <span className="tc-divider-line"></span>
              </div>
            </div>

            <div className="tc-why-grid">
              {whyKec.map((why, idx) => (
                <div key={idx} className={`tc-why-card ${why.colorClass}`}>
                  <div className="tc-why-icon-wrap">
                    <FontAwesomeIcon icon={why.icon} className="tc-why-icon" />
                  </div>
                  <div className="tc-why-content">
                    <h4 className="tc-why-title">{why.title}</h4>
                    <p className="tc-why-desc">{why.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ================= SECTION 4: TRAINING DOCUMENTS & SCHEDULES ================= */}
          <section className="tc-section">
            <div className="tc-section-header">
              <span className="tc-badge-label">Official Records</span>
              <h2 className="tc-section-main-title">Training Documents & Schedules</h2>
              <p className="tc-section-intro">
                Access and download official year-wise training details, reports, and academic schedules.
              </p>
              <div className="tc-section-divider">
                <span className="tc-divider-line"></span>
                <span className="tc-divider-dot"></span>
                <span className="tc-divider-line"></span>
              </div>
            </div>

            <div className="tc-docs-container">
              {/* Training Details */}
              <div className="tc-doc-card">
                <div className="tc-doc-card-header">
                  <div className="tc-doc-icon-wrap icon-blue">
                    <FontAwesomeIcon icon={faBookOpen} />
                  </div>
                  <div>
                    <h3 className="tc-doc-card-title">Training Details</h3>
                    <p className="tc-doc-card-subtitle">Year-wise training completion records</p>
                  </div>
                </div>
                <div className="tc-doc-list">
                  {trainingDetailsFiles.length > 0 ? (
                    trainingDetailsFiles.map((doc, i) => (
                      <a
                        key={i}
                        href={doc.file}
                        download
                        className="tc-chip"
                        title={`Download ${doc.name}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <FontAwesomeIcon icon={faDownload} className="tc-chip-icon" />
                        <span>{doc.name}</span>
                      </a>
                    ))
                  ) : (
                    <p className="tc-no-files">Training details documents will be updated shortly.</p>
                  )}
                </div>
              </div>

              {/* Training Schedules */}
              <div className="tc-doc-card">
                <div className="tc-doc-card-header">
                  <div className="tc-doc-icon-wrap icon-green">
                    <FontAwesomeIcon icon={faCalendarAlt} />
                  </div>
                  <div>
                    <h3 className="tc-doc-card-title">Training Schedules</h3>
                    <p className="tc-doc-card-subtitle">Academic training calendars & plans</p>
                  </div>
                </div>
                <div className="tc-doc-list">
                  {trainingSchedulesFiles.length > 0 ? (
                    trainingSchedulesFiles.map((doc, i) => (
                      <a
                        key={i}
                        href={doc.file}
                        download
                        className="tc-chip"
                        title={`Download ${doc.name}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <FontAwesomeIcon icon={faDownload} className="tc-chip-icon" />
                        <span>{doc.name}</span>
                      </a>
                    ))
                  ) : (
                    <p className="tc-no-files">Training schedule documents will be updated shortly.</p>
                  )}
                </div>
              </div>
            </div>
          </section>

          {/* ================= SECTION 5: LEADERSHIP & CONTACT ================= */}
          <section className="tc-section">
            <div className="tc-section-header">
              <span className="tc-badge-label">Connect With Training Cell</span>
              <h2 className="tc-section-main-title">Training Cell Leadership & Contact</h2>
              <p className="tc-section-intro">
                For training queries, corporate interactions, campus workshops, and skill programs, connect with the Training Cell leadership team.
              </p>
              <div className="tc-section-divider">
                <span className="tc-divider-line"></span>
                <span className="tc-divider-dot"></span>
                <span className="tc-divider-line"></span>
              </div>
            </div>

            <div className="tc-contact-grid">
              {/* Dr. N. Shanthi */}
              <div className="tc-contact-card">
                <div className="tc-officer-badge">Dean</div>
                <h3 className="tc-officer-name">Dr. N. Shanthi</h3>
                <p className="tc-officer-title">Dean - Training & Skill Enhancement</p>
                <div className="tc-contact-lines">
                  <div className="tc-contact-item">
                    <FontAwesomeIcon icon={faPhone} className="tc-ci-icon" />
                    <span>Mobile: <a href="tel:9842013355">98420 13355</a></span>
                  </div>
                  <div className="tc-contact-item">
                    <FontAwesomeIcon icon={faPhone} className="tc-ci-icon" />
                    <span>Office: <a href="tel:04294226262">04294 – 226262</a></span>
                  </div>
                </div>
              </div>

              {/* Mr. D. Vijay Anand */}
              <div className="tc-contact-card">
                <div className="tc-officer-badge">Assistant Officer</div>
                <h3 className="tc-officer-name">Mr. D. Vijay Anand</h3>
                <p className="tc-officer-title">Assistant Training Officer</p>
                <div className="tc-contact-lines">
                  <div className="tc-contact-item">
                    <FontAwesomeIcon icon={faPhone} className="tc-ci-icon" />
                    <span>Mobile: <a href="tel:9942013143">99420 13143</a></span>
                  </div>
                </div>
              </div>

              {/* Mr. B. Bizu */}
              <div className="tc-contact-card">
                <div className="tc-officer-badge">Assistant Officer</div>
                <h3 className="tc-officer-name">Mr. B. Bizu</h3>
                <p className="tc-officer-title">Assistant Training Officer</p>
                <div className="tc-contact-lines">
                  <div className="tc-contact-item">
                    <FontAwesomeIcon icon={faPhone} className="tc-ci-icon" />
                    <span>Mobile: <a href="tel:9865165228">98651 65228</a></span>
                  </div>
                </div>
              </div>

              {/* Dr. B. S. Hari */}
              <div className="tc-contact-card">
                <div className="tc-officer-badge">Assistant Officer</div>
                <h3 className="tc-officer-name">Dr. B. S. Hari</h3>
                <p className="tc-officer-title">Assistant Training Officer</p>
                <div className="tc-contact-lines">
                  <div className="tc-contact-item">
                    <FontAwesomeIcon icon={faPhone} className="tc-ci-icon" />
                    <span>Mobile: <a href="tel:9443399590">94433 99590</a></span>
                  </div>
                </div>
              </div>

              {/* Address Card */}
              <div className="tc-contact-card tc-address-card">
                <div className="tc-officer-badge tc-badge-gold">Office Location</div>
                <h3 className="tc-officer-name">Communication Address</h3>
                <div className="tc-contact-lines">
                  <div className="tc-contact-item">
                    <FontAwesomeIcon icon={faLocationDot} className="tc-ci-icon" />
                    <span>
                      Training Cell, Kongu Engineering College,<br />
                      Perundurai, Erode – 638 060, Tamil Nadu, India.
                    </span>
                  </div>
                  <div className="tc-contact-item">
                    <FontAwesomeIcon icon={faPhone} className="tc-ci-icon" />
                    <span>Phone: <a href="tel:04294226262">04294 – 226 262</a> | Fax: 04294 – 220087</span>
                  </div>
                  <div className="tc-contact-item">
                    <FontAwesomeIcon icon={faEnvelope} className="tc-ci-icon" />
                    <span>
                      Email: <a href="mailto:training@kongu.edu">training@kongu.edu</a> / <a href="mailto:training@kongu.ac.in">training@kongu.ac.in</a>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default TrainingCell;
