import React, { useState, useEffect } from "react";
import "./Contact.css";
import Navbar from "../../HomePage/navbar/Navbar";
import Footer from "../../HomePage/Footer/Footer";
import SEOHead from "../../Common/SEOHead";
import Contactimg from "../../../assets/images/aboutkec.webp";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaFax,
  FaMapMarkerAlt,
  FaClock,
  FaUniversity,
  FaUserGraduate,
  FaHandshake,
  FaUserShield,
  FaBuilding,
  FaBus,
  FaTrain,
  FaPlane,
} from "react-icons/fa";
import { MdOutlineAssignmentInd, MdAdminPanelSettings } from "react-icons/md";

const API_BASE = ((typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')) 
  ? 'http://localhost:8000' 
  : (process.env.REACT_APP_API_URL || 'https://api.kongu.edu'));

// Fallback department contacts
const DEFAULT_DEPARTMENTS = [
  {
    id: 1,
    department_name: "Administration",
    tag: "Main Office",
    institution_title: "KONGU ENGINEERING COLLEGE",
    institution_subtitle: "Autonomous Institution",
    reception_phones: "04294 - 226555, 226666, 226500",
    direct_phones: "",
    mobile_numbers: "",
    fax: "04294 - 220087",
    email: "principal@kongu.ac.in",
  },
  {
    id: 2,
    department_name: "Admission Enquiry",
    tag: "Admissions Desk",
    institution_title: "",
    institution_subtitle: "",
    reception_phones: "",
    direct_phones: "04294-226515 / 226517",
    mobile_numbers: "+91 9965277765 / +91 9443020583",
    fax: "",
    email: "",
  },
  {
    id: 3,
    department_name: "Placement Cell",
    tag: "Career & Placement",
    institution_title: "",
    institution_subtitle: "",
    reception_phones: "",
    direct_phones: "04294 - 226644, 226564",
    mobile_numbers: "",
    fax: "",
    email: "placement@kongu.ac.in",
  },
  {
    id: 4,
    department_name: "IIP Cell",
    tag: "Industry Partnership",
    institution_title: "",
    institution_subtitle: "",
    reception_phones: "",
    direct_phones: "04294 - 225777, 226642",
    mobile_numbers: "+91 9952460698",
    fax: "",
    email: "keciipc@kongu.ac.in",
  },
];

// Fallback hostel contacts
const DEFAULT_HOSTELS = [
  {
    id: 1,
    badge: "Associate Warden",
    name: "Dr. K. Kannan",
    scope: "All Hostels",
    phone: "04294 - 226602",
    is_featured: false,
  },
  {
    id: 2,
    badge: "Deputy Warden",
    name: "Dr. K. Manjula Rani",
    scope: "Girls Hostels",
    phone: "04294 - 226401",
    is_featured: false,
  },
  {
    id: 3,
    badge: "Manager",
    name: "Mr. K. M. Prakash",
    scope: "Administration",
    phone: "9965902006",
    is_featured: false,
  },
  {
    id: 4,
    badge: "Asst. Manager",
    name: "Ms. J. Balasaraswathi",
    scope: "Administration",
    phone: "9600162009",
    is_featured: false,
  },
  {
    id: 5,
    badge: "General Enquiry",
    name: "Hostel Office",
    scope: "Main Reception Desk",
    phone: "04294 - 226651",
    is_featured: true,
  },
];

const getDepartmentIcon = (name = "") => {
  const n = name.toLowerCase();
  if (n.includes("admission")) return <MdOutlineAssignmentInd className="cpg-card-icon" />;
  if (n.includes("placement")) return <FaUserGraduate className="cpg-card-icon" />;
  if (n.includes("iip") || n.includes("industry")) return <FaHandshake className="cpg-card-icon" />;
  return <MdAdminPanelSettings className="cpg-card-icon" />;
};

const getDepartmentIconClass = (name = "") => {
  const n = name.toLowerCase();
  if (n.includes("admission")) return "admission-bg";
  if (n.includes("placement")) return "placement-bg";
  if (n.includes("iip") || n.includes("industry")) return "iip-bg";
  return "admin-bg";
};

const Contact = () => {
  const [departments, setDepartments] = useState(DEFAULT_DEPARTMENTS);
  const [hostels, setHostels] = useState(DEFAULT_HOSTELS);

  useEffect(() => {
    const fetchContactData = async () => {
      try {
        const [deptRes, hostelRes] = await Promise.all([
          fetch(`${API_BASE}/kec/contact/departments`),
          fetch(`${API_BASE}/kec/contact/hostels`)
        ]);

        if (deptRes.ok) {
          const deptData = await deptRes.json();
          if (Array.isArray(deptData) && deptData.length > 0) {
            // Deduplicate by department_name or id
            const uniqueDepts = [];
            const seen = new Set();
            for (const item of deptData) {
              const key = (item.department_name || '').trim().toLowerCase();
              if (!seen.has(key)) {
                seen.add(key);
                uniqueDepts.push(item);
              }
            }
            setDepartments(uniqueDepts);
          }
        }

        if (hostelRes.ok) {
          const hostelData = await hostelRes.json();
          if (Array.isArray(hostelData) && hostelData.length > 0) {
            // Deduplicate by badge + name
            const uniqueHostels = [];
            const seen = new Set();
            for (const item of hostelData) {
              const key = `${(item.badge || '').trim().toLowerCase()}_${(item.name || '').trim().toLowerCase()}`;
              if (!seen.has(key)) {
                seen.add(key);
                uniqueHostels.push(item);
              }
            }
            setHostels(uniqueHostels);
          }
        }

      } catch (err) {
        // Fallbacks remain in place smoothly
      }
    };

    fetchContactData();
  }, []);

  return (
    <>
      <SEOHead
        title="Contact Us | Kongu Engineering College"
        description="Get in touch with Kongu Engineering College (KEC), Perundurai, Erode. Direct phone numbers, admission enquiry, department desks, hostel contacts, and campus directions."
        keywords="KEC Contact, Kongu Engineering College Address, KEC Admission Contact, KEC Placement Contact, KEC Hostel Phone"
      />
      <Navbar />

      <div className="cpg-wrapper">
        {/* Hero Section */}
        <section className="cpg-hero">
          <div className="cpg-hero-overlay"></div>
          <div className="cpg-hero-content">
            <span className="cpg-hero-badge">Direct Communication Directory</span>
            <h1 className="cpg-hero-title">Get In Touch</h1>
            <p className="cpg-hero-subtitle">
              We are here to help and answer any questions you might have about our programs, campus life, and admissions.
            </p>
          </div>
        </section>

        <div className="cpg-main-container">
          {/* Top Section: Quick Stats / Contact Badges */}
          <div className="cpg-quick-grid">
            <div className="cpg-quick-card">
              <div className="cpg-quick-icon-box">
                <FaMapMarkerAlt className="cpg-quick-icon" />
              </div>
              <div className="cpg-quick-text">
                <span className="cpg-quick-label">Campus Location</span>
                <p className="cpg-quick-val">Perundurai, Erode - 638060, Tamil Nadu</p>
              </div>
            </div>

            <div className="cpg-quick-card">
              <div className="cpg-quick-icon-box">
                <FaPhoneAlt className="cpg-quick-icon" />
              </div>
              <div className="cpg-quick-text">
                <span className="cpg-quick-label">General Enquiries</span>
                <p className="cpg-quick-val">
                  <a href="tel:04294226555">04294 - 226555</a>, <a href="tel:04294226666">226666</a>
                </p>
              </div>
            </div>

            <div className="cpg-quick-card">
              <div className="cpg-quick-icon-box">
                <FaEnvelope className="cpg-quick-icon" />
              </div>
              <div className="cpg-quick-text">
                <span className="cpg-quick-label">Official Email</span>
                <p className="cpg-quick-val">
                  <a href="mailto:principal@kongu.ac.in">principal@kongu.ac.in</a>
                </p>
              </div>
            </div>

            <div className="cpg-quick-card">
              <div className="cpg-quick-icon-box">
                <FaClock className="cpg-quick-icon" />
              </div>
              <div className="cpg-quick-text">
                <span className="cpg-quick-label">Office Timings</span>
                <p className="cpg-quick-val">Mon - Sat: 9:00 AM - 5:00 PM</p>
              </div>
            </div>
          </div>

          {/* Main 2-Column Section */}
          <div className="cpg-layout-grid">
            {/* Left Column: Department Contacts */}
            <div className="cpg-dept-col">
              <div className="cpg-heading-wrap">
                <h2 className="cpg-section-title">Department Contacts</h2>
                <p className="cpg-section-subtitle">Direct contact points for various administrative and operational cells</p>
              </div>

              <div className="cpg-cards-stack">
                {departments.map((dept) => (
                  <div key={dept.id || dept.department_name} className="cpg-dept-card">
                    <div className="cpg-card-header">
                      <div className={`cpg-card-icon-wrap ${getDepartmentIconClass(dept.department_name)}`}>
                        {getDepartmentIcon(dept.department_name)}
                      </div>
                      <div className="cpg-card-title-box">
                        <h3 className="cpg-card-title">{dept.department_name}</h3>
                        {dept.tag && <span className="cpg-card-tag">{dept.tag}</span>}
                      </div>
                    </div>
                    <div className="cpg-card-body">
                      {dept.institution_title && (
                        <div className="cpg-info-row">
                          <FaUniversity className="cpg-row-icon" />
                          <div>
                            <strong>{dept.institution_title}</strong>
                            {dept.institution_subtitle && (
                              <span className="cpg-info-subtext">{dept.institution_subtitle}</span>
                            )}
                          </div>
                        </div>
                      )}

                      {dept.reception_phones && (
                        <div className="cpg-info-row">
                          <FaPhoneAlt className="cpg-row-icon" />
                          <div>
                            <span className="cpg-info-label">Reception:</span>{" "}
                            {dept.reception_phones.split(",").map((num, idx, arr) => {
                              const clean = num.trim();
                              return (
                                <React.Fragment key={idx}>
                                  <a href={`tel:${clean.replace(/[^0-9]/g, "")}`}>{clean}</a>
                                  {idx < arr.length - 1 ? ", " : ""}
                                </React.Fragment>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {dept.direct_phones && (
                        <div className="cpg-info-row">
                          <FaPhoneAlt className="cpg-row-icon" />
                          <div>
                            <span className="cpg-info-label">Direct:</span>{" "}
                            {dept.direct_phones.split("/").map((num, idx, arr) => {
                              const clean = num.trim();
                              return (
                                <React.Fragment key={idx}>
                                  <a href={`tel:${clean.replace(/[^0-9]/g, "")}`}>{clean}</a>
                                  {idx < arr.length - 1 ? " / " : ""}
                                </React.Fragment>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {dept.mobile_numbers && (
                        <div className="cpg-info-row">
                          <FaPhoneAlt className="cpg-row-icon" />
                          <div>
                            <span className="cpg-info-label">Mobile:</span>{" "}
                            {dept.mobile_numbers.split("/").map((num, idx, arr) => {
                              const clean = num.trim();
                              return (
                                <React.Fragment key={idx}>
                                  <a href={`tel:${clean.replace(/[^0-9]/g, "")}`}>{clean}</a>
                                  {idx < arr.length - 1 ? " / " : ""}
                                </React.Fragment>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {dept.fax && (
                        <div className="cpg-info-row">
                          <FaFax className="cpg-row-icon" />
                          <div>
                            <span className="cpg-info-label">Fax:</span> {dept.fax}
                          </div>
                        </div>
                      )}

                      {dept.email && (
                        <div className="cpg-info-row">
                          <FaEnvelope className="cpg-row-icon" />
                          <div>
                            <span className="cpg-info-label">Email:</span>{" "}
                            <a href={`mailto:${dept.email}`} className="cpg-link">{dept.email}</a>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Campus Location & How to Reach */}
            <div className="cpg-map-col">
              {/* Map Card */}
              <div className="cpg-map-card">
                <div className="cpg-card-header">
                  <div className="cpg-card-icon-wrap map-bg">
                    <FaMapMarkerAlt className="cpg-card-icon" />
                  </div>
                  <div className="cpg-card-title-box">
                    <h3 className="cpg-card-title">Find Us on Campus</h3>
                    <span className="cpg-card-tag">Google Maps Location</span>
                  </div>
                </div>

                <div className="cpg-iframe-wrapper">
                  <iframe
                    title="Kongu Engineering College Location"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3910.871066050514!2d77.6047243750519!3d11.27421118881267!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba96d7810fe32d5%3A0x85cf49e0b793a03e!2sKongu%20Engineering%20College!5e0!3m2!1sen!2sin!4v1710682000000!5m2!1sen!2sin"
                    width="100%"
                    height="380"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  ></iframe>
                </div>

                <div className="cpg-map-footer">
                  <img src={Contactimg} alt="College Campus" className="cpg-footer-map-img" />
                  <div className="cpg-footer-map-text">
                    <strong>Kongu Engineering College</strong>
                    <p>Perundurai, Erode, Tamil Nadu 638060, India</p>
                  </div>
                </div>
              </div>

              {/* Transit Information */}
              <div className="cpg-transit-card">
                <div className="cpg-heading-wrap mb-4">
                  <h3 className="cpg-section-title sm">How to Reach Us</h3>
                  <p className="cpg-section-subtitle">Connectivity from neighboring transport hubs</p>
                </div>

                <div className="cpg-transit-grid">
                  <div className="cpg-transit-item">
                    <div className="cpg-transit-header">
                      <div className="cpg-transit-icon-box bus-color">
                        <FaBus className="cpg-transit-icon" />
                      </div>
                      <h4>By Bus</h4>
                    </div>
                    <p>
                      Frequent bus services are available from Erode and Coimbatore to Perundurai. The campus is just 2 km from Perundurai bus stand.
                    </p>
                  </div>

                  <div className="cpg-transit-item">
                    <div className="cpg-transit-header">
                      <div className="cpg-transit-icon-box train-color">
                        <FaTrain className="cpg-transit-icon" />
                      </div>
                      <h4>By Train</h4>
                    </div>
                    <p>
                      Nearest railway station is <strong>Erode Junction (ED)</strong>, located 20 km from the campus. Direct taxis and town buses are available.
                    </p>
                  </div>

                  <div className="cpg-transit-item full-width">
                    <div className="cpg-transit-header">
                      <div className="cpg-transit-icon-box plane-color">
                        <FaPlane className="cpg-transit-icon" />
                      </div>
                      <h4>By Air</h4>
                    </div>
                    <p>
                      Nearest airport is <strong>Coimbatore International Airport (CJB)</strong>, situated approximately 70 km away via NH 544.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Hostel Contacts Section */}
          <section className="cpg-hostel-section">
            <div className="cpg-heading-wrap center">
              <h2 className="cpg-section-title center-title">Hostel Contacts</h2>
              <p className="cpg-section-subtitle center-sub">Hostel administration, warden offices, and resident student support</p>
            </div>

            <div className="cpg-hostel-grid">
              {hostels.map((h) => (
                <div key={h.id || h.name} className={`cpg-hostel-card ${h.is_featured ? "featured" : ""}`}>
                  <div className={`cpg-h-badge ${h.is_featured ? "featured-badge" : ""}`}>
                    {h.badge}
                  </div>
                  <div className={`cpg-h-icon-box ${h.is_featured ? "featured-icon" : ""}`}>
                    {h.is_featured ? (
                      <FaPhoneAlt className="cpg-h-icon" />
                    ) : (
                      <FaUserShield className="cpg-h-icon" />
                    )}
                  </div>
                  <h4 className="cpg-h-name">{h.name}</h4>
                  {h.scope && <span className="cpg-h-scope">{h.scope}</span>}
                  <a
                    href={`tel:${h.phone.replace(/[^0-9]/g, "")}`}
                    className={`cpg-h-phone-link ${h.is_featured ? "featured-phone" : ""}`}
                  >
                    <FaPhoneAlt className="cpg-h-phone-icon" /> {h.phone}
                  </a>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Contact;
