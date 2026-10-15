import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { coeData, staticImageMap } from "./Coe";
import Navbar from "../../HomePage/navbar/Navbar";
import Footer from "../../HomePage/Footer/Footer";
import { FaArrowLeft, FaExternalLinkAlt } from "react-icons/fa";
import "./CoeDetail.css";

const CoeDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [coe, setCoe] = useState(() => {
    const staticItem = coeData.find((item) => item.id === id);
    if (staticItem) {
      return {
        ...staticItem,
        code: staticItem.id
      };
    }
    return null;
  });
  const [loading, setLoading] = useState(!coe);

  useEffect(() => {
    window.scrollTo(0, 0);
    const fetchLatestItem = async () => {
      try {
        const apiUrl = (typeof process !== 'undefined' && process.env && process.env.REACT_APP_API_URL) || (typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') ? 'http://localhost:8000' : 'https://api.kongu.edu');
        const realId = id ? id.replace('dynamic-', '') : '';
        const res = await fetch(`${apiUrl}/kec/centre-of-excellence`);
        if (res.ok) {
          const data = await res.json();
          const found = data.find(item => 
            item.code === id || 
            String(item.id) === String(realId) || 
            `dynamic-${item.id}` === id ||
            (item.code && item.code === realId)
          );
          if (found) {
            const imageSrc = found.image_url 
              ? (found.image_url.startsWith('http') ? found.image_url : `${apiUrl}${found.image_url}`) 
              : (found.code && staticImageMap[found.code] ? staticImageMap[found.code] : null);

            setCoe({
              id: found.code || `dynamic-${found.id}`,
              numericId: found.id,
              code: found.code,
              title: found.title,
              category: found.category,
              image: imageSrc,
              content: found.content ? (Array.isArray(found.content) ? found.content : found.content.split('\n\n').filter(Boolean)) : null,
              features: found.features ? found.features.split('\n').filter(Boolean) : null,
              objectives: found.objectives ? found.objectives.split('\n').filter(Boolean) : null,
              outcomes: found.outcomes ? found.outcomes.split('\n').filter(Boolean) : null,
              link_url: found.link_url
            });
          }
        }
      } catch (err) {
        console.error("Failed to fetch dynamic CoE detail:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchLatestItem();
  }, [id]);

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="coe-detail-not-found">
          <h2>Loading Centre of Excellence Details...</h2>
        </div>
        <Footer />
      </>
    );
  }

  if (!coe) {
    return (
      <>
        <Navbar />
        <div className="coe-detail-not-found">
          <h2>Centre of Excellence Not Found</h2>
          <p>The requested Centre of Excellence page does not exist or has been moved.</p>
          <button className="coe-back-btn" onClick={() => navigate("/coe")}>
            <FaArrowLeft style={{ marginRight: "8px" }} /> Back to Centres
          </button>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      {/* ===== HERO — SINGLE COE DETAIL ===== */}
      <div className="coed-hero">
        <div className="coed-hero-container">
          <div className="coed-hero-badge">{coe.category} Department</div>
          <h1 className="coed-hero-title">{coe.title.split(" - ")[1] || coe.title}</h1>
        </div>
      </div>

      {/* ===== MAIN BODY ===== */}
      <div className="coed-body">
        <div className="coed-container">
          
          <div className="coed-layout">
            {/* Left Column: Image and quick info */}
            <div className="coed-sidebar">
              {coe.image ? (
                <div className="coed-image-card">
                  <img 
                    src={coe.image} 
                    alt={coe.title} 
                    className="coed-img" 
                    onError={(e) => {
                      if (coe.code && staticImageMap[coe.code] && e.currentTarget.src !== staticImageMap[coe.code]) {
                        e.currentTarget.src = staticImageMap[coe.code];
                      } else {
                        e.currentTarget.style.display = 'none';
                        const ph = e.currentTarget.closest('.coed-sidebar')?.querySelector('.coed-placeholder-card');
                        if (ph) ph.style.display = 'flex';
                      }
                    }}
                  />
                </div>
              ) : null}
              <div className="coed-placeholder-card" style={{ display: coe.image ? 'none' : 'flex' }}>
                <div className="coed-placeholder-icon">🏛️</div>
                <div className="coed-placeholder-badge">{coe.category} Department</div>
                <div className="coed-placeholder-sub">Centre of Excellence</div>
              </div>
              <div className="coed-meta-card">
                <h4>Department</h4>
                <p>{coe.title.split(" - ")[0]}</p>
                <hr />
                <h4>Focus Area</h4>
                <p>{coe.category}</p>
              </div>
            </div>

            {/* Right Column: Full Details */}
            <div className="coed-main-content">
              {coe.content && (
                <div className="coed-section">
                  <h3>About the Centre</h3>
                  {coe.content.map((item, idx) => (
                    <p key={idx}>{item}</p>
                  ))}
                </div>
              )}

              {coe.features && (
                <div className="coed-section">
                  <h3>Key Features & Facilities</h3>
                  <ul>
                    {coe.features.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}

              {coe.objectives && (
                <div className="coed-section">
                  <h3>Objectives</h3>
                  <ul>
                    {coe.objectives.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}

              {coe.outcomes && (
                <div className="coed-section">
                  <h3>Outcomes & Achievements</h3>
                  <ul>
                    {coe.outcomes.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}

              {coe.link_url && (
                <div className="coed-section">
                  <h3>External Resource / Document</h3>
                  <p>For more detailed information, brochures, or associated portal, visit the link below:</p>
                  <a 
                    href={coe.link_url} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="coe-explore-btn"
                    style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '8px', marginTop: '12px' }}
                  >
                    <span>Visit External Link</span>
                    <FaExternalLinkAlt size={13} />
                  </a>
                </div>
              )}
            </div>
          </div>

        </div>
      </div>

      <Footer />
    </>
  );
};

export default CoeDetail;
