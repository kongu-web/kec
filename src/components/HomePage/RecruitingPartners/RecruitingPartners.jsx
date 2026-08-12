import React, { useState, useEffect } from "react";
import "./RecruitingPartners.css";
import { companyImages } from "../../../utils/companyImages";

const API_URL = process.env.REACT_APP_API_URL || (typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') ? 'http://localhost:8000' : 'https://kecbackend.navaneeth.space');

export default function RecruitingPartners() {
  const [dynamicCore, setDynamicCore] = useState([]);
  const [dynamicIT, setDynamicIT] = useState([]);
  const [dynamicMgmt, setDynamicMgmt] = useState([]);

  useEffect(() => {
    const api_url = process.env.REACT_APP_API_URL || '';
    fetch(`${api_url}/kec/companies`)
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          const uploaded = data.filter(c => !c.is_hidden && c.logo && c.logo.startsWith('/uploads'));
          const core = [];
          const it = [];
          const mgmt = [];

          uploaded.forEach(c => {
            const logoUrl = `${api_url}${c.logo}`;
            const cat = c.category || '';
            if (cat === 'CIVIL_CORE' || cat === 'MECH_AUTO' || cat === 'Core Companies' || cat === 'Mechanical / Mechatronics / Auto') {
              core.push(logoUrl);
            } else if (cat === 'CSE_IT' || cat === 'CS / IT / AI') {
              it.push(logoUrl);
            } else {
              mgmt.push(logoUrl);
            }
          });

          setDynamicCore(core);
          setDynamicIT(it);
          setDynamicMgmt(mgmt);
        }
      })
      .catch(err => console.error("Error fetching recruiting partners:", err));
  }, []);

  const coreEngineering = [...dynamicCore, ...companyImages["Core Engineering"]];
  const itSoftware = [...dynamicIT, ...companyImages["IT & Software"]];
  const management = [...dynamicMgmt, ...companyImages["Management"]];


  return (
    <section className="partners">
      <span className="pill">100+ Top-Notch Companies @ KEC</span>
      <h2>Our Recruiting Partners</h2>
      <p>
        Distinguished global and national companies partner with KEC year after year, drawn by the proven capabilities and professional caliber of our graduates
      </p>

      <div className="scroll-wrapper">
        {/* Row 1 – Core Engineering */}
        <div className="scroll-row scroll-right">
          {[...coreEngineering, ...coreEngineering].map((img, i) => (
            <div className="logo-card" key={`core-${i}`}>
              <img src={img} alt="Core Engineering Company" />
            </div>
          ))}
        </div>

        {/* Row 2 – IT & Software */}
        <div className="scroll-row scroll-left">
          {[...itSoftware, ...itSoftware].map((img, i) => (
            <div className="logo-card" key={`it-${i}`}>
              <img src={img} alt="IT & Software Company" />
            </div>
          ))}
        </div>

        {/* Row 3 – Management */}
        <div className="scroll-row scroll-right">
          {[...management, ...management].map((img, i) => (
            <div className="logo-card" key={`mgmt-${i}`}>
              <img src={img} alt="Management Company" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
