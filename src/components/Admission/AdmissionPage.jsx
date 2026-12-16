import React, { useState, useEffect } from "react";
import "./admission.css";
import { Link } from "react-router-dom";

// Reuse Header & Footer
import Navbar from "../HomePage/navbar/Navbar";
import Footer from "../HomePage/Footer/Footer";

// ✅ IMPORT THE FORM
import AdmissionForm from "../AdmissionForm/AdmissionForm";
import brochurePdf from "../../assets/docs/KEC admission.pdf";
import admissionHero from "../../assets/images/AdmissionForm/admissionhero.webp";
import { API_URL, fetchJsonWithFallback, normalizeApiUrl } from "../../config/api";

const readSessionJson = (key, fallback) => {
  try {
    const raw = sessionStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

const AdmissionPage = () => {
  const [activeTab, setActiveTab] = useState("ug");
  const [openFaq, setOpenFaq] = useState(null);
  const [activeBrochure, setActiveBrochure] = useState(() => readSessionJson("kec_admission_brochure_v1", null));
  const [brochureBaseUrl, setBrochureBaseUrl] = useState(() => readSessionJson("kec_admission_brochure_base_v1", API_URL));
  const [admissionStats, setAdmissionStats] = useState(() => readSessionJson("kec_admission_stats_v1", []));
  const [brochureLoaded, setBrochureLoaded] = useState(() => Boolean(readSessionJson("kec_admission_brochure_v1", null)));
  const [statsLoaded, setStatsLoaded] = useState(() => {
    const cached = readSessionJson("kec_admission_stats_v1", null);
    return Array.isArray(cached) && cached.length > 0;
  });

  // ✅ STATE TO CONTROL THE FORM POPUP
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);

    // Fetch dynamic admission brochure from API (falls back to api.kongu.edu on localhost)
    const fetchBrochure = async () => {
      try {
        const { data: json, baseUrl } = await fetchJsonWithFallback("/kec/admission/brochures?include_hidden=false");
        if (json.data && json.data.length > 0) {
          // Sort to guarantee the latest academic year is always picked
          const sorted = [...json.data].sort((a, b) => {
            const yearA = parseInt((a.academic_year || "").toString().replace(/[^0-9]/g, "").slice(0, 4), 10) || 0;
            const yearB = parseInt((b.academic_year || "").toString().replace(/[^0-9]/g, "").slice(0, 4), 10) || 0;
            return yearB - yearA;
          });
          setActiveBrochure(sorted[0]);
          setBrochureBaseUrl(baseUrl);
          try {
            sessionStorage.setItem("kec_admission_brochure_v1", JSON.stringify(sorted[0]));
            sessionStorage.setItem("kec_admission_brochure_base_v1", JSON.stringify(baseUrl));
          } catch {}
        }
      } catch (err) {
        console.warn("Could not load dynamic brochure, using local fallback", err);
      } finally {
        setBrochureLoaded(true);
      }
    };

    // Fetch dynamic admission stats from API (falls back to api.kongu.edu on localhost)
    const fetchAdmissionStats = async () => {
      try {
        const { data: json } = await fetchJsonWithFallback("/kec/admission/datas?include_hidden=false");
        if (json.data && Array.isArray(json.data)) {
          setAdmissionStats(json.data);
          try {
            sessionStorage.setItem("kec_admission_stats_v1", JSON.stringify(json.data));
          } catch {}
        }
      } catch (err) {
        console.warn("Could not load dynamic admission stats", err);
      } finally {
        setStatsLoaded(true);
      }
    };

    fetchBrochure();
    fetchAdmissionStats();
  }, []);

  const formatYear = (yr) => {
    if (!yr) return brochureLoaded ? "2027-28" : "\u00A0";
    const match = yr.match(/^(\d{4})-(\d{4})$/);
    if (match) {
      return `${match[1]}-${match[2].slice(-2)}`;
    }
    return yr;
  };

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  // --- Course Data ---
  const courses = {
    ug: [
      { name: "B.E. Civil Engineering", link: "/civil" },
      { name: "B.E. Mechanical Engineering", link: "/mech" },
      { name: "B.E. Electronics and Communication Engineering", link: "/ece" },
      { name: "B.E. Computer Science and Engineering", link: "/cse" },
      { name: "B.Tech Chemical Engineering", link: "/chem" },
      { name: "B.E. Electrical and Electronics Engineering", link: "/eee" },
      { name: "B.E. Electronics and Instrumentation Engineering", link: "/eie" },
      { name: "B.Tech Information Technology", link: "/it" },
      { name: "B.E. Mechatronics Engineering", link: "/mts" },
      { name: "B.Tech Food Technology", link: "/foodtech" },
      { name: "B.E. Automobile Engineering", link: "/auto" },
      { name: "B.E. Computer Science and Design", link: "/csd" },
      { name: "B.Tech Artificial Intelligence and Machine Learning", link: "/aiml" },
      { name: "B.Tech Artificial Intelligence and Data Science", link: "/aids" },
      { name: "B.E. Electronics Engineering (VLSI Design and Technology)*", link: "/" },
      { name: "B.Arch Architecture", link: "/architecture" },
    ],
    pg: [
      { name: "M.E. Computer Science and Engineering", link: "/cse" },
      { name: "M.E. VLSI Design", link: "/ece" },
      { name: "M.E. Structural Engineering", link: "/civil" },
      { name: "M.Tech Food Technology", link: "/foodtech" },
      { name: "M.E. Robotics and Artificial Intelligence*", link: "/mts" },
      { name: "M.E. Power and Energy Engineering*", link: "/eee" },
      { name: "M.E. Material Science and Engineering*", link: "/mech" },
      { name: "M.Tech Cyber Security*", link: "/it" },
      { name: "Master of Business Administration (MBA)", link: "/mba" },
      { name: "Master of Computer Applications (MCA)", link: "/mca" },
    ],
    applied: [
      { name: "B.Sc Computer Systems and Design", link: "/ctug" },
      { name: "B.Sc Information Systems", link: "/ctug" },
      { name: "B.Sc Software Systems", link: "/ctug" },
      { name: "M.Sc Software Systems (5 Years Integrated)", link: "/ctpg" },
    ],
  };

  const faqs = [
    {
      q: "What is the TNEA Counseling Code for KEC?",
      a: "The TNEA Counseling Code for Kongu Engineering College is 2711.",
    },
    {
      q: "Are hostel facilities available for all students?",
      a: "Yes, KEC provides separate, fully equipped hostels for boys and girls with amenities like Wi-Fi, gym, and 24/7 medical support.",
    },
    {
      q: "How are the placements at KEC?",
      // ✅ UPDATED: Shows Current (25-26) and Previous (24-25) Stats
      a: "Placements are excellent. For the academic year 2025-26, we have already secured 1637+ offers with a highest package of 61.21 LPA. In the academic year 2024-25, we achieved 1693 offers with a highest package of 61.21 LPA.",
    },
    {
      q: "Is there transport facility available?",
      a: "Yes, we operate a fleet of buses covering Erode, Tirupur, Salem, Karur, and nearby districts for day scholars.",
    },
    {
      q: "How can I contact the admission office?",
      a: "You can reach the admission cell at +91 94430 20583 or email us at registrar@kongu.ac.in.",
    },
  ];

  return (
    <div className="admission-page-wrapper">
      <Navbar />

      {/* 1. HERO SECTION */}
      <section
        className="admission-hero"
        style={{ "--hero-bg": `url(${admissionHero})` }}
      >
        <div className="hero-content admission-hero-content">
          <h1 className="admission-hero-title">
            <span className="hero-title-main">Admission Enquiry</span>
            <span className="hero-title-year">{formatYear(activeBrochure?.academic_year)}</span>
          </h1>
          <p className="admission-hero-desc">
            NAAC A++ Accredited | Affiliated to Anna University | <br />
            AICTE Approved
          </p>
          <div className="hero-btns admission-hero-btns">
            <button
              className="btn-primary adm-btn"
              onClick={() => {
                window.open(
                  "https://kec.linways.com/v4/adm-applicant/eqf?ddf=22&smId=NNA7uIb6Fk",
                  "_blank",
                  "noopener,noreferrer"
                );
              }}
            >
              UG Registration
            </button>
            <button
              className="btn-primary adm-btn"
              onClick={() => {
                window.open(
                  "https://kec.linways.com/v4/adm-applicant/eqf?ddf=23&smId=NNA7uIb6Fk",
                  "_blank",
                  "noopener,noreferrer"
                );
              }}
            >
              PG Registration
            </button>
            <button
              className="btn-outline adm-btn"
              onClick={() => {
                if (activeBrochure?.file_path) {
                  const pdfUrl = activeBrochure.file_path.startsWith("http")
                    ? normalizeApiUrl(activeBrochure.file_path, brochureBaseUrl)
                    : `${brochureBaseUrl}${activeBrochure.file_path}`;
                  window.open(pdfUrl, "_blank", "noopener,noreferrer");
                } else {
                  const link = document.createElement("a");
                  link.href = brochurePdf;
                  link.download = "KEC_Admission_Brochure.pdf";
                  link.click();
                }
              }}
            >
              Download Brochure
            </button>{" "}
          </div>
        </div>
      </section>

      {/* 2. STATS STRIP */}
      <div className="stats-strip admission-stats-strip">
        {admissionStats && admissionStats.length > 0 ? (
          admissionStats.map((stat, idx) => (
            <div className="stat-box" key={stat.id || idx}>
              <h2>{stat.metric_value}</h2>
              <span>
                {stat.academic_year ? (
                  <>
                    {stat.academic_year} <br />
                    {stat.metric_title}
                  </>
                ) : (
                  stat.metric_title
                )}
              </span>
            </div>
          ))
        ) : !statsLoaded ? (
          <>
            {[0, 1, 2, 3].map((idx) => (
              <div className="stat-box" key={idx} style={{ opacity: 0.45 }}>
                <h2>&nbsp;</h2>
                <span>Loading...<br />&nbsp;</span>
              </div>
            ))}
          </>
        ) : (
          <>
            <div className="stat-box">
              <h2>43 Years</h2>
              <span>Of Excellence</span>
            </div>
            <div className="stat-box">
              <h2>1829+</h2>
              <span>
                Academic Year 2025 - 2026 <br />Offers Made
              </span>
            </div>
            <div className="stat-box">
              <h2>61.21 LPA</h2>
              <span>
                Academic Year 2025 - 2026 <br />Highest Salary
              </span>
            </div>
            <div className="stat-box">
              <h2>409</h2>
              <span>
                Academic Year 2025 - 2026 <br />Companies Visited
              </span>
            </div>
          </>
        )}
      </div>

      {/* 3. PROGRAM EXPLORER */}
      <div className="section-container">
        <div className="section-header">
          <h2>Programmes Offered</h2>
          <p>Click on any course to view the department details.</p>
        </div>

        <div className="tabs-nav">
          <button
            className={`tab-btn ${activeTab === "ug" ? "active" : ""}`}
            onClick={() => setActiveTab("ug")}
          >
            Undergraduate
          </button>
          <button
            className={`tab-btn ${activeTab === "pg" ? "active" : ""}`}
            onClick={() => setActiveTab("pg")}
          >
            Postgraduate
          </button>
          <button
            className={`tab-btn ${activeTab === "applied" ? "active" : ""}`}
            onClick={() => setActiveTab("applied")}
          >
            Applied Sciences
          </button>
        </div>

        <div className="course-grid admission-course-grid">
          {courses[activeTab].map((course, index) => (
            <Link to={course.link} key={index} className="course-link">
              <div className="course-card">
                <div className="course-icon">🎓</div>
                <div className="course-info">
                  <h4>{course.name}</h4>
                  <span>View Department ➝</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* 4. ADMISSION PROCESS */}
      <div className="process-section">
        <div className="section-header">
          <h2>Admission Process</h2>
        </div>
        <div className="steps-container admission-steps-container">
          <div className="step-card">
            <div className="step-icon">1</div>
            <h4 className="step-title">Register</h4>
            <p className="step-desc">Create account on portal.</p>
          </div>
          <div className="step-card">
            <div className="step-icon">2</div>
            <h4 className="step-title">Apply</h4>
            <p className="step-desc">Fill form & upload docs.</p>
          </div>
          <div className="step-card">
            <div className="step-icon">3</div>
            <h4 className="step-title">Selection</h4>
            <p className="step-desc">Merit list / Counseling.</p>
          </div>
          <div className="step-card">
            <div className="step-icon">4</div>
            <h4 className="step-title">Enroll</h4>
            <p className="step-desc">Confirm your admission.</p>
          </div>
        </div>
      </div>

      {/* 5. FAQ SECTION */}
      <div className="section-container">
        <div className="section-header">
          <h2>Frequently Asked Questions</h2>
          <p>Everything you need to know about joining KEC.</p>
        </div>
        <div className="faq-container">
          {faqs.map((item, index) => (
            <div
              key={index}
              className={`faq-card ${openFaq === index ? "active" : ""}`}
              onClick={() => toggleFaq(index)}
            >
              <div className="faq-header">
                <h4 className="faq-question">{item.q}</h4>
                <span className="faq-icon">+</span>
              </div>
              <div className="faq-body">
                <p className="faq-answer">{item.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ✅ RENDER THE FORM (Hidden by default, shown when showForm is true) */}
      <AdmissionForm isOpen={showForm} onClose={() => setShowForm(false)} />

      <Footer />
    </div>
  );
};

export default AdmissionPage;