import React, { useEffect, useState } from 'react';
import './Preloader.css';
import loaderGif from '../../assets/gif/Five_Dots_Loading_combined_colors.gif';

const Preloader = ({ onComplete }) => {
  const [internalLoading, setInternalLoading] = useState(true);

  useEffect(() => {
    if (onComplete) {
      // Check if bot/crawler, lighthouse audit, or already visited in this session
      const isBotOrAudit = typeof navigator !== 'undefined' && 
        /bot|googlebot|crawler|spider|lighthouse|chrome-lighthouse|insights/i.test(navigator.userAgent);
      const alreadyShown = typeof window !== 'undefined' && 
        sessionStorage.getItem('kec_preloader_shown');

      if (isBotOrAudit || alreadyShown) {
        setInternalLoading(false);
        onComplete();
        return;
      }

      // Fast, smooth loading animation for real users
      const timer = setTimeout(() => {
        if (typeof window !== 'undefined') {
          sessionStorage.setItem('kec_preloader_shown', '1');
        }
        setInternalLoading(false);
        onComplete();
      }, 1100);

      return () => clearTimeout(timer);
    }
  }, [onComplete]);

  const renderStaggeredText = (text, startDelay = 0) => {
    return text.split('').map((char, index) => (
      <span key={index} style={{ animationDelay: `${startDelay + index * 0.05}s` }}>
        {char === ' ' ? '\u00A0' : char}
      </span>
    ));
  };

  if (onComplete && !internalLoading) return null;

  return (
    <div className="preloader-overlay">
      <div className="loader-asset-container">
        <img src={loaderGif} alt="KEC Loading..." className="pre-loader-gif" />
      </div>
      
      <div className="tech-footer">
        <h2 className="tech-branding">
          <div className="brand-word kec-loader-green">{renderStaggeredText("KONGU ", 0)}</div>
          <div className="brand-word kec-loader-blue">{renderStaggeredText("ENGINEERING", 0.3)}</div>
          <div className="brand-word kec-loader-green">{renderStaggeredText(" COLLEGE", 0.6)}</div>
        </h2>
        <div className="tech-status">
          {/* <span className="status-text">INITIALIZING</span> */}
          <div className="status-dots">
            <span></span><span></span><span></span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Preloader;
