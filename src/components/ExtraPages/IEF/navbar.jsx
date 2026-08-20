import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import './IEF.css'; // Import the CSS file

const API_URL = process.env.REACT_APP_API_URL || (typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') ? 'http://localhost:8000' : 'https://api.kongu.edu');

const getDocumentUrl = (path) => {
  if (!path) return '#';
  if (path.startsWith('http://') || path.startsWith('https://')) return path;
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${API_URL}${cleanPath}`;
};

const Navbar = () => {
  const [activeDropdowns, setActiveDropdowns] = useState({});
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [showContactModal, setShowContactModal] = useState(false);
  const [dbPolicies, setDbPolicies] = useState([]);
  const [dbMembers, setDbMembers] = useState([]);
  const [dbYearPlans, setDbYearPlans] = useState([]);
  const [dbIicActivities, setDbIicActivities] = useState([]);
  const [dbEmdcActivities, setDbEmdcActivities] = useState([]);
  const [dbRatings, setDbRatings] = useState([]);
  const [dbSparkFunds, setDbSparkFunds] = useState([]);
  const [dbAnnualReports, setDbAnnualReports] = useState([]);
  const [dbKapilaIprs, setDbKapilaIprs] = useState([]);
  const [dbInventionDisclosures, setDbInventionDisclosures] = useState([]);
  const [dbAchievements, setDbAchievements] = useState([]);
  const [dbContact, setDbContact] = useState(null);

  const closeTimerRef = useRef(null);

  useEffect(() => {
    fetch(`${API_URL}/kec/ief/contact`)
      .then(res => res.json())
      .then(data => { if (data) setDbContact(data); })
      .catch(err => console.error("Error loading contact details:", err));

    fetch(`${API_URL}/kec/ief/policies`)
      .then(res => {
        if (!res.ok) throw new Error("Fetch failed");
        return res.json();
      })
      .then(data => setDbPolicies(data))
      .catch(err => console.error("Error loading IEF policies:", err));

    fetch(`${API_URL}/kec/ief/members`)
      .then(res => {
        if (!res.ok) throw new Error("Fetch failed");
        return res.json();
      })
      .then(data => setDbMembers(data))
      .catch(err => console.error("Error loading IEF members:", err));

    fetch(`${API_URL}/kec/ief/year_plans`)
      .then(res => {
        if (!res.ok) throw new Error("Fetch failed");
        return res.json();
      })
      .then(data => setDbYearPlans(data))
      .catch(err => console.error("Error loading IEF year plans:", err));

    fetch(`${API_URL}/kec/ief/iic_activities`)
      .then(res => {
        if (!res.ok) throw new Error("Fetch failed");
        return res.json();
      })
      .then(data => setDbIicActivities(data))
      .catch(err => console.error("Error loading IIC activities:", err));

    fetch(`${API_URL}/kec/ief/emdc_activities`)
      .then(res => {
        if (!res.ok) throw new Error("Fetch failed");
        return res.json();
      })
      .then(data => setDbEmdcActivities(data))
      .catch(err => console.error("Error loading EMDC activities:", err));

    fetch(`${API_URL}/kec/ief/ratings`)
      .then(res => {
        if (!res.ok) throw new Error("Fetch failed");
        return res.json();
      })
      .then(data => setDbRatings(data))
      .catch(err => console.error("Error loading IEF ratings:", err));

    fetch(`${API_URL}/kec/ief/spark_funds`)
      .then(res => {
        if (!res.ok) throw new Error("Fetch failed");
        return res.json();
      })
      .then(data => setDbSparkFunds(data))
      .catch(err => console.error("Error loading Spark Fund documents:", err));

    fetch(`${API_URL}/kec/ief/annual_reports`)
      .then(res => {
        if (!res.ok) throw new Error("Fetch failed");
        return res.json();
      })
      .then(data => setDbAnnualReports(data))
      .catch(err => console.error("Error loading Annual Reports:", err));

    fetch(`${API_URL}/kec/ief/kapila_iprs`)
      .then(res => {
        if (!res.ok) throw new Error("Fetch failed");
        return res.json();
      })
      .then(data => setDbKapilaIprs(data))
      .catch(err => console.error("Error loading KAPILA/IPR documents:", err));

    fetch(`${API_URL}/kec/ief/invention_disclosures`)
      .then(res => {
        if (!res.ok) throw new Error("Fetch failed");
        return res.json();
      })
      .then(data => setDbInventionDisclosures(data))
      .catch(err => console.error("Error loading Invention Disclosure documents:", err));

    fetch(`${API_URL}/kec/ief/achievements`)
      .then(res => {
        if (!res.ok) throw new Error("Fetch failed");
        return res.json();
      })
      .then(data => setDbAchievements(data))
      .catch(err => console.error("Error loading Achievements documents:", err));
  }, []);

  const handleMouseEnter = (dropdownName) => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setActiveDropdowns(prev => ({ ...prev, [dropdownName]: true }));
  };

  const handleMouseLeave = (dropdownName) => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
    }
    closeTimerRef.current = setTimeout(() => {
      setActiveDropdowns(prev => ({ ...prev, [dropdownName]: false }));
    }, 250);
  };

  const handleDropdownClick = (dropdownName, e) => {
    if (e) {
      e.stopPropagation();
    }
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setActiveDropdowns(prev => {
      const willOpen = !prev[dropdownName];
      const isNested = ['previousYearPlan', 'overallReport', 'previousEmdcActivity', 'nirfAriia', 'iicRatings'].includes(dropdownName);
      if (willOpen) {
        if (!isNested) {
          return { [dropdownName]: true };
        }
        return { ...prev, [dropdownName]: true };
      } else {
        return { ...prev, [dropdownName]: false };
      }
    });
  };

  // Close dropdowns on outside click or Escape key
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (!e.target.closest('.nav')) {
        setActiveDropdowns({});
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveDropdowns({});
      }
    };
    document.addEventListener('click', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('click', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
      if (closeTimerRef.current) {
        clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  // Lock background scroll when contact modal is open
  useEffect(() => {
    if (showContactModal) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      const handleKeyDown = (e) => {
        if (e.key === 'Escape') handleCloseModal();
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => {
        document.body.style.overflow = originalOverflow || 'unset';
        window.removeEventListener('keydown', handleKeyDown);
      };
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [showContactModal]);

  const handleContactClick = (e) => {
    e.preventDefault();
    setShowContactModal(true);
  };

  const handleCloseModal = () => {
    setShowContactModal(false);
  };

  return (
    <>
      <nav className="nav">
        {/* Brand visible only on mobile */}
        <span className="nav-brand">
          <Link to="/ief" style={{ color: 'inherit', textDecoration: 'none' }}>IEF @ KEC</Link>
        </span>

        {/* Hamburger button */}
        <button
          className="hamburger-btn"
          aria-label="Toggle navigation"
          onClick={() => setIsMobileOpen(prev => !prev)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <ul className={`navItems${isMobileOpen ? ' mobile-open' : ''}`}>

          <li><Link to="/ief" className="link">Home</Link></li>

          <li className={dbPolicies.length > 0 ? "dropdown" : "link"}
            onMouseEnter={() => dbPolicies.length > 0 && handleMouseEnter('policies')}
            onMouseLeave={() => dbPolicies.length > 0 && handleMouseLeave('policies')}
            onClick={(e) => dbPolicies.length > 0 && handleDropdownClick('policies', e)}>
            Policies {dbPolicies.length > 0 && "▾"}
            {dbPolicies.length > 0 && activeDropdowns.policies && (
              <ul 
                className="dropdownMenu" 
                onClick={e => e.stopPropagation()}
                onMouseEnter={() => handleMouseEnter('policies')}
                onMouseLeave={() => handleMouseLeave('policies')}
              >
                {dbPolicies.map(policy => (
                  <li key={policy.id}>
                    <a 
                      href={getDocumentUrl(policy.pdf_path)} 
                      className="link" 
                      target="_blank" 
                      rel="noopener noreferrer"
                    >
                      {policy.policy_name}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </li>

          <li className={dbMembers.length > 0 ? "dropdown" : "link"}
            onMouseEnter={() => dbMembers.length > 0 && handleMouseEnter('members')}
            onMouseLeave={() => dbMembers.length > 0 && handleMouseLeave('members')}
            onClick={(e) => dbMembers.length > 0 && handleDropdownClick('members', e)}>
            Members {dbMembers.length > 0 && "▾"}
            {dbMembers.length > 0 && activeDropdowns.members && (
              <ul 
                className="dropdownMenu" 
                onClick={e => e.stopPropagation()}
                onMouseEnter={() => handleMouseEnter('members')}
                onMouseLeave={() => handleMouseLeave('members')}
              >
                {dbMembers.map(member => (
                  <li key={member.id}>
                    <a 
                      href={getDocumentUrl(member.pdf_path)} 
                      className="link" 
                      target="_blank" 
                      rel="noopener noreferrer"
                    >
                      {member.member_list_name}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </li>

          <li className="dropdown"
            onMouseEnter={() => handleMouseEnter('yearPlan')}
            onMouseLeave={() => handleMouseLeave('yearPlan')}
            onClick={(e) => handleDropdownClick('yearPlan', e)}>
            Year Plan ▾
            {activeDropdowns.yearPlan && (
              <ul 
                className="dropdownMenu" 
                onClick={e => e.stopPropagation()}
                onMouseEnter={() => handleMouseEnter('yearPlan')}
                onMouseLeave={() => handleMouseLeave('yearPlan')}
              >
                {dbYearPlans.filter(p => p.plan_type === 'current').map(plan => (
                  <li key={plan.id}>
                    <a 
                      href={getDocumentUrl(plan.pdf_path)} 
                      className="link" 
                      target="_blank" 
                      rel="noopener noreferrer"
                    >
                      {plan.year_plan_name}
                    </a>
                  </li>
                ))}
                
                {dbYearPlans.filter(p => p.plan_type === 'previous').length > 0 && (
                  <li className="nestedDropdown link"
                    onMouseEnter={() => handleMouseEnter('previousYearPlan')}
                    onMouseLeave={() => handleMouseLeave('previousYearPlan')}
                    onClick={(e) => handleDropdownClick('previousYearPlan', e)}
                    style={{ color: 'rgba(255, 255, 255, 0.95)' }}
                  >
                    Previous Year Plan ▸
                    {activeDropdowns.previousYearPlan && (
                      <ul 
                        className="nestedDropdownMenu" 
                        onClick={e => e.stopPropagation()}
                        onMouseEnter={() => handleMouseEnter('previousYearPlan')}
                        onMouseLeave={() => handleMouseLeave('previousYearPlan')}
                      >
                        {dbYearPlans.filter(p => p.plan_type === 'previous').map(plan => (
                          <li key={plan.id}>
                            <a 
                              href={getDocumentUrl(plan.pdf_path)} 
                              className="link" 
                              target="_blank" 
                              rel="noopener noreferrer"
                            >
                              {plan.year_plan_name}
                            </a>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                )}
              </ul>
            )}
          </li>

          <li className={dbIicActivities.length > 0 ? "dropdown" : "link"}
            onMouseEnter={() => dbIicActivities.length > 0 && handleMouseEnter('iicActivities')}
            onMouseLeave={() => dbIicActivities.length > 0 && handleMouseLeave('iicActivities')}
            onClick={(e) => dbIicActivities.length > 0 && handleDropdownClick('iicActivities', e)}
            style={{ color: 'rgba(255, 255, 255, 0.95)' }}
          >
            IIC - Activities {dbIicActivities.length > 0 && '▾'}
            {dbIicActivities.length > 0 && activeDropdowns.iicActivities && (
              <ul 
                className="dropdownMenu" 
                onClick={e => e.stopPropagation()}
                onMouseEnter={() => handleMouseEnter('iicActivities')}
                onMouseLeave={() => handleMouseLeave('iicActivities')}
              >
                {dbIicActivities.filter(p => p.activity_type === 'activity').map(act => (
                  <li key={act.id}>
                    <a 
                      href={getDocumentUrl(act.pdf_path)} 
                      className="link" 
                      target="_blank" 
                      rel="noopener noreferrer"
                    >
                      {act.activity_name}
                    </a>
                  </li>
                ))}
                
                {dbIicActivities.filter(p => p.activity_type === 'overall').length > 0 && (
                  <li className="nestedDropdown link"
                    onMouseEnter={() => handleMouseEnter('overallReport')}
                    onMouseLeave={() => handleMouseLeave('overallReport')}
                    onClick={(e) => handleDropdownClick('overallReport', e)}
                    style={{ color: 'rgba(255, 255, 255, 0.95)' }}
                  >
                    Overall Report Year ▸
                    {activeDropdowns.overallReport && (
                      <ul 
                        className="nestedDropdownMenu" 
                        onClick={e => e.stopPropagation()}
                        onMouseEnter={() => handleMouseEnter('overallReport')}
                        onMouseLeave={() => handleMouseLeave('overallReport')}
                      >
                        {dbIicActivities.filter(p => p.activity_type === 'overall').map(act => (
                          <li key={act.id}>
                            <a 
                              href={getDocumentUrl(act.pdf_path)} 
                              className="link" 
                              target="_blank" 
                              rel="noopener noreferrer"
                            >
                              {act.activity_name}
                            </a>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                )}
              </ul>
            )}
          </li>

          <li className={dbEmdcActivities.length > 0 ? "dropdown" : "link"}
            onMouseEnter={() => dbEmdcActivities.length > 0 && handleMouseEnter('emdcActivities')}
            onMouseLeave={() => dbEmdcActivities.length > 0 && handleMouseLeave('emdcActivities')}
            onClick={(e) => dbEmdcActivities.length > 0 && handleDropdownClick('emdcActivities', e)}
            style={{ color: 'rgba(255, 255, 255, 0.95)' }}
          >
            EMDC Activities {dbEmdcActivities.length > 0 && '▾'}
            {dbEmdcActivities.length > 0 && activeDropdowns.emdcActivities && (
              <ul 
                className="dropdownMenu" 
                onClick={e => e.stopPropagation()}
                onMouseEnter={() => handleMouseEnter('emdcActivities')}
                onMouseLeave={() => handleMouseLeave('emdcActivities')}
              >
                {dbEmdcActivities.filter(p => p.activity_type === 'current' || !p.activity_type).map(act => (
                  <li key={act.id}>
                    <a 
                      href={getDocumentUrl(act.pdf_path)} 
                      className="link" 
                      target="_blank" 
                      rel="noopener noreferrer"
                    >
                      {act.activity_name}
                    </a>
                  </li>
                ))}

                {dbEmdcActivities.filter(p => p.activity_type === 'previous').length > 0 && (
                  <li className="nestedDropdown link"
                    onMouseEnter={() => handleMouseEnter('previousEmdcActivity')}
                    onMouseLeave={() => handleMouseLeave('previousEmdcActivity')}
                    onClick={(e) => handleDropdownClick('previousEmdcActivity', e)}
                    style={{ color: 'rgba(255, 255, 255, 0.95)' }}
                  >
                    Previous Year Activities ▸
                    {activeDropdowns.previousEmdcActivity && (
                      <ul 
                        className="nestedDropdownMenu" 
                        onClick={e => e.stopPropagation()}
                        onMouseEnter={() => handleMouseEnter('previousEmdcActivity')}
                        onMouseLeave={() => handleMouseLeave('previousEmdcActivity')}
                      >
                        {dbEmdcActivities.filter(p => p.activity_type === 'previous').map(act => (
                          <li key={act.id}>
                            <a 
                              href={getDocumentUrl(act.pdf_path)} 
                              className="link" 
                              target="_blank" 
                              rel="noopener noreferrer"
                            >
                              {act.activity_name}
                            </a>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                )}
              </ul>
            )}
          </li>

          <li className={dbRatings.length > 0 ? "dropdown" : "link"}
            onMouseEnter={() => dbRatings.length > 0 && handleMouseEnter('ratings')}
            onMouseLeave={() => dbRatings.length > 0 && handleMouseLeave('ratings')}
            onClick={(e) => dbRatings.length > 0 && handleDropdownClick('ratings', e)}
            style={{ color: 'rgba(255, 255, 255, 0.95)' }}
          >
            Ratings {dbRatings.length > 0 && '▾'}
            {dbRatings.length > 0 && activeDropdowns.ratings && (
              <ul 
                className="dropdownMenu" 
                onClick={e => e.stopPropagation()}
                onMouseEnter={() => handleMouseEnter('ratings')}
                onMouseLeave={() => handleMouseLeave('ratings')}
              >
                {dbRatings.some(r => r.rating_type === 'nirf_ariia') && (
                  <li className="nestedDropdown"
                    onMouseEnter={() => handleMouseEnter('nirfAriia')}
                    onMouseLeave={() => handleMouseLeave('nirfAriia')}
                    onClick={(e) => handleDropdownClick('nirfAriia', e)}>
                    NIRF/ARIIA
                    {activeDropdowns.nirfAriia && (
                      <ul 
                        className="nestedDropdownMenu" 
                        onClick={e => e.stopPropagation()}
                        onMouseEnter={() => handleMouseEnter('nirfAriia')}
                        onMouseLeave={() => handleMouseLeave('nirfAriia')}
                      >
                        {dbRatings.filter(r => r.rating_type === 'nirf_ariia').map(r => (
                          <li key={r.id}>
                            <a href={getDocumentUrl(r.pdf_path)} className="link" target="_blank" rel="noopener noreferrer">
                              {r.rating_name}
                            </a>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                )}
                {dbRatings.some(r => r.rating_type === 'iic_rating') && (
                  <li className="nestedDropdown"
                    onMouseEnter={() => handleMouseEnter('iicRatings')}
                    onMouseLeave={() => handleMouseLeave('iicRatings')}
                    onClick={(e) => handleDropdownClick('iicRatings', e)}>
                    IIC Ratings
                    {activeDropdowns.iicRatings && (
                      <ul 
                        className="nestedDropdownMenu" 
                        onClick={e => e.stopPropagation()}
                        onMouseEnter={() => handleMouseEnter('iicRatings')}
                        onMouseLeave={() => handleMouseLeave('iicRatings')}
                      >
                        {dbRatings.filter(r => r.rating_type === 'iic_rating').map(r => (
                          <li key={r.id}>
                            <a href={getDocumentUrl(r.pdf_path)} className="link" target="_blank" rel="noopener noreferrer">
                              {r.rating_name}
                            </a>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                )}
              </ul>
            )}
          </li>

          <li className={dbSparkFunds.length > 0 ? "dropdown" : "link"}
            onMouseEnter={() => dbSparkFunds.length > 0 && handleMouseEnter('sparkFund')}
            onMouseLeave={() => dbSparkFunds.length > 0 && handleMouseLeave('sparkFund')}
            onClick={(e) => dbSparkFunds.length > 0 && handleDropdownClick('sparkFund', e)}
            style={{ color: 'rgba(255, 255, 255, 0.95)' }}
          >
            Spark Fund {dbSparkFunds.length > 0 && '▾'}
            {dbSparkFunds.length > 0 && activeDropdowns.sparkFund && (
              <ul 
                className="dropdownMenu" 
                onClick={e => e.stopPropagation()}
                onMouseEnter={() => handleMouseEnter('sparkFund')}
                onMouseLeave={() => handleMouseLeave('sparkFund')}
              >
                {dbSparkFunds.map(fund => (
                  <li key={fund.id}>
                    <a 
                      href={getDocumentUrl(fund.pdf_path)} 
                      className="link" 
                      target="_blank" 
                      rel="noopener noreferrer"
                    >
                      {fund.document_name}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </li>

          <li className={dbAnnualReports.length > 0 ? "dropdown" : "link"}
            onMouseEnter={() => dbAnnualReports.length > 0 && handleMouseEnter('annualReport')}
            onMouseLeave={() => dbAnnualReports.length > 0 && handleMouseLeave('annualReport')}
            onClick={(e) => dbAnnualReports.length > 0 && handleDropdownClick('annualReport', e)}
            style={{ color: 'rgba(255, 255, 255, 0.95)' }}
          >
            Annual Report {dbAnnualReports.length > 0 && '▾'}
            {dbAnnualReports.length > 0 && activeDropdowns.annualReport && (
              <ul 
                className="dropdownMenu" 
                onClick={e => e.stopPropagation()}
                onMouseEnter={() => handleMouseEnter('annualReport')}
                onMouseLeave={() => handleMouseLeave('annualReport')}
              >
                {dbAnnualReports.map(report => (
                  <li key={report.id}>
                    <a 
                      href={getDocumentUrl(report.pdf_path)} 
                      className="link" 
                      target="_blank" 
                      rel="noopener noreferrer"
                    >
                      {report.report_name}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </li>

          <li className={dbKapilaIprs.length > 0 ? "dropdown" : "link"}
            onMouseEnter={() => dbKapilaIprs.length > 0 && handleMouseEnter('kapilaIpr')}
            onMouseLeave={() => dbKapilaIprs.length > 0 && handleMouseLeave('kapilaIpr')}
            onClick={(e) => dbKapilaIprs.length > 0 && handleDropdownClick('kapilaIpr', e)}
            style={{ color: 'rgba(255, 255, 255, 0.95)' }}
          >
            KAPILA / IPR {dbKapilaIprs.length > 0 && '▾'}
            {dbKapilaIprs.length > 0 && activeDropdowns.kapilaIpr && (
              <ul 
                className="dropdownMenu" 
                onClick={e => e.stopPropagation()}
                onMouseEnter={() => handleMouseEnter('kapilaIpr')}
                onMouseLeave={() => handleMouseLeave('kapilaIpr')}
              >
                {dbKapilaIprs.map(item => (
                  <li key={item.id}>
                    <a 
                      href={getDocumentUrl(item.pdf_path)} 
                      className="link" 
                      target="_blank" 
                      rel="noopener noreferrer"
                    >
                      {item.activity_name}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </li>

          <li className={dbInventionDisclosures.length > 0 ? "dropdown" : "link"}
            onMouseEnter={() => dbInventionDisclosures.length > 0 && handleMouseEnter('inventionDisclosure')}
            onMouseLeave={() => dbInventionDisclosures.length > 0 && handleMouseLeave('inventionDisclosure')}
            onClick={(e) => dbInventionDisclosures.length > 0 && handleDropdownClick('inventionDisclosure', e)}
            style={{ color: 'rgba(255, 255, 255, 0.95)' }}
          >
            Invention Disclosure {dbInventionDisclosures.length > 0 && '▾'}
            {dbInventionDisclosures.length > 0 && activeDropdowns.inventionDisclosure && (
              <ul 
                className="dropdownMenu" 
                onClick={e => e.stopPropagation()}
                onMouseEnter={() => handleMouseEnter('inventionDisclosure')}
                onMouseLeave={() => handleMouseLeave('inventionDisclosure')}
              >
                {dbInventionDisclosures.map(item => (
                  <li key={item.id}>
                    <a 
                      href={getDocumentUrl(item.pdf_path)} 
                      className="link" 
                      target="_blank" 
                      rel="noopener noreferrer"
                    >
                      {item.title}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </li>

          <li><Link to="/ief/achievements" className="link">Achievements</Link></li>
          <li><Link to="/ief/gallery" className="link">Gallery</Link></li>
          <li><a href="https://rnd.kongu.edu/#/patents" target="_blank" rel="noopener noreferrer" className="link">Patent Details</a></li>
          <li><a href="" className="link" onClick={handleContactClick}>Contact</a></li>

        </ul>
      </nav>

      {showContactModal && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={handleCloseModal}>
              <i className="fas fa-times"></i>
            </button>

            <div className="modal-header">
              <h3>Connect With Us</h3>
              <div className="modal-divider"></div>
            </div>

            <div className="modal-body-premium">
              <div className="contact-person-card">
                <div className="person-avatar">
                  <i className="fas fa-user-tie"></i>
                </div>
                <div className="person-details">
                  <h4>{dbContact?.name || "Dr. Praveen Kumar Subramanian"}</h4>
                  <p>{dbContact?.designation || "Convener – Innovation and Entrepreneurship Forum KEC (IEF @ KEC)"}</p>
                </div>
              </div>

              <div className="contact-methods-grid">
                <a href={`https://wa.me/${(dbContact?.whatsapp || '919500575414').replace(/[^0-9]/g, '')}`} target="_blank" rel="noopener noreferrer" className="contact-method-card whatsapp">
                  <div className="method-icon"><i className="fab fa-whatsapp"></i></div>
                  <div className="method-info">
                    <span>Whatsapp</span>
                    <strong>{dbContact?.whatsapp || "+91-9500-575-414"}</strong>
                  </div>
                </a>

                <a href={`tel:${(dbContact?.phone || '916382650340').replace(/[^0-9+]/g, '')}`} className="contact-method-card call">
                  <div className="method-icon"><i className="fas fa-phone-alt"></i></div>
                  <div className="method-info">
                    <span>Call Us</span>
                    <strong>{dbContact?.phone || "+91-6382-650-340"}</strong>
                  </div>
                </a>

                <a href={`mailto:${dbContact?.personal_email || 'praveenkumar.mts@kongu.edu'}`} className="contact-method-card email">
                  <div className="method-icon"><i className="fas fa-envelope"></i></div>
                  <div className="method-info">
                    <span>Personal Email</span>
                    <strong>{dbContact?.personal_email || "praveenkumar.mts@kongu.edu"}</strong>
                  </div>
                </a>

                <a href={`mailto:${dbContact?.official_email || 'iickec@kongu.edu'}`} className="contact-method-card official">
                  <div className="method-icon"><i className="fas fa-university"></i></div>
                  <div className="method-info">
                    <span>Official Email</span>
                    <strong>{dbContact?.official_email || "iickec@kongu.edu"}</strong>
                  </div>
                </a>
              </div>

              {(dbContact?.facebook_url || dbContact?.twitter_url || dbContact?.instagram_url) && (
                <div className="modal-socials">
                  {dbContact?.facebook_url && (
                    <a href={dbContact.facebook_url} target="_blank" rel="noopener noreferrer" className="social-pill fb">
                      <i className="fab fa-facebook-f"></i> Facebook
                    </a>
                  )}
                  {dbContact?.twitter_url && (
                    <a href={dbContact.twitter_url} target="_blank" rel="noopener noreferrer" className="social-pill tw">
                      <i className="fab fa-twitter"></i> Twitter
                    </a>
                  )}
                  {dbContact?.instagram_url && (
                    <a href={dbContact.instagram_url} target="_blank" rel="noopener noreferrer" className="social-pill ig">
                      <i className="fab fa-instagram"></i> Instagram
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;