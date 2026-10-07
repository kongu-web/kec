import React, { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import "./Placement.css";
import Navbar from "../../HomePage/navbar/Navbar";
import Footer from "../../HomePage/Footer/Footer";

import heroImg from "../../../assets/images/Placement/placement-hero.webp";
import teamDean from "../../../assets/images/Placement/chandramohan .webp";
import team1 from "../../../assets/images/Placement/Dhakshinamoorthy.P.webp";
import team2 from "../../../assets/images/Placement/Kavin.S.webp";
import team3 from "../../../assets/images/Placement/Sukumar.P.webp";
import team4 from "../../../assets/images/Placement/Dineshkumar.P.webp";

import stat1 from "../../../assets/images/Placement/Frame 260.webp";
import stat2 from "../../../assets/images/Placement/Frame 257.webp";
import stat3 from "../../../assets/images/Placement/Frame 261.webp";
import stat4 from "../../../assets/images/Placement/Frame 259.webp";

import card1 from "../../../assets/images/Placement/card1.webp";
import card2 from "../../../assets/images/Placement/card2.webp";
import card3 from "../../../assets/images/Placement/card3.webp";

import tp_card1 from "../../../assets/images/Placement/tp_card1.webp";
import tp_card2 from "../../../assets/images/Placement/tp_card2.webp";
import tp_card3 from "../../../assets/images/Placement/tp_card3.webp";
import tp_card4 from "../../../assets/images/Placement/tp_card4.webp";
import tp_card5 from "../../../assets/images/Placement/tp_card5.webp";
import tp_card6 from "../../../assets/images/Placement/tp_card6.webp";

import cg_bicon from "../../../assets/images/Placement/cg_bicon.webp";
import cg_bicon1 from "../../../assets/images/Placement/cg_bicon1.webp";
import cg_bicon2 from "../../../assets/images/Placement/cg_bicon2.webp";
import cg_bicon3 from "../../../assets/images/Placement/cg_bicon3.webp";
import cg_bicon4 from "../../../assets/images/Placement/cg_bicon4.webp";

import cg_gicon1 from "../../../assets/images/Placement/cg_gicon1.webp";
import cg_gicon2 from "../../../assets/images/Placement/cg_gicon2.webp";
import cg_gicon3 from "../../../assets/images/Placement/cg_gicon3.webp";
import cg_gicon4 from "../../../assets/images/Placement/cg_gicon4.webp";
import cg_gicon from "../../../assets/images/Placement/cg_gicon.webp";

import II_card1 from "../../../assets/images/Placement/II_card1.webp";
import II_card2 from "../../../assets/images/Placement/II_card2.webp";
import II_card3 from "../../../assets/images/Placement/II_card3.webp";
import II_card4 from "../../../assets/images/Placement/II_card4.webp";
import II_card5 from "../../../assets/images/Placement/II_card5.webp";
import II_card6 from "../../../assets/images/Placement/II_card6.webp";



import staticCompaniesData from "./Data/companies_data.json";

const API_URL = ((typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')) ? 'http://localhost:8000' : (process.env.REACT_APP_API_URL || 'https://api.kongu.edu'));

const normalizeCategory = (cat) => {
  if (!cat) return "Core Companies";
  const c = String(cat).trim();
  const cLower = c.toLowerCase();
  if (cLower === "it companies" || cLower === "it company" || cLower === "it" || cLower === "cse_it") {
    return "IT Companies";
  }
  if (cLower === "core companies" || cLower === "core company" || cLower === "core" || cLower === "civil_core" || cLower === "eee_ece" || cLower === "mech_auto" || cLower === "bio_food_chem") {
    return "Core Companies";
  }
  return c;
};

// Deduplicate companies by name
const getUniqueCompanies = (list) => {
  const seen = new Set();
  return (list || []).filter((c) => {
    if (!c.name || seen.has(c.name.trim().toLowerCase())) return false;
    seen.add(c.name.trim().toLowerCase());
    return true;
  });
};

const companyLogos = require.context(
  "../../../assets/images/Placement/Companies",
  true,
  /\.(png|jpe?g|svg|webp)$/i
);

const logoKeys = companyLogos.keys();
const getLogo = (jsonPath) => {
  if (!jsonPath) return null;
  if (jsonPath.startsWith("http://") || jsonPath.startsWith("https://")) return jsonPath;
  if (jsonPath.startsWith("/uploads") || jsonPath.startsWith("/companies-assets")) {
    const backendHost = API_URL || 'http://localhost:8000';
    return `${backendHost}${jsonPath}`;
  }

  let clean = jsonPath;
  if (clean.startsWith("./")) clean = clean.replace("./", "");
  if (clean.startsWith("/")) clean = clean.replace("/", "");

  // 1. Try exact match first
  try {
    const webpackPath = `./${clean}`;
    const asset = companyLogos(webpackPath);
    if (asset) return asset;
  } catch (err) {}

  // 2. Try case-insensitive path match
  const cleanPathLower = `./${clean}`.toLowerCase();
  const exactKey = logoKeys.find((key) => key.toLowerCase() === cleanPathLower);
  if (exactKey) {
    try {
      return companyLogos(exactKey);
    } catch (err) {}
  }

  // 3. Fallback to matching by file basename
  const basename = clean.split("/").pop().toLowerCase();
  if (basename && basename !== "image.png" && basename !== "logo.png" && basename !== "image.webp") {
    const foundKey = logoKeys.find((key) => key.split("/").pop().toLowerCase() === basename);
    if (foundKey) {
      try {
        return companyLogos(foundKey);
      } catch (err) {}
    }
  }

  // 4. Fallback to live backend static route
  const backendHost = API_URL || 'http://localhost:8000';
  return `${backendHost}/companies-assets/${clean}`;
};




export const teamData = [
  {
    id: 1,
    name: "Mr. C. Chandramohan",
    role: "Dean",
    mobile: "96778 51471",
    img: teamDean,
  },
  {
    id: 2,
    name: "Mr. P. Dhakshinamoorthy",
    role: "Placement Officer",
    mobile: "9790004095",
    img: team1,
  },
  {
    id: 3,
    name: "Mr. S. Kavin",
    role: "Deputy Placement Officer",
    mobile: "9600777618",
    img: team2,
  },
  {
    id: 4,
    name: "Mr. P. Sukumar",
    role: "Deputy Placement Officer",
    mobile: "9629455327",
    img: team3,
  },
  {
    id: 5,
    name: "Mr. P. Dineshkumar",
    role: "Assistant Placement Officer",
    mobile: "7373675915",
    img: team4,
  },
];

const Placement = () => {
  const [activeCategory, setActiveCategory] = useState("IT Companies");
  const [companies, setCompanies] = useState(staticCompaniesData);
  const [tpcStats, setTpcStats] = useState({
    students_trained_annually: null,
    industry_partners: null,
    placement_success_rate: null,
    training_programs: null,
  });
  const [placementStatData, setPlacementStatData] = useState(null);
  const [latestPlacementYear, setLatestPlacementYear] = useState("2026-2027");

  useEffect(() => {
    fetch(`${API_URL}/kec/placement-summary`)
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data) && data.length > 0) {
          const dbYears = data
            .map((s) => s.year)
            .filter(Boolean)
            .sort((a, b) => {
              const aStart = parseInt(String(a).split("-")[0], 10) || 0;
              const bStart = parseInt(String(b).split("-")[0], 10) || 0;
              return bStart - aStart; // latest year first
            });
          if (dbYears.length > 0) {
            setLatestPlacementYear(dbYears[0]);
          }
        }
      })
      .catch(() => {});

    fetch(`${API_URL}/kec/tpc`)
      .then(res => res.json())
      .then(data => setTpcStats(data))
      .catch(() => {});

    fetch(`${API_URL}/kec/placement-stats`)
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data) && data.length > 0) {
          setPlacementStatData(data[0]); // most recent year first (ordered DESC)
        }
      })
      .catch(() => {});

    fetch(`${API_URL}/kec/companies`)
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data) && data.length > 0) {
          setCompanies(data);
        }
      })
      .catch(() => {});
  }, []);

  // Compute categories that have active visible companies
  const displayCategories = useMemo(() => {
    const catsSet = new Set();
    (companies || []).forEach(c => {
      if (c && !c.is_hidden && c.category) {
        catsSet.add(normalizeCategory(c.category));
      }
    });

    const list = Array.from(catsSet);
    const ordered = [];
    if (list.includes("IT Companies")) ordered.push("IT Companies");
    if (list.includes("Core Companies")) ordered.push("Core Companies");
    list.forEach(cat => {
      if (!ordered.includes(cat)) ordered.push(cat);
    });

    return ordered.length > 0 ? ordered : ["IT Companies", "Core Companies"];
  }, [companies]);

  // Ensure activeCategory points to a valid category in displayCategories
  useEffect(() => {
    if (displayCategories.length > 0 && !displayCategories.includes(activeCategory)) {
      setActiveCategory(displayCategories[0]);
    }
  }, [displayCategories, activeCategory]);

  const getRecruitersBySector = (sector) => {
    const cleanSector = (sector || "").trim();
    const visibleList = (companies || []).filter(c => !c.is_hidden);
    return getUniqueCompanies(
      visibleList.filter(c => normalizeCategory(c.category).trim() === cleanSector)
    );
  };

  return (
    <div className="placement-page">
      {/* HERO SECTION */}
      <Navbar />

      <section
        className="placement-hero"
        style={{ backgroundImage: `url(${heroImg})` }}
      >
        <div className="placement-overlay">
          <h1>Empowering Futures, Engineering Careers</h1>
          <p>
            Our mission is to bridge the gap between academic excellence and
            corporate demands, ensuring every student is industry-ready and
            poised for success.
          </p>
          <div className="hero-status-container">
            <Link
              to="/placement-details"
              state={{ tab: "Status" }}
              className="hero-status-moving-border"
              title={`View Placement Status ${latestPlacementYear}`}
            >
              <span className="moving-border-spin"></span>
              <div className="hero-status-inner">
                <span className="status-badge-icon">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
                    <polyline points="16 7 22 7 22 13" />
                  </svg>
                </span>
                <span className="status-badge-text">
                  Placement Status {latestPlacementYear}
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* TRAINING & PLACEMENT CELL */}
      <section className="placement-content container">
        <div className="content-left">
          <h2>Training & Placement Cell</h2>
          <p>
            The Training and Placement Cell at Kongu Engineering College is
            dedicated to providing students with the best opportunities for
            their professional careers. We work tirelessly to connect our
            talented students with leading industries, ensuring they are
            well-prepared to meet the challenges of the global workforce.
          </p>
          <p>
            We are committed to providing comprehensive training programs that
            enhance technical skills, soft skills, and overall employability.
            Our dedicated team works tirelessly to ensure that every student
            receives the guidance and support needed to launch a successful
            career.
          </p>

          <ul className="placement-points">
            <li>
              <strong>Career Guidance:</strong> Guidance and counselling to
              identify career goals, suitable courses, and relevant skills.
            </li>
            <li>
              <strong>Industry Connections:</strong> Collaborations with
              companies for internships, campus drives, and partnerships.
            </li>
            <li>
              <strong>Job Postings:</strong> Disseminates job openings and
              internships, reducing stress during job hunting.
            </li>
          </ul>
          <div className="know-more-wrapper">
            <a href="/placement-details" className="know-more-link">
              <span>KNOW MORE</span>
              <div className="arrow-circle">➜</div>
            </a>
          </div>
        </div>

        <div className="content-right">
          <div className="stats-bg"></div>
          <div className="stats-grid">
            <div className="stat-card orange">
              <img src={stat1} alt="Students" className="stat-icon" />

              <h3>{tpcStats.students_trained_annually !== null ? `${tpcStats.students_trained_annually}+` : '4000+'}</h3>
              <span>Students Trained Annually</span>
            </div>
            <div className="stat-card green">
              <img src={stat2} alt="Students" className="stat-icon" />

              <h3>{tpcStats.industry_partners !== null ? `${tpcStats.industry_partners}+` : '250+'}</h3>
              <span>Industry Partners</span>
            </div>
            <div className="stat-card purple">
              <img src={stat3} alt="Students" className="stat-icon" />

              <h3>{tpcStats.placement_success_rate !== null ? `${tpcStats.placement_success_rate}%` : '95%'}</h3>
              <span>Placement Success Rate</span>
            </div>
            <div className="stat-card blue">
              <img src={stat4} alt="Students" className="stat-icon" />

              <h3>{tpcStats.training_programs !== null ? `${tpcStats.training_programs}+` : '50+'}</h3>
              <span>Training Programs</span>
            </div>
          </div>
        </div>
      </section>

      {/* MEET THE TEAM */}
      <section className="placement-team">
        <h2 className="team-title">Meet the Team</h2>

        <div className="team-grid">
          {teamData.map((member, index) => (
            <div className="team-card" key={index}>
              <div className="img-box">
                <img src={member.img} alt={member.name} />
              </div>
              <div className="team-info">
                <h4>{member.name}</h4>
                <p>{member.role}</p>
                {member.mobile && (
                  <p className="team-mobile">
                    📞 <a href={`tel:${member.mobile}`}>{member.mobile}</a>
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PLACEMENT & TRAINING CONTACT DETAILS */}
      <section className="placement-contact-details-section">
        <div className="container">
          <div className="contact-section-header">
            <h2 className="contact-main-heading">
              Placement &amp; Training Cell Contacts
            </h2>
            <p className="contact-sub-heading">
              Connect directly with our dedicated placement and training officers for recruitment, internships, and partnerships
            </p>
          </div>

          <div className="placement-officers-grid">
            {/* Placement Cell Column */}
            <div className="officers-card">
              <div className="officers-card-header placement-header">
                <div className="header-icon-box blue">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="7" width="20" height="14" rx="2" ry="2"/>
                    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
                  </svg>
                </div>
                <div>
                  <h3>Placement Cell</h3>
                  <span>Corporate Relations &amp; Placements</span>
                </div>
              </div>

              <div className="officers-list">
                <div className="officer-item">
                  <div className="officer-name-role">
                    <h4>Mr. C. Chandramohan</h4>
                    <span className="officer-designation">Dean</span>
                  </div>
                  <div className="officer-contacts">
                    <a href="tel:9677851471" className="contact-chip mobile">
                      <span className="chip-label">Mobile:</span> 96778 51471
                    </a>
                  </div>
                </div>

                <div className="officer-item">
                  <div className="officer-name-role">
                    <h4>Mr. P. Dhakshinamoorthy</h4>
                    <span className="officer-designation">Placement Officer</span>
                  </div>
                  <div className="officer-contacts">
                    <a href="tel:9790004095" className="contact-chip mobile">
                      <span className="chip-label">Mobile:</span> 9790004095
                    </a>
                    <a href="tel:04294226644" className="contact-chip phone">
                      <span className="chip-label">Phone:</span> 04294 – 226644
                    </a>
                  </div>
                </div>

                <div className="officer-item">
                  <div className="officer-name-role">
                    <h4>Mr. S. Kavin</h4>
                    <span className="officer-designation">Deputy Placement Officer</span>
                  </div>
                  <div className="officer-contacts">
                    <a href="tel:9600777618" className="contact-chip mobile">
                      <span className="chip-label">Mobile:</span> 9600777618
                    </a>
                  </div>
                </div>

                <div className="officer-item">
                  <div className="officer-name-role">
                    <h4>Mr. P. Sukumar</h4>
                    <span className="officer-designation">Deputy Placement Officer</span>
                  </div>
                  <div className="officer-contacts">
                    <a href="tel:9629455327" className="contact-chip mobile">
                      <span className="chip-label">Mobile:</span> 9629455327
                    </a>
                  </div>
                </div>

                <div className="officer-item">
                  <div className="officer-name-role">
                    <h4>Mr. P. Dineshkumar</h4>
                    <span className="officer-designation">Assistant Placement Officer</span>
                  </div>
                  <div className="officer-contacts">
                    <a href="tel:7373675915" className="contact-chip mobile">
                      <span className="chip-label">Mobile:</span> 7373675915
                    </a>
                  </div>
                </div>

                <div className="officer-item">
                  <div className="officer-name-role">
                    <h4>Mr. G. Srivaths Karthic</h4>
                    <span className="officer-designation">Assistant Placement Officer</span>
                  </div>
                  <div className="officer-contacts">
                    <a href="tel:9442751513" className="contact-chip mobile">
                      <span className="chip-label">Mobile:</span> 9442751513
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Training Cell Column */}
            <div className="officers-card">
              <div className="officers-card-header training-header">
                <div className="header-icon-box green">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
                    <path d="M6 12v5c3 3 9 3 12 0v-5"/>
                  </svg>
                </div>
                <div>
                  <h3>Training Cell</h3>
                  <span>Technical &amp; Soft Skill Development</span>
                </div>
              </div>

              <div className="officers-list">
                <div className="officer-item">
                  <div className="officer-name-role">
                    <h4>Dr. N. Shanthi</h4>
                    <span className="officer-designation">Training Officer</span>
                  </div>
                  <div className="officer-contacts">
                    <a href="tel:9842013355" className="contact-chip mobile">
                      <span className="chip-label">Mobile:</span> 9842013355
                    </a>
                    <a href="tel:04294226262" className="contact-chip phone">
                      <span className="chip-label">Phone:</span> 04294 – 226262
                    </a>
                  </div>
                </div>

                <div className="officer-item">
                  <div className="officer-name-role">
                    <h4>Mr. D. Vijay Anand</h4>
                    <span className="officer-designation">Assistant Training Officer</span>
                  </div>
                  <div className="officer-contacts">
                    <a href="tel:9942013143" className="contact-chip mobile">
                      <span className="chip-label">Mobile:</span> 9942013143
                    </a>
                  </div>
                </div>

                <div className="officer-item">
                  <div className="officer-name-role">
                    <h4>Mr. B. Bizu</h4>
                    <span className="officer-designation">Assistant Training Officer</span>
                  </div>
                  <div className="officer-contacts">
                    <a href="tel:9865165228" className="contact-chip mobile">
                      <span className="chip-label">Mobile:</span> 9865165228
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* COMMUNICATION ADDRESS CARDS (3RD IMAGE STYLE) */}
          <div className="comm-address-box">
            <div className="comm-address-header">
              <h2 className="comm-address-title">Communication Address</h2>
            </div>

            <div className="comm-cards-grid">
              {/* Card 1: Office Location */}
              <div className="comm-info-card">
                <div className="comm-card-icon-box location-box">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                    <circle cx="12" cy="10" r="3"/>
                  </svg>
                </div>
                <div className="comm-card-content">
                  <h4>Office Location</h4>
                  <span className="comm-card-subtitle">Placement &amp; Training Cell</span>
                  <p>
                    Kongu Engineering College,<br />
                    Perundurai, Erode – 638 060,<br />
                    Tamil Nadu, India.
                  </p>
                </div>
              </div>

              {/* Card 2: Phone & Fax */}
              <div className="comm-info-card">
                <div className="comm-card-icon-box phone-box">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                  </svg>
                </div>
                <div className="comm-card-content">
                  <h4>Phone &amp; Fax</h4>
                  <span className="comm-card-subtitle">Contact Numbers</span>
                  <div className="comm-detail-row">
                    <span className="dept-tag">Placement Cell</span>
                    <div className="detail-line"><strong>Phone:</strong> <a href="tel:04294226564">04294 - 226 564</a></div>
                    <div className="detail-line"><strong>Fax:</strong> 04294 – 220087</div>
                  </div>
                  <div className="comm-detail-row" style={{ marginTop: '14px', paddingTop: '10px', borderTop: '1px dashed #e2e8f0' }}>
                    <span className="dept-tag">Training Cell</span>
                    <div className="detail-line"><strong>Phone:</strong> <a href="tel:04294226262">04294 - 226 262</a></div>
                    <div className="detail-line"><strong>Fax:</strong> 04294 – 220087</div>
                  </div>
                </div>
              </div>

              {/* Card 3: Email Support */}
              <div className="comm-info-card">
                <div className="comm-card-icon-box email-box">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="4" width="20" height="16" rx="2"/>
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
                  </svg>
                </div>
                <div className="comm-card-content">
                  <h4>Email Support</h4>
                  <span className="comm-card-subtitle">Official Enquiries</span>
                  <div className="comm-detail-row">
                    <span className="dept-tag">Placement Cell</span>
                    <div className="email-links">
                      <a href="mailto:placement@kongu.edu">placement@kongu.edu</a>
                      <a href="mailto:placement@kongu.ac.in">placement@kongu.ac.in</a>
                    </div>
                  </div>
                  <div className="comm-detail-row" style={{ marginTop: '14px', paddingTop: '10px', borderTop: '1px dashed #e2e8f0' }}>
                    <span className="dept-tag">Training Cell</span>
                    <div className="email-links">
                      <a href="mailto:training@kongu.edu">training@kongu.edu</a>
                      <a href="mailto:training@kongu.ac.in">training@kongu.ac.in</a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="placement-section">
        <div className="wave-bg"></div>

        <div className="container">
          <h2 className="placement-stats-main-heading">
            <span className="heading-vertical-bar"></span>
            Placement Statistics {placementStatData ? placementStatData.year.replace('-', ' - ') : '2025 - 2026'}
          </h2>
          <p className="placement-stats-subtitle">
            A comprehensive overview of our placement performance
          </p>
          <div className="stats-wrapper">
            <div className="ps-stat-card green">
              <div className="card-bg"></div>

              <h4>Total Companies Visited</h4>

              <div className="card-icon">
                <img src={card1} alt="Companies Visited Icon" />
              </div>

              <div className="Placement-stat-valu">{placementStatData ? placementStatData.total_companies_visited : 339}</div>
            </div>

            <div className="ps-stat-card blue center">
              <div className="card-bg"></div>

              <h4>Total Students Placed</h4>

              <div className="card-icon">
                <img src={card2} alt="Students Placed Icon" />
              </div>

              <div className="Placement-stat-valu">{placementStatData ? placementStatData.total_students_placed : 1399}</div>
            </div>

            <div className="ps-stat-card green">
              <div className="card-bg"></div>

              <h4>Highest LPA</h4>

              <div className="card-icon">
                <img src={card3} alt="Highest LPA Icon" />
              </div>

              <div className="Placement-stat-value">{placementStatData ? `${placementStatData.highest_lpa} LPA` : '61.21 LPA'}</div>
            </div>
          </div>
        </div>
      </section>

      <section className="recruiters-section">
        <div className="recruiters-container">
          <h2 className="placement-stats-main-heading">
            <span className="heading-vertical-bar"></span>
            Recruiting Companies
          </h2>

          {/* Category Filter Tabs (Dynamic Categories) */}
          <div className="dept-nav main-nav">
            {displayCategories.map((sector) => (
              <button
                key={sector}
                className={activeCategory === sector ? "active" : ""}
                onClick={() => setActiveCategory(sector)}
              >
                {sector}
              </button>
            ))}
          </div>

          {/* Company Logos Grid */}
          <div className="company-grid-container">
            {getRecruitersBySector(activeCategory).length === 0 ? (
              <div style={{ gridColumn: '1 / -1', padding: '40px 20px', textAlign: 'center', color: '#64748b', fontSize: '0.95rem', fontWeight: 500 }}>
                No recruiting companies currently listed under {activeCategory}.
              </div>
            ) : (
              getRecruitersBySector(activeCategory).map((company, index) => {
                const logoSrc = getLogo(company.logo);
                return (
                  <div className="company-info-box" key={company.id || index}>
                    <img
                      src={logoSrc}
                      alt={`Logo of ${company.name}`}
                      onError={(e) => {
                        let clean = company.logo || '';
                        if (clean.startsWith("./")) clean = clean.replace("./", "");
                        if (clean.startsWith("/")) clean = clean.replace("/", "");
                        const backendHost = API_URL || 'http://localhost:8000';
                        const fallback = `${backendHost}/companies-assets/${clean}`;
                        if (e.target.src !== fallback) {
                          e.target.src = fallback;
                        } else {
                          e.target.style.display = 'none';
                          if (e.target.nextSibling) {
                            e.target.nextSibling.style.display = 'flex';
                          }
                        }
                      }}
                    />
                    <div className="company-logo-fallback" style={{ display: 'none', width: '100%', height: '100%', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', color: '#003d5b', fontSize: '0.85rem', textAlign: 'center', padding: '8px', wordBreak: 'break-word', overflowWrap: 'break-word', lineHeight: 1.25, boxSizing: 'border-box' }}>
                      {company.name}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </section>

      <section className="training-section">
        <h2 className="placement-stats-main-heading">
          <span className="heading-vertical-bar"></span>
          Training Programs
        </h2>
        <p className="section-subtitle">
          We prepare our students to be industry-ready from day one through a
          structured training curriculum
        </p>

        <div className="training-grid">
          <div className="training-card">
            <div className="icon">
              <img src={tp_card1} alt="Technical Skills" />
            </div>
            <h3>Aptitude Training</h3>
            <p>
              Quantitative aptitude, logical reasoning, verbal ability, and
              analytical skills development
            </p>
            <ul>
              <li>⭐ Weekly mock tests</li>
              <li>⭐ Performance analytics</li>
              <li>⭐ Personalized feedback</li>
            </ul>
          </div>

          <div className="training-card">
            <div className="icon">
              <img src={tp_card2} alt="Technical Skills" />
            </div>
            <h3>Technical Skills</h3>
            <p>
              Programming, data structures, algorithms, web development, and
              emerging technologies
            </p>
            <ul>
              <li>⭐ Coding bootcamps</li>
              <li>⭐ Hackathons</li>
              <li>⭐ Project-based learning</li>
            </ul>
          </div>

          <div className="training-card">
            <div className="icon">
              <img src={tp_card3} alt="Technical Skills" />
            </div>
            <h3>Soft Skills</h3>
            <p>
              Communication, teamwork, leadership, time management, and
              professional etiquette
            </p>
            <ul>
              <li>⭐ Group discussions</li>
              <li>⭐ Public speaking</li>
              <li>⭐ Personality development</li>
            </ul>
          </div>

          <div className="training-card">
            <div className="icon">
              <img src={tp_card4} alt="Technical Skills" />
            </div>
            <h3>Resume Building</h3>
            <p>
              Professional resume writing, LinkedIn profile optimization, and
              portfolio development
            </p>
            <ul>
              <li>⭐ One-on-one sessions</li>
              <li>⭐ ATS-friendly formats</li>
              <li>⭐ Expert review</li>
            </ul>
          </div>

          <div className="training-card">
            <div className="icon">
              <img src={tp_card5} alt="Technical Skills" />
            </div>
            <h3>Mock Interviews</h3>
            <p>
              Technical interviews, HR rounds, group discussions, and case study
              analysis
            </p>
            <ul>
              <li>⭐ Industry experts</li>
              <li>⭐ Video feedback </li>
              <li>⭐ Multiple rounds</li>
            </ul>
          </div>

          <div className="training-card">
            <div className="icon">
              <img src={tp_card6} alt="Technical Skills" />
            </div>
            <h3>Coding Practice</h3>
            <p>
              Daily coding challenges, competitive programming, and algorithm
              optimization
            </p>
            <ul>
              <li>⭐ Online platforms</li>
              <li>⭐ Contest participation</li>
              <li>⭐ Peer learning</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="journey-section">
        <h2 className="journey-title">Training Journey (Year-wise)</h2>

        <div className="timeline">
          <div className="timeline-item right">
            <div className="content">
              <h3>First Year</h3>
              <p>
                Foundation building, basic aptitude training, communication
                skills development
              </p>
            </div>
            <div className="dot blue">1</div>
          </div>

          <div className="timeline-item left">
            <div className="dot orange">2</div>
            <div className="content">
              <h3>Second Year</h3>
              <p>
                Technical skill enhancement, programming practice, project-based
                learning
              </p>
            </div>
          </div>

          <div className="timeline-item right">
            <div className="content">
              <h3>Third Year</h3>
              <p>
                Advanced technical training, resume building, internship
                preparation, soft skills
              </p>
            </div>
            <div className="dot purple">3</div>
          </div>

          <div className="timeline-item left">
            <div className="dot green">4</div>
            <div className="content">
              <h3>Final Year</h3>
              <p>
                Intensive placement training, mock interviews, company-specific
                preparation, career guidance
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="career-section" style={{ textAlign: 'center' }}>
        <h2 className="placement-stats-main-heading">
          <span className="heading-vertical-bar"></span>
          Career Guidance &amp; Higher Studies Cell
        </h2>
        <p className="section-subtitle" style={{ textAlign: 'center' }}>
          Empowering students to make informed decisions about their future
          career paths
        </p>

        <div className="career-grid"> 
          <div className="career-card blue">
            <div className="card-header">
              <span className="emoji">
                <img
                  src={cg_bicon}
                  alt="One-on-One Mentoring"
                  className="feature-icon"
                />
              </span>
              <h3>Career Counseling</h3>
            </div>

            <p className="card-desc">
              Our experienced career counselors provide personalized guidance to
              help you make informed decisions about your professional journey.
              We assess your strengths, interests, and goals to chart the best
              career path for you.
            </p>

            <div className="feature">
              <span className="cg_icon">
                <img src={cg_bicon1} alt="One-on-One Mentoring" />
              </span>
              <div>
                <h4>One-on-One Mentoring</h4>
                <p>
                  Personalized career counseling sessions with industry experts
                </p>
              </div>
            </div>

            <div className="feature">
              <span className="cg_icon">
                <img src={cg_bicon2} alt="One-on-One Mentoring" />
              </span>
              <div>
                <h4>Career Assessment</h4>
                <p>
                  Psychometric tests and aptitude analysis for career clarity
                </p>
              </div>
            </div>

            <div className="feature">
              <span className="cg_icon">
                <img src={cg_bicon3} alt="One-on-One Mentoring" />
              </span>
              <div>
                <h4>Career Path Planning</h4>
                <p>
                  Strategic roadmap development for long-term career success
                </p>
              </div>
            </div>

            <div className="feature">
              <span className="cg_icon">
                <img src={cg_bicon4} alt="One-on-One Mentoring" />
              </span>
              <div>
                <h4>Industry Insights</h4>
                <p>Latest trends and opportunities across various sectors</p>
              </div>
            </div>
          </div>

          <div className="career-card green">
            <div className="card-header">
              <span className="emoji">
                <img
                  src={cg_gicon}
                  alt="One-on-One Mentoring"
                  className="feature-icon"
                />
              </span>
              <h3>Higher Studies Guidance</h3>
            </div>

            <p className="card-desc">
              Planning to pursue higher education? Our dedicated team provides
              comprehensive support for students aspiring to study in India or
              abroad, including test preparation, university selection, and
              application assistance.
            </p>

            <div className="feature">
              <span className="cg_icon">
                <img src={cg_gicon1} alt="One-on-One Mentoring" />
              </span>
              <div>
                <h4>GATE Preparation</h4>
                <p>Comprehensive coaching and study materials for GATE exam</p>
              </div>
            </div>

            <div className="feature">
              <span className="cg_icon">
                <img src={cg_gicon2} alt="One-on-One Mentoring" />
              </span>
              <div>
                <h4>GRE/GMAT Coaching</h4>
                <p>Expert guidance for international university admissions</p>
              </div>
            </div>

            <div className="feature">
              <span className="cg_icon">
                <img src={cg_gicon3} alt="One-on-One Mentoring" />
              </span>
              <div>
                <h4>CAT/MAT Preparation</h4>
                <p>Management entrance exam training and mock tests</p>
              </div>
            </div>

            <div className="feature">
              <span className="cg_icon">
                <img src={cg_gicon4} alt="One-on-One Mentoring" />
              </span>
              <div>
                <h4>IELTS/TOEFL Training</h4>
                <p>English proficiency test preparation for abroad studies</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="industry-section">
        <h2>Industry–Institute Interaction</h2>
        <p className="subtitle">
          Building strong partnerships with leading industries to provide
          real-world exposure and opportunities
        </p>

        <div className="industry-grid">
          <div className="industry-card blue">
            <div className="II-card-header">
              <span className="II_card_img">
                <img src={II_card1} alt="One-on-One Mentoring" />
              </span>
              <h3>Industry Partnerships</h3>
            </div>

            <div className="card-body">
              <p>
                Strategic collaborations with leading companies for mutual
                growth and knowledge exchange
              </p>
              <ul>
                <li>50+ Active MoUs with industries</li>
                <li>Joint research projects</li>
                <li>Technology transfer programs</li>
              </ul>
            </div>
          </div>

          <div className="industry-card purple">
            <div className="II-card-header">
              <span className="II_card_img">
                <img src={II_card2} alt="One-on-One Mentoring" />
              </span>
              <h3>Internship Programs</h3>
            </div>
            <div className="card-body">
              <p>
                Facilitating valuable internship opportunities for hands-on
                industry experience
              </p>
              <ul>
                <li>1500+ internships annually</li>
                <li>Summer and winter programs</li>
                <li>Stipend-based opportunities</li>
              </ul>
            </div>
          </div>

          <div className="industry-card green">
            <div className="II-card-header">
              <span className="II_card_img">
                <img src={II_card3} alt="One-on-One Mentoring" />
              </span>
              <h3>Guest Lectures</h3>
            </div>
            <div className="card-body">
              <p>
                Regular sessions by industry experts sharing insights and best
                practices
              </p>
              <ul>
                <li>100+ expert sessions yearly</li>
                <li>Technical and motivational talks</li>
                <li>Interactive Q&A sessions</li>
              </ul>
            </div>
          </div>

          <div className="industry-card orange">
            <div className="II-card-header">
              <span className="II_card_img">
                <img src={II_card4} alt="One-on-One Mentoring" />
              </span>
              <h3>Industrial Visits</h3>
            </div>
            <div className="card-body">
              <p>
                Organized tours to manufacturing units and corporate offices for
                practical exposure
              </p>
              <ul>
                <li>40+ visits per academic year</li>
                <li>Manufacturing and IT sectors</li>
                <li>Hands-on demonstrations</li>
              </ul>
            </div>
          </div>

          <div className="industry-card pink">
            <div className="II-card-header">
              <span className="II_card_img">
                <img src={II_card5} alt="One-on-One Mentoring" />
              </span>
              <h3>Live Projects</h3>
            </div>
            <div className="card-body">
              <p>
                Real-world project assignments from industry partners for
                practical learning
              </p>
              <ul>
                <li>200+ projects completed</li>
                <li>Industry mentorship provided</li>
                <li>Portfolio building opportunity</li>
              </ul>
            </div>
          </div>

          <div className="industry-card violet">
            <div className="II-card-header">
              <span className="II_card_img">
                <img src={II_card6} alt="One-on-One Mentoring" />
              </span>
              <h3>Workshops & Seminars</h3>
            </div>
            <div className="card-body">
              <p>
                Skill development programs and technical seminars conducted by
                industry professionals
              </p>
              <ul>
                <li>80+ workshops annually</li>
                <li>Latest technology trends</li>
                <li>Certification programs</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default Placement;

