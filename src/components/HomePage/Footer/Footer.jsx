import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

import mandatoryDisclosurePDF from "../../../assets/docs/Footer/MandatoryDisclousure/Mandatory Disclosure 29.7.2025.pdf";
import organizationStructurePDF from "../../../assets/docs/Footer/OrganizationStructure/KEC_OrganizationStructure2026.pdf";
import codeofConductPDF from "../../../assets/docs/Footer/CodeofConductHandbook/KECCodeofConductHandbook.pdf";
import rulesandhr2025 from "../../../assets/docs/Footer/ServiceRulesandHRPolicy/rulesandhr2026.pdf";
import supporting_staff2025 from "../../../assets/docs/Footer/SupportingStaff/supporting_staff2026.pdf";
import student_details from "../../../assets/docs/Footer/Student Details/student_details2026.pdf";
import kecundertaking from "../../../assets/docs/Footer/Undertaking/undertaking2026.pdf";
import professional_socieites_2025 from "../../../assets/docs/Footer/KecProfessionalSocieties/professional_socieites_2025.pdf";
import excessfee from "../../../assets/docs/Footer/ExcessFeeCommittee/excess_fee_committee.pdf";

import pmsss from "../../../assets/docs/Footer/PMSSScholarship/pmsss.pdf";
import selfdeclaration from "../../../assets/docs/Footer/SelfDeclaration/kec_selfdeclaration.pdf";
import fulltimephd from "../../../assets/docs/Footer/FulltimePHD/fulltime_phd.pdf";
import rti from "../../../assets/docs/Footer/RTI/kec_rti.pdf";

import "./Footer.css";

import { ReactComponent as PhoneIcon } from "../../../assets/images/Icon/footer_icon/phone.svg";
import { ReactComponent as EnvelopeIcon } from "../../../assets/images/Icon/footer_icon/mail.svg";
import { ReactComponent as MapMarkerIcon } from "../../../assets/images/Icon/footer_icon/map.svg";
import { ReactComponent as LinkedinIcon } from "../../../assets/images/Icon/footer_icon/linkedin.svg";
import { ReactComponent as InstagramIcon } from "../../../assets/images/Icon/footer_icon/insta.svg";
import { ReactComponent as FacebookIcon } from "../../../assets/images/Icon/footer_icon/facebook.svg";
import { ReactComponent as YoutubeIcon } from "../../../assets/images/Icon/footer_icon/youtube.svg";

import { ReactComponent as IconSvg1 } from "../../../assets/images/Icon/footer_icon/icon.svg (1).svg";
import { ReactComponent as IconSvg2 } from "../../../assets/images/Icon/footer_icon/icon.svg (2).svg";
import { ReactComponent as IconSvg3 } from "../../../assets/images/Icon/footer_icon/icon.svg (3).svg";
import { ReactComponent as IconSvg4 } from "../../../assets/images/Icon/footer_icon/icon.svg (4).svg";
import { ReactComponent as IconSvg5 } from "../../../assets/images/Icon/footer_icon/icon.svg (5).svg";
import { ReactComponent as IconSvg6 } from "../../../assets/images/Icon/footer_icon/icon.svg (6).svg";

import footerlogo from "../../../assets/images/Icon/footer_icon/footer-logo.webp";

const Footer = () => {
  const [openIndex, setOpenIndex] = useState(null);
  const [profPdfUrl, setProfPdfUrl] = useState(null);
  const [phdPdfUrl, setPhdPdfUrl] = useState(null);
  const [pmsssPdfUrl, setPmsssPdfUrl] = useState(null);
  const [orgStructurePdfUrl, setOrgStructurePdfUrl] = useState(null);
  const [serviceRulesPdfUrl, setServiceRulesPdfUrl] = useState(null);
  const [rtiPdfUrl, setRtiPdfUrl] = useState(null);
  const [mandatoryDisclosurePdfUrl, setMandatoryDisclosurePdfUrl] = useState(null);
  const [aicteCssLink, setAicteCssLink] = useState({
    url: "https://css.aicte.gov.in/login",
    open_new_tab: true,
    is_active: true
  });
  const [studentDetailsPdfUrl, setStudentDetailsPdfUrl] = useState(null);
  const [supportingStaffPdfUrl, setSupportingStaffPdfUrl] = useState(null);
  const [undertakingPdfUrl, setUndertakingPdfUrl] = useState(null);
  const [grievancePortalLink, setGrievancePortalLink] = useState({
    url: "https://kms.kongu.edu/grievance/",
    open_new_tab: true,
    is_active: true
  });
  const [customAboutLinks, setCustomAboutLinks] = useState([]);

  const IS_LOCAL = typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');
  const API_URL = IS_LOCAL ? 'http://localhost:8000' : (process.env.REACT_APP_API_URL || 'https://kongu.ac.in');
  const PROD_API_URL = IS_LOCAL ? 'https://api.kongu.edu' : (process.env.REACT_APP_API_URL || 'https://kongu.ac.in');

  React.useEffect(() => {
    const fetchWithFallback = async (endpoint) => {
      try {
        const res = await fetch(`${API_URL}${endpoint}`);
        if (res.ok) {
          const data = await res.json();
          return { data, baseUrl: API_URL };
        }
      } catch (err) {
        if (API_URL !== PROD_API_URL) {
          try {
            const resProd = await fetch(`${PROD_API_URL}${endpoint}`);
            if (resProd.ok) {
              const data = await resProd.json();
              return { data, baseUrl: PROD_API_URL };
            }
          } catch (prodErr) {
            // Silently fallback to static files
          }
        }
      }
      return { data: null, baseUrl: '' };
    };

    fetchWithFallback('/kec/organization-structure').then(({ data, baseUrl }) => {
      const activePdf = data?.pdf || (Array.isArray(data?.items) && data.items.length > 0 ? data.items[0] : null);
      if (activePdf && activePdf.pdf_path) {
        const fullUrl = activePdf.pdf_path.startsWith('http')
          ? activePdf.pdf_path
          : `${baseUrl}${activePdf.pdf_path}`;
        setOrgStructurePdfUrl(fullUrl);
      } else {
        setOrgStructurePdfUrl(null);
      }
    });

    fetchWithFallback('/kec/service-rules').then(({ data, baseUrl }) => {
      const activePdf = data?.pdf || (Array.isArray(data?.items) && data.items.length > 0 ? data.items[0] : null);
      if (activePdf && activePdf.pdf_path) {
        const fullUrl = activePdf.pdf_path.startsWith('http')
          ? activePdf.pdf_path
          : `${baseUrl}${activePdf.pdf_path}`;
        setServiceRulesPdfUrl(fullUrl);
      } else {
        setServiceRulesPdfUrl(null);
      }
    });

    fetchWithFallback('/kec/professional-societies').then(({ data, baseUrl }) => {
      if (data && data.pdf && data.pdf.pdf_path) {
        const fullUrl = data.pdf.pdf_path.startsWith('http')
          ? data.pdf.pdf_path
          : `${baseUrl}${data.pdf.pdf_path}`;
        setProfPdfUrl(fullUrl);
      }
    });

    fetchWithFallback('/kec/fulltime-phd').then(({ data, baseUrl }) => {
      if (data && data.pdf && data.pdf.pdf_path) {
        const fullUrl = data.pdf.pdf_path.startsWith('http')
          ? data.pdf.pdf_path
          : `${baseUrl}${data.pdf.pdf_path}`;
        setPhdPdfUrl(fullUrl);
      }
    });

    fetchWithFallback('/kec/pm-usp-scholarship').then(({ data, baseUrl }) => {
      if (data && data.pdf && data.pdf.pdf_path) {
        const fullUrl = data.pdf.pdf_path.startsWith('http')
          ? data.pdf.pdf_path
          : `${baseUrl}${data.pdf.pdf_path}`;
        setPmsssPdfUrl(fullUrl);
      }
    });

    fetchWithFallback('/kec/custom-footer/public-list/about-institution').then(({ data }) => {
      if (Array.isArray(data)) {
        setCustomAboutLinks(data);
      }
    });

    fetchWithFallback('/kec/rti').then(({ data, baseUrl }) => {
      const activePdf = data?.pdf || (Array.isArray(data?.items) && data.items.length > 0 ? data.items.find(i => i.is_active !== false) || data.items[0] : null);
      if (activePdf && activePdf.pdf_path) {
        const fullUrl = activePdf.pdf_path.startsWith('http')
          ? activePdf.pdf_path
          : `${baseUrl}${activePdf.pdf_path}`;
        setRtiPdfUrl(fullUrl);
      }
    });

    fetchWithFallback('/kec/mandatory-disclosure').then(({ data, baseUrl }) => {
      const activePdf = data?.pdf || (Array.isArray(data?.items) && data.items.length > 0 ? data.items.find(i => i.is_active !== false) || data.items[0] : null);
      if (activePdf && activePdf.pdf_path) {
        const fullUrl = activePdf.pdf_path.startsWith('http')
          ? activePdf.pdf_path
          : `${baseUrl}${activePdf.pdf_path}`;
        setMandatoryDisclosurePdfUrl(fullUrl);
      }
    });

    fetchWithFallback('/kec/aicte-css').then(({ data }) => {
      if (data && data.url) {
        setAicteCssLink({
          url: data.url,
          open_new_tab: data.open_new_tab !== false,
          is_active: data.is_active !== false
        });
      }
    });

    fetchWithFallback('/kec/student-details').then(({ data, baseUrl }) => {
      const activePdf = data?.pdf || (Array.isArray(data?.items) && data.items.length > 0 ? data.items.find(i => i.is_active !== false) || data.items[0] : null);
      if (activePdf && activePdf.pdf_path) {
        setStudentDetailsPdfUrl(activePdf.pdf_path.startsWith('http') ? activePdf.pdf_path : `${baseUrl}${activePdf.pdf_path}`);
      }
    });

    fetchWithFallback('/kec/supporting-staff').then(({ data, baseUrl }) => {
      const activePdf = data?.pdf || (Array.isArray(data?.items) && data.items.length > 0 ? data.items.find(i => i.is_active !== false) || data.items[0] : null);
      if (activePdf && activePdf.pdf_path) {
        setSupportingStaffPdfUrl(activePdf.pdf_path.startsWith('http') ? activePdf.pdf_path : `${baseUrl}${activePdf.pdf_path}`);
      }
    });

    fetchWithFallback('/kec/undertaking').then(({ data, baseUrl }) => {
      const activePdf = data?.pdf || (Array.isArray(data?.items) && data.items.length > 0 ? data.items.find(i => i.is_active !== false) || data.items[0] : null);
      if (activePdf && activePdf.pdf_path) {
        setUndertakingPdfUrl(activePdf.pdf_path.startsWith('http') ? activePdf.pdf_path : `${baseUrl}${activePdf.pdf_path}`);
      }
    });

    fetchWithFallback('/kec/grievance-portal').then(({ data }) => {
      if (data && data.url) {
        setGrievancePortalLink({
          url: data.url,
          open_new_tab: data.open_new_tab !== false,
          is_active: data.is_active !== false
        });
      }
    });
  }, [API_URL]);

  const toggleFooter = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <footer className="footer">
      {/* TOP CONTACT BAR */}
      <div className="footer-top">
        <div className="footer-top-item">
          <PhoneIcon />
          <span>+91 94430 20583, +91 99652 77765</span>
        </div>

        <div className="footer-top-item">
          <EnvelopeIcon />
          <span>registrar@kongu.ac.in</span>
        </div>

        <div className="footer-top-item">
          <MapMarkerIcon />
          <span>Perundurai, Erode.</span>
        </div>
      </div>

      {/* MAIN FOOTER */}
      <div className="footer-main">
        <img src={footerlogo} alt="KEC" className="footer-watermark" />
        <div className="footer-columns">
          <div className="footer-col">
            <div className="footer-heading" onClick={() => toggleFooter(1)}>
              <div className="heading-left">
                <IconSvg1 className="heading-icon" />
                <h4>About & Institution</h4>
              </div>
              <span className="toggle-icon">+</span>
            </div>

            <ul className={`footer-menu ${openIndex === 1 ? "open" : ""}`}>
              <li>
                <a href="/aboutkec">About KEC</a>
              </li>
              <li>
                <a
                  href={orgStructurePdfUrl || "/organization-structure"}
                  target={orgStructurePdfUrl ? "_blank" : "_self"}
                  rel={orgStructurePdfUrl ? "noopener noreferrer" : ""}
                >
                  Organization Structure
                </a>
              </li>
              <li>
                <a href="/strategicplan">Strategic Plan</a>
              </li>
              <li>
                <a href="/best-practices">Best Practices</a>
              </li>
              <li>
                <a
                  href={serviceRulesPdfUrl || "/service-rules"}
                  target={serviceRulesPdfUrl ? "_blank" : "_self"}
                  rel={serviceRulesPdfUrl ? "noopener noreferrer" : ""}
                >
                  Service Rules & HR Policy
                </a>
              </li>
              {customAboutLinks.map((customItem) => (
                <li key={customItem.id}>
                  <a href={`/custom-page/${customItem.slug}`}>{customItem.title}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <div className="footer-heading" onClick={() => toggleFooter(2)}>
              <div className="heading-left">
                <IconSvg2 className="heading-icon" />
                <h4>Academics & Research</h4>
              </div>
              <span className="toggle-icon">+</span>
            </div>

            <ul className={`footer-menu ${openIndex === 2 ? "open" : ""}`}>
              <li>
                <a href="/student-welfare">
                  Student Welfare and Development
                </a>
              </li>
              <li>
                <a
                  href={profPdfUrl || professional_socieites_2025}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Professional Societies
                </a>
              </li>
              <li>
                <a href="https://rnd.kongu.edu/#/patents">Patents</a>
              </li>
              <li>
                <a href="/research-ipr">Research & IPR Committee</a>
              </li>
              <li>
                <a href="/iic" title="Institution Innovation Council">Institution Innovation Council</a>
              </li>
              <li>
                <a href="/industry-cell">Institute Industry Cell</a>
              </li>
              <li>
                <a href={phdPdfUrl || fulltimephd} target="_blank" rel="noopener noreferrer">
                  Full Time PhD
                </a>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <div className="footer-heading" onClick={() => toggleFooter(3)}>
              <div className="heading-left">
                <IconSvg3 className="heading-icon" />
                <h4>Student Corner</h4>
              </div>
              <span className="toggle-icon">+</span>
            </div>
            <ul className={`footer-menu ${openIndex === 3 ? "open" : ""}`}>
              <li>
                <a
                  href="https://play.google.com/store/apps/details?id=com.amtexsystems.kaavaluthavi"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Kaavul Udhavi App
                </a>
              </li>
              <li>
                <a
                  href="https://docs.google.com/forms/d/e/1FAIpQLSeEG2dO3g7BzpzP6c4MSwdsg0QXDNY0c9b2SAZzTfgkcPdFcA/viewform?usp=header"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Help Desk
                </a>
              </li>
              <li>
                <a href="/helpdeskcommittee">Help Desk Committee</a>
              </li>
              <li>
                <a
                  href="https://www.vidyalakshmi.co.in/student/registration"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Vidya Lakshmi Portal
                </a>
              </li>
              <li>
                <a href={pmsssPdfUrl || pmsss} target="_blank" rel="noopener noreferrer">
                  PM-USP Scholarship
                </a>
              </li>
              <li>
                <a href="/library-committee">Library Committee</a>
              </li>
              <li>
                <a href="/women-helpline">24x7 Women Help Line</a>
              </li>
              <li>
                <a href="/feedback">Feedback</a>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <div className="footer-heading" onClick={() => toggleFooter(4)}>
              <div className="heading-left">
                <IconSvg4 className="heading-icon" />
                <h4>Committees & Cells</h4>
              </div>
              <span className="toggle-icon">+</span>
            </div>
            <ul className={`footer-menu ${openIndex === 4 ? "open" : ""}`}>
              <li>
                <a href="/antiragging-cell">Antiragging Cell</a>
              </li>
              <li>
                <a href="/antiragging-squad">Antiragging Squad</a>
              </li>
              <li>
                <a href="/ethics-committee" title="Code of Conduct and Ethics">Code of Conduct and Ethics</a>
              </li>
              <li>
                <a href="/finance-committee">Finance Committee</a>
              </li>
              <li>
                <a href="/grievance-committee" title="Grievance Redressal Committee">Grievance Redressal Committee</a>
              </li>
              <li>
                <a href="/scst-grievance-committee" title="Grievance Redressal and Empowerment Committee for SC/ST Students">
                  Grievance Redressal and Empowerment Committee for SC/ST
                  Students
                </a>
              </li>
              <li>
                <a href="/internal-complaint-committee" title="Internal Complaint Committee / Anti-Sexual Harassment Cell">
                  Internal Complaint Committee / Anti-Sexual Harassment Cell
                </a>
              </li>
              {/* <li>
                <a href="/iqac-audit">
                  IQAC Accrediation and Academic Audit
                </a>
              </li> */}
              <li>
                <a href="/green-energy-audit" title="Institution Policy Document & Green, Energy and Environment Audit Committee">
                  Institution Policy Document & Green, Energy and Environment
                  Audit Committee
                </a>
              </li>
              <li>
                <a href="/media-cell">Media Cell</a>
              </li>
              <li>
                <a href="/counselling-cell">Students Counselling Cell</a>
              </li>
              <li>
                <a href="/Uhvcell">UHV Cell</a>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <div className="footer-heading" onClick={() => toggleFooter(5)}>
              <div className="heading-left">
                <IconSvg5 className="heading-icon" />
                <h4>Accreditation & Statutory</h4>
              </div>
              <span className="toggle-icon">+</span>
            </div>
            <ul className={`footer-menu ${openIndex === 5 ? "open" : ""}`}>
              <li>
                <a href="/naac">NAAC</a>
              </li>
              <li>
                <a href="/nirfpage">NIRF</a>
              </li>
              <li>
                <a href="/ariia">ARIIA Reports</a>
              </li>
              <li>
                <a href="/iqac-audit">IQAC</a>
              </li>
              <li>
                <a
                  href={rtiPdfUrl || "#"}
                  target={rtiPdfUrl ? "_blank" : undefined}
                  rel={rtiPdfUrl ? "noopener noreferrer" : undefined}
                  onClick={(e) => { if (!rtiPdfUrl) e.preventDefault(); }}
                >
                  RTI
                </a>
              </li>
              <li>
                <a
                  href={mandatoryDisclosurePdfUrl || "#"}
                  target={mandatoryDisclosurePdfUrl ? "_blank" : undefined}
                  rel={mandatoryDisclosurePdfUrl ? "noopener noreferrer" : undefined}
                  onClick={(e) => { if (!mandatoryDisclosurePdfUrl) e.preventDefault(); }}
                >
                  Mandatory Disclosure
                </a>
              </li>
              <li>
                <a href="/audit-report">Audit Report</a>
              </li>

              {aicteCssLink.is_active !== false && (
                <li>
                  <a
                    href={aicteCssLink.url}
                    target={aicteCssLink.open_new_tab ? "_blank" : "_self"}
                    rel={aicteCssLink.open_new_tab ? "noopener noreferrer" : ""}
                  >
                    AICTE - CSS
                  </a>
                </li>
              )}
              <li>
                <a href="/nbadcs">NBA - DCS</a>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <div className="footer-heading" onClick={() => toggleFooter(6)}>
              <div className="heading-left">
                <IconSvg6 className="heading-icon" />
                <h4>Quick Access</h4>
              </div>
            </div>
            <ul className={`footer-menu ${openIndex === 6 ? "open" : ""}`}>
              <li>
                <a
                  href="https://kongu.directverify.in/student/#/app/request"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Certificate Genuineness Verification"
                >
                  Certificate Genuineness Verification
                </a>
              </li>

              <li>
                <a href="/kongucrs" title="Kongu CRS">Kongu CRS</a>
              </li>
              <li>
                <a href="/webalbum" title="KEC Web Album">KEC Web Album</a>
              </li>
              <li>
                <a
                  href={studentDetailsPdfUrl || "#"}
                  target={studentDetailsPdfUrl ? "_blank" : undefined}
                  rel={studentDetailsPdfUrl ? "noopener noreferrer" : undefined}
                  onClick={(e) => { if (!studentDetailsPdfUrl) e.preventDefault(); }}
                  title="Student Details"
                >
                  Student Details
                </a>
              </li>
              <li>
                <a href="/fitness-protocols" title="Fitness Protocol">Fitness Protocol</a>
              </li>
              {grievancePortalLink.is_active !== false && (
                <li>
                  <a
                    href={grievancePortalLink.url}
                    target={grievancePortalLink.open_new_tab ? "_blank" : "_self"}
                    rel={grievancePortalLink.open_new_tab ? "noopener noreferrer" : ""}
                    title="Grievance Portal"
                  >
                    Grievance Portal
                  </a>
                </li>
              )}
              <li>
                <a
                  href={supportingStaffPdfUrl || "#"}
                  target={supportingStaffPdfUrl ? "_blank" : undefined}
                  rel={supportingStaffPdfUrl ? "noopener noreferrer" : undefined}
                  onClick={(e) => { if (!supportingStaffPdfUrl) e.preventDefault(); }}
                  title="Supporting Staff"
                >
                  Supporting Staff
                </a>
              </li>
              <li>
                <a
                  href={undertakingPdfUrl || "#"}
                  target={undertakingPdfUrl ? "_blank" : undefined}
                  rel={undertakingPdfUrl ? "noopener noreferrer" : undefined}
                  onClick={(e) => { if (!undertakingPdfUrl) e.preventDefault(); }}
                  title="Undertaking"
                >
                  Undertaking
                </a>
              </li>

            </ul>
          </div>
        </div>
      </div>

      {/* FOOTER BOTTOM */}
      <div className="footer-bottom">
        <p>
          © 2026 KONGU ENGINEERING COLLEGE. <span>All Rights Reserved.</span>
        </p>

        <div className="footer-social">
          <a
            href="https://www.instagram.com/konguengineeringcollege/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <InstagramIcon />
          </a>
          <a
            href="https://www.facebook.com/konguengineeringcollegeperundurai"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FacebookIcon />
          </a>
          <a
            href="https://www.youtube.com/c/konguengineeringcollege"
            target="_blank"
            rel="noopener noreferrer"
          >
            <YoutubeIcon />
          </a>
          <a
            href="https://www.linkedin.com/school/kongu-engineering-collegeerode/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <LinkedinIcon />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
