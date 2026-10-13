import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import {
  FaPhoneAlt,
  FaAmbulance,
  FaHeartbeat,
  FaShieldAlt,
  FaChevronDown,
  FaChevronUp
} from 'react-icons/fa';

const EmergencyCard = () => {
  const [expanded, setExpanded] = useState(false);
  const cardRef = useRef(null);
  const location = useLocation();

  // Keep collapsed by default and close whenever tab/route changes
  useEffect(() => {
    setExpanded(false);
  }, [location.pathname]);

  // Close when user clicks outside the emergency card
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (cardRef.current && !cardRef.current.contains(e.target)) {
        setExpanded(false);
      }
    };
    if (expanded) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [expanded]);

  return (
    <aside
      ref={cardRef}
      className={`sw-emergency-card ${expanded ? 'expanded' : 'collapsed'}`}
      aria-label="Emergency"
    >
      <div className="sw-ec-header" onClick={() => setExpanded(!expanded)}>
        <div className="sw-ec-title">
          <FaPhoneAlt className="sw-ec-icon" />
          <span>Emergency</span>
        </div>
        <button
          type="button"
          className="sw-ec-toggle-btn"
          onClick={(e) => {
            e.stopPropagation();
            setExpanded(!expanded);
          }}
          title={expanded ? 'Minimize' : 'Expand'}
        >
          {expanded ? <FaChevronDown size={11} /> : <FaChevronUp size={11} />}
        </button>
      </div>

      {expanded && (
        <div className="sw-ec-body">
          <div className="sw-ec-item">
            <div className="sw-ec-icon-circle ambulance">
              <FaAmbulance size={14} />
            </div>
            <div className="sw-ec-details">
              <span className="sw-ec-label">Dispensary / Ambulance</span>
              <a href="tel:04294226500" className="sw-ec-phone">04294-226500</a>
              <span className="sw-ec-alt">Alt: <a href="tel:9942226500">99422 26500</a></span>
            </div>
          </div>

          <div className="sw-ec-item">
            <div className="sw-ec-icon-circle counselling">
              <FaHeartbeat size={14} />
            </div>
            <div className="sw-ec-details">
              <span className="sw-ec-label">Student Counselling</span>
              <a href="tel:04294226505" className="sw-ec-phone">04294-226505</a>
            </div>
          </div>

          <div className="sw-ec-item">
            <div className="sw-ec-icon-circle antiragging">
              <FaShieldAlt size={14} />
            </div>
            <div className="sw-ec-details">
              <span className="sw-ec-label">Anti-Ragging Helpline</span>
              <a href="tel:18001805522" className="sw-ec-phone">1800-180-5522</a>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
};

export default EmergencyCard;
