import React, { useState, useEffect } from "react";
import "./ExcellenceInPlacements.css";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Award
} from "lucide-react";
import { fetchJsonWithFallback } from "../../../config/api";
import SectionLoader from "../../Common/SectionLoader/SectionLoader";
import placementStudentsImg from "../../../assets/images/Placement/placement-hero.webp";

// Top 15 Major Recruiting Companies
import logoCts from "../../../assets/images/Placement/Companies/IT & Software/1-cts.webp";
import logoTcs from "../../../assets/images/Placement/Companies/IT & Software/tcs.webp";
import logoInfosys from "../../../assets/images/Placement/Companies/IT & Software/3-infosys.webp";
import logoAccenture from "../../../assets/images/Placement/Companies/IT & Software/4-accenture.webp";
import logoZoho from "../../../assets/images/Placement/Companies/IT & Software/5-zoho.webp";
import logoWipro from "../../../assets/images/Placement/Companies/IT & Software/wipro.webp";
import logoBosch from "../../../assets/images/Placement/Companies/IT & Software/bosch.webp";
import logoTechM from "../../../assets/images/Placement/Companies/IT & Software/13-Tech_Mahindra.webp";
import logoLnt from "../../../assets/images/Placement/Companies/IT & Software/21-LarsenToubro.webp";
import logoHyundai from "../../../assets/images/Placement/Companies/IT & Software/19-Hyundai.webp";
import logoRubrik from "../../../assets/images/Placement/Companies/Management/53-Rubrik.webp";
import logoVedanta from "../../../assets/images/Placement/Companies/IT & Software/23-Vedanta.webp";
import logoIcici from "../../../assets/images/Placement/Companies/IT & Software/icici.webp";
import logoSoliton from "../../../assets/images/Placement/Companies/IT & Software/18-Soliton.webp";
import logoElgi from "../../../assets/images/Placement/Companies/IT & Software/9-ELGi.webp";

const TOP_RECRUITERS = [
  { name: "Cognizant", logo: logoCts },
  { name: "TCS", logo: logoTcs },
  { name: "Infosys", logo: logoInfosys },
  { name: "Accenture", logo: logoAccenture },
  { name: "Zoho", logo: logoZoho },
  { name: "Wipro", logo: logoWipro },
  { name: "Bosch", logo: logoBosch },
  { name: "Tech Mahindra", logo: logoTechM },
  { name: "Larsen & Toubro", logo: logoLnt },
  { name: "Hyundai", logo: logoHyundai },
  { name: "Rubrik", logo: logoRubrik, invertOnLight: true },
  { name: "Vedanta", logo: logoVedanta },
  { name: "ICICI", logo: logoIcici },
  { name: "Soliton", logo: logoSoliton },
  { name: "ELGi", logo: logoElgi }
];

function ExcellenceInPlacements() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    fetchJsonWithFallback('/kec/placement-overall')
      .then(({ data: resultList }) => {
        if (!mounted) return;
        if (Array.isArray(resultList) && resultList.length > 0) {
          // Sort rows strictly by starting year descending so the latest uploaded year is always displayed
          const sorted = [...resultList].sort((a, b) => {
            const aYear = parseInt(String(a.year).split('-')[0]) || 0;
            const bYear = parseInt(String(b.year).split('-')[0]) || 0;
            return bYear - aYear;
          });
          const latest = sorted[0];
          setData({
            year: (latest.year || "").replace('-', ' - '),
            offers_received: String(latest.offers_received ?? 0),
            average_salary: Number(latest.average_salary ?? 0).toFixed(2),
            above_8lpa: String(latest.above_8lpa ?? 0),
            highest_salary: Number(latest.highest_salary ?? 0).toFixed(2),
            companies_visited: String(latest.companies_visited ?? 0),
            placement_percentage: Number(latest.placement_percentage ?? 0).toFixed(2)
          });
        }
      })
      .catch((err) => {
        console.error("Failed to load overall placement stats for homepage:", err);
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  const pctNum = data ? Math.min(100, Math.max(0, parseFloat(data.placement_percentage) || 0)) : 0;

  return (
    <section className="eip-placement-section">
      {/* Centered Pill & Subtitle Outside Blue Band */}
      <div className="eip-top-header">
        <div className="placement-pill">
          <Award size={15} className="eip-pill-icon" aria-hidden="true" />
          <span>Excellence In Placements @ KEC</span>
        </div>
        <p className="placement-subtitle">
          Leading companies across diverse industries recruit our students for global careers.
        </p>
      </div>

      {/* Blue Showcase Band */}
      <div className="eip-blue-band">
        <div
          className="eip-right-bg-img"
          style={{ backgroundImage: `url(${placementStudentsImg})` }}
          aria-hidden="true"
        />
        <div className="placement-wrapper">
          {/* Left Column: Heading + Radial Gauge + Connected Callouts + Know More */}
          <div className="eip-left-col">
            <h2>
              Placement Statistics {data?.year ? <span>({data.year})</span> : null}
            </h2>
            {loading ? (
              <SectionLoader
                variant="dark"
                label="Loading placement statistics..."
                minHeight="240px"
              />
            ) : (
              /* Radial Ring + Connected Callout Lines */
              <div className="eip-radial-infographic">
            <div className="eip-ring-container">
              <svg className="eip-ring-svg" viewBox="0 0 180 180" aria-hidden="true">
                <defs>
                  <linearGradient id="eip-ring-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#ffd200" />
                    <stop offset="50%" stopColor="#34d399" />
                    <stop offset="100%" stopColor="#009edb" />
                  </linearGradient>
                </defs>
                {/* Rotating smooth gold highlight arc */}
                <circle
                  className="eip-ring-halo"
                  cx="90"
                  cy="90"
                  r="80"
                  fill="none"
                  stroke="rgba(255, 210, 0, 0.85)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeDasharray="110 395"
                />
                {/* Base track */}
                <circle
                  cx="90"
                  cy="90"
                  r="70"
                  fill="none"
                  stroke="rgba(255, 255, 255, 0.12)"
                  strokeWidth="12"
                />
                {/* Progress Arc */}
                <circle
                  className="eip-ring-progress"
                  cx="90"
                  cy="90"
                  r="70"
                  fill="none"
                  stroke="url(#eip-ring-grad)"
                  strokeWidth="12"
                  strokeLinecap="round"
                  strokeDasharray={2 * Math.PI * 70}
                  strokeDashoffset={(2 * Math.PI * 70) * (1 - pctNum / 100)}
                  transform="rotate(-90 90 90)"
                />
              </svg>
              <div className="eip-ring-center">
                <strong>{data ? `${data.placement_percentage}%` : "--"}</strong>
                <span>Placement<br />Status</span>
              </div>
            </div>

            <ul className="eip-callout-list">
              <li>
                <span className="eip-connector-line" aria-hidden="true" />
                <span className="eip-connector-dot" aria-hidden="true" />
                <div className="eip-callout-text">
                  <strong>{data ? data.offers_received : "--"}</strong>
                  <span>Offers Received</span>
                </div>
              </li>
              <li>
                <span className="eip-connector-line" aria-hidden="true" />
                <span className="eip-connector-dot" aria-hidden="true" />
                <div className="eip-callout-text">
                  <strong>{data ? `${data.average_salary} LPA` : "--"}</strong>
                  <span>Average Salary</span>
                </div>
              </li>
              <li>
                <span className="eip-connector-line" aria-hidden="true" />
                <span className="eip-connector-dot" aria-hidden="true" />
                <div className="eip-callout-text">
                  <strong>{data ? data.above_8lpa : "--"}</strong>
                  <span>Above 8 LPA</span>
                </div>
              </li>
              <li>
                <span className="eip-connector-line" aria-hidden="true" />
                <span className="eip-connector-dot" aria-hidden="true" />
                <div className="eip-callout-text">
                  <strong>{data ? `${data.highest_salary} LPA` : "--"}</strong>
                  <span>Highest Salary</span>
                </div>
              </li>
              <li>
                <span className="eip-connector-line" aria-hidden="true" />
                <span className="eip-connector-dot" aria-hidden="true" />
                <div className="eip-callout-text">
                  <strong>{data ? data.companies_visited : "--"}</strong>
                  <span>Companies Visited</span>
                </div>
              </li>
            </ul>
          </div>
            )}

          <Link to="/placement" className="eip-know-more-btn">
            <span>Know More</span>
            <ArrowRight size={16} strokeWidth={2.4} />
          </Link>
        </div>

        {/* Right Column: Top 15 Major Recruiting Companies */}
        <div className="eip-right-col">
          <div className="eip-recruiters-block">
            <span className="eip-recruiters-title">Major Recruiting Companies</span>
            <div className="eip-recruiters-strip">
              {TOP_RECRUITERS.map((company) => (
                <div className="eip-recruiter-logo" key={company.name} title={company.name}>
                  <img
                    src={company.logo}
                    alt={company.name}
                    className={company.invertOnLight ? "eip-logo-invert" : ""}
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}

export default ExcellenceInPlacements;
