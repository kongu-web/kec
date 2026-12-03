import React, { useState, useEffect } from "react";
import "./ExcellenceInPlacements.css";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Award
} from "lucide-react";
import API_URL from "../../../config/api";
import placementStudentsImg from "../../../assets/images/Placement/placement-hero.webp";
import campusItParkImg from "../../../assets/images/HomePage/WOW02769.JPG.webp";
import campusLearningImg from "../../../assets/images/HomePage/learning.webp";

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
import logoTvs from "../../../assets/images/Placement/Companies/IT & Software/12-tvs.webp";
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
  { name: "TVS", logo: logoTvs },
  { name: "Vedanta", logo: logoVedanta },
  { name: "ICICI", logo: logoIcici },
  { name: "Soliton", logo: logoSoliton },
  { name: "ELGi", logo: logoElgi }
];

function ExcellenceInPlacements() {
  const [data, setData] = useState({
    year: "2026 - 2027",
    offers_received: "123",
    average_salary: "13.00",
    above_8lpa: "23",
    highest_salary: "344.00",
    companies_visited: "56",
    placement_percentage: "45.00"
  });

  useEffect(() => {
    fetch(`${API_URL}/kec/placement-overall`)
      .then(res => {
        if (!res.ok) throw new Error("API error");
        return res.json();
      })
      .then(resultList => {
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
      });
  }, []);

  const pctNum = Math.min(100, Math.max(0, parseFloat(data.placement_percentage) || 0));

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
          className="eip-left-bg-img"
          style={{ backgroundImage: `url(${placementStudentsImg})` }}
          aria-hidden="true"
        />
        <div className="placement-wrapper">
          {/* Left Column: Heading + Radial Gauge + Connected Callouts + Know More */}
          <div className="eip-left-col">
            <h2>
              Results That Resonate <span>({data.year})</span>
            </h2>
            {/* Radial Ring + Connected Callout Lines */}
          <div className="eip-radial-infographic">
            <div className="eip-ring-container">
              <svg className="eip-ring-svg" viewBox="0 0 180 180" aria-hidden="true">
                <defs>
                  <linearGradient id="eip-ring-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#fff7ae" />
                    <stop offset="50%" stopColor="#ffe042" />
                    <stop offset="100%" stopColor="#ffd200" />
                  </linearGradient>
                </defs>
                {/* Rotating smooth bright-gold highlight arc */}
                <circle
                  className="eip-ring-halo"
                  cx="90"
                  cy="90"
                  r="80"
                  fill="none"
                  stroke="rgba(255, 224, 66, 0.85)"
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
                <strong>{data.placement_percentage}%</strong>
                <span>Placement<br />Status</span>
              </div>
            </div>

            <ul className="eip-callout-list">
              <li>
                <span className="eip-connector-line" aria-hidden="true" />
                <span className="eip-connector-dot" aria-hidden="true" />
                <strong>{data.offers_received}</strong>
                <span>Offers Received</span>
              </li>
              <li>
                <span className="eip-connector-line" aria-hidden="true" />
                <span className="eip-connector-dot" aria-hidden="true" />
                <strong>{data.average_salary} LPA</strong>
                <span>Average Salary</span>
              </li>
              <li>
                <span className="eip-connector-line" aria-hidden="true" />
                <span className="eip-connector-dot" aria-hidden="true" />
                <strong>{data.above_8lpa}</strong>
                <span>Above 8 LPA</span>
              </li>
              <li>
                <span className="eip-connector-line" aria-hidden="true" />
                <span className="eip-connector-dot" aria-hidden="true" />
                <strong>{data.highest_salary} LPA</strong>
                <span>Highest Salary</span>
              </li>
              <li>
                <span className="eip-connector-line" aria-hidden="true" />
                <span className="eip-connector-dot" aria-hidden="true" />
                <strong>{data.companies_visited}</strong>
                <span>Companies Visited</span>
              </li>
            </ul>
          </div>

          <Link to="/placement" className="eip-know-more-btn">
            <span>Know More</span>
            <ArrowRight size={16} strokeWidth={2.4} />
          </Link>
        </div>

        {/* Right Column: Image-Masked KEC Logo Typography + Top 15 Recruiting Companies */}
        <div className="eip-right-col">
          <div className="eip-kec-word-visual" aria-label="KEC Placement Showcase">
            <svg
              className="eip-kec-svg"
              viewBox="0 0 615 245"
              role="img"
              aria-label="KEC"
            >
              <defs>
                <linearGradient id="eip-k-stroke" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#84cc16" />
                  <stop offset="100%" stopColor="#009edb" />
                </linearGradient>
                <linearGradient id="eip-e-stroke" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#009edb" />
                  <stop offset="100%" stopColor="#84cc16" />
                </linearGradient>
                <linearGradient id="eip-c-stroke" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#84cc16" />
                  <stop offset="100%" stopColor="#009edb" />
                </linearGradient>

                <clipPath id="eip-clip-k">
                  <path d="M 48 22 C 66 22, 80 34, 80 54 L 80 186 C 80 206, 94 218, 94 218 L 68 218 C 52 218, 44 204, 44 184 L 44 54 C 44 36, 32 24, 32 22 Z" />
                  <path d="M 96 66 C 94 46, 108 32, 124 30 C 126 48, 114 64, 96 66 Z" />
                  <path d="M 164 26 C 182 32, 186 58, 168 78 C 148 98, 98 112, 72 126 C 58 134, 58 144, 72 152 C 102 168, 148 182, 172 216 L 132 216 C 110 192, 62 174, 38 156 C 16 140, 18 114, 42 98 C 72 80, 124 72, 144 52 C 154 42, 152 30, 164 26 Z" />
                </clipPath>

                <clipPath id="eip-clip-e">
                  <path d="M 366 64 C 350 40, 324 28, 294 30 C 254 32, 232 56, 234 86 C 235 102, 246 114, 262 121 C 242 130, 228 146, 228 168 C 228 198, 256 218, 298 218 C 334 218, 360 202, 374 178 L 344 162 C 334 176, 318 184, 298 184 C 276 184, 264 174, 264 160 C 264 146, 278 138, 304 138 L 336 138 L 336 106 L 304 106 C 280 106, 268 98, 268 85 C 268 72, 280 64, 298 64 C 316 64, 330 72, 338 84 Z" />
                </clipPath>

                <clipPath id="eip-clip-c">
                  <path d="M 580 68 C 562 42, 534 28, 498 28 C 444 28, 408 68, 408 123 C 408 178, 444 218, 498 218 C 536 218, 566 202, 582 174 L 548 156 C 538 174, 520 183, 498 183 C 466 183, 446 158, 446 123 C 446 88, 466 63, 498 63 C 518 63, 536 72, 546 88 Z" />
                </clipPath>
              </defs>

              <g clipPath="url(#eip-clip-k)">
                <image
                  href={placementStudentsImg}
                  x="15"
                  y="15"
                  width="180"
                  height="210"
                  preserveAspectRatio="xMidYMid slice"
                />
              </g>
              <g fill="none" stroke="url(#eip-k-stroke)" strokeWidth="2.8" strokeLinejoin="round">
                <path d="M 48 22 C 66 22, 80 34, 80 54 L 80 186 C 80 206, 94 218, 94 218 L 68 218 C 52 218, 44 204, 44 184 L 44 54 C 44 36, 32 24, 32 22 Z" />
                <path d="M 96 66 C 94 46, 108 32, 124 30 C 126 48, 114 64, 96 66 Z" />
                <path d="M 164 26 C 182 32, 186 58, 168 78 C 148 98, 98 112, 72 126 C 58 134, 58 144, 72 152 C 102 168, 148 182, 172 216 L 132 216 C 110 192, 62 174, 38 156 C 16 140, 18 114, 42 98 C 72 80, 124 72, 144 52 C 154 42, 152 30, 164 26 Z" />
              </g>

              <g clipPath="url(#eip-clip-e)">
                <image
                  href={campusItParkImg}
                  x="220"
                  y="20"
                  width="170"
                  height="205"
                  preserveAspectRatio="xMidYMid slice"
                />
              </g>
              <path
                d="M 366 64 C 350 40, 324 28, 294 30 C 254 32, 232 56, 234 86 C 235 102, 246 114, 262 121 C 242 130, 228 146, 228 168 C 228 198, 256 218, 298 218 C 334 218, 360 202, 374 178 L 344 162 C 334 176, 318 184, 298 184 C 276 184, 264 174, 264 160 C 264 146, 278 138, 304 138 L 336 138 L 336 106 L 304 106 C 280 106, 268 98, 268 85 C 268 72, 280 64, 298 64 C 316 64, 330 72, 338 84 Z"
                fill="none"
                stroke="url(#eip-e-stroke)"
                strokeWidth="2.8"
                strokeLinejoin="round"
              />

              <g clipPath="url(#eip-clip-c)">
                <image
                  href={campusLearningImg}
                  x="400"
                  y="20"
                  width="195"
                  height="205"
                  preserveAspectRatio="xMidYMid slice"
                />
              </g>
              <path
                d="M 580 68 C 562 42, 534 28, 498 28 C 444 28, 408 68, 408 123 C 408 178, 444 218, 498 218 C 536 218, 566 202, 582 174 L 548 156 C 538 174, 520 183, 498 183 C 466 183, 446 158, 446 123 C 446 88, 466 63, 498 63 C 518 63, 536 72, 546 88 Z"
                fill="none"
                stroke="url(#eip-c-stroke)"
                strokeWidth="2.8"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <div className="eip-recruiters-block">
            <span className="eip-recruiters-title">Major Recruiting Companies</span>
              <div className="eip-recruiters-strip">
                {TOP_RECRUITERS.map((company) => (
                  <div className="eip-recruiter-logo" key={company.name} title={company.name}>
                    <img src={company.logo} alt={company.name} loading="lazy" />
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
