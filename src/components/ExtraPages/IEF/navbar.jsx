import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import './IEF.css'; // Import the CSS file

const API_URL = ((typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')) ? 'http://localhost:8000' : (process.env.REACT_APP_API_URL || 'https://api.kongu.edu'));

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

  const sortAcademicYears = (list, nameKey = 'activity_name') => {
    return [...list].sort((a, b) => {
      const aVal = (a[nameKey] || '').trim();
      const bVal = (b[nameKey] || '').trim();
      return bVal.localeCompare(aVal, undefined, { numeric: true });
    });
  };

  const isNestedKey = (key) => ['previousYearPlan', 'overallReport', 'previousEmdcActivity', 'nirfAriia', 'iicRatings'].includes(key);

  const getParentForNested = (nestedKey) => {
    if (nestedKey === 'previousYearPlan') return 'yearPlan';
    if (nestedKey === 'overallReport') return 'iicActivities';
    if (nestedKey === 'previousEmdcActivity') return 'emdcActivities';
    if (nestedKey === 'nirfAriia' || nestedKey === 'iicRatings') return 'ratings';
    return null;
  };

  const isMobile = () => typeof window !== 'undefined' && window.innerWidth <= 992;

  const handleMouseEnter = (dropdownName) => {
    if (isMobile()) return;
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    if (!isNestedKey(dropdownName)) {
      // Immediately close any other top-level menu so only this hovered menu stays visible
      setActiveDropdowns({ [dropdownName]: true });
    } else {
      const parentKey = getParentForNested(dropdownName);
      setActiveDropdowns(prev => ({ ...prev, [parentKey]: true, [dropdownName]: true }));
    }
  };

  const handleMouseLeave = (dropdownName) => {
    if (isMobile()) return;
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
    }
    closeTimerRef.current = setTimeout(() => {
      setActiveDropdowns(prev => {
        const next = { ...prev };
        delete next[dropdownName];
        if (!isNestedKey(dropdownName)) {
          if (dropdownName === 'yearPlan') delete next.previousYearPlan;
          if (dropdownName === 'iicActivities') delete next.overallReport;
          if (dropdownName === 'emdcActivities') delete next.previousEmdcActivity;
          if (dropdownName === 'ratings') { delete next.nirfAriia; delete next.iicRatings; }
        }
        return next;
      });
    }, 150);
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
      const isCurrentlyOpen = !!prev[dropdownName];
      if (isCurrentlyOpen) {
        const next = { ...prev };
        delete next[dropdownName];
        if (!isNestedKey(dropdownName)) {
          if (dropdownName === 'yearPlan') delete next.previousYearPlan;
          if (dropdownName === 'iicActivities') delete next.overallReport;
          if (dropdownName === 'emdcActivities') delete next.previousEmdcActivity;
          if (dropdownName === 'ratings') { delete next.nirfAriia; delete next.iicRatings; }
        }
        return next;
      } else {
        if (!isNestedKey(dropdownName)) {
          return { [dropdownName]: true };
        } else {
          const parentKey = getParentForNested(dropdownName);
          return { [parentKey]: true, [dropdownName]: true };
        }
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
      const originalBodyOverflow = document.body.style.overflow;
      const originalHtmlOverflow = document.documentElement.style.overflow;
      const originalBodyTouchAction = document.body.style.touchAction;

      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
      document.body.style.touchAction = 'none';

      const handleKeyDown = (e) => {
        if (e.key === 'Escape') handleCloseModal();
      };
      window.addEventListener('keydown', handleKeyDown);

      return () => {
        document.body.style.overflow = originalBodyOverflow || '';
        document.documentElement.style.overflow = originalHtmlOverflow || '';
        document.body.style.touchAction = originalBodyTouchAction || '';
        window.removeEventListener('keydown', handleKeyDown);
      };
    } else {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
      document.body.style.touchAction = '';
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

          <li onMouseEnter={() => { if (closeTimerRef.current) clearTimeout(closeTimerRef.current); setActiveDropdowns({}); }}>
            <Link to="/ief" className="link tab-trigger" onClick={() => { setActiveDropdowns({}); setIsMobileOpen(false); }}>Home</Link>
          </li>

          <li className={`dropdown${activeDropdowns.policies ? " active" : ""}`}
            onMouseEnter={() => handleMouseEnter('policies')}
            onMouseLeave={() => handleMouseLeave('policies')}
            onClick={(e) => handleDropdownClick('policies', e)}>
            <span className="tab-trigger">Policies ▾</span>
            {activeDropdowns.policies && (
              <ul 
                className="dropdownMenu" 
                onClick={e => e.stopPropagation()}
                onMouseEnter={() => handleMouseEnter('policies')}
                onMouseLeave={() => handleMouseLeave('policies')}
              >
                {dbPolicies.length > 0 ? (
                  dbPolicies.map(policy => (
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
                  ))
                ) : (
                  <li className="no-docs-item">No policies uploaded yet</li>
                )}
              </ul>
            )}
          </li>

          <li className={`dropdown${activeDropdowns.members ? " active" : ""}`}
            onMouseEnter={() => handleMouseEnter('members')}
            onMouseLeave={() => handleMouseLeave('members')}
            onClick={(e) => handleDropdownClick('members', e)}>
            <span className="tab-trigger">Members ▾</span>
            {activeDropdowns.members && (
              <ul 
                className="dropdownMenu" 
                onClick={e => e.stopPropagation()}
                onMouseEnter={() => handleMouseEnter('members')}
                onMouseLeave={() => handleMouseLeave('members')}
              >
                {dbMembers.length > 0 ? (
                  dbMembers.map(member => (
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
                  ))
                ) : (
                  <li className="no-docs-item">No members list uploaded yet</li>
                )}
              </ul>
            )}
          </li>

          <li className={`dropdown${activeDropdowns.yearPlan ? " active" : ""}`}
            onMouseEnter={() => handleMouseEnter('yearPlan')}
            onMouseLeave={() => handleMouseLeave('yearPlan')}
            onClick={(e) => handleDropdownClick('yearPlan', e)}>
            <span className="tab-trigger">Year Plan ▾</span>
            {activeDropdowns.yearPlan && (
              <ul 
                className="dropdownMenu" 
                onClick={e => e.stopPropagation()}
                onMouseEnter={() => handleMouseEnter('yearPlan')}
                onMouseLeave={() => handleMouseLeave('yearPlan')}
              >
                {dbYearPlans.filter(p => (p.plan_type || '').toLowerCase() === 'current' || !p.plan_type).map(plan => (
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
                
                {dbYearPlans.filter(p => (p.plan_type || '').toLowerCase() === 'previous').length > 0 && (
                  <li className={`nestedDropdown link${activeDropdowns.previousYearPlan ? " active" : ""}`}
                    onMouseEnter={() => handleMouseEnter('previousYearPlan')}
                    onMouseLeave={() => handleMouseLeave('previousYearPlan')}
                    onClick={(e) => handleDropdownClick('previousYearPlan', e)}
                  >
                    <span className="nested-tab-trigger">Previous Year Plan ▸</span>
                    {activeDropdowns.previousYearPlan && (
                      <ul 
                        className="nestedDropdownMenu" 
                        onClick={e => e.stopPropagation()}
                        onMouseEnter={() => handleMouseEnter('previousYearPlan')}
                        onMouseLeave={() => handleMouseLeave('previousYearPlan')}
                      >
                        {dbYearPlans.filter(p => (p.plan_type || '').toLowerCase() === 'previous').map(plan => (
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

                {dbYearPlans.length === 0 && (
                  <li className="no-docs-item">No year plans uploaded yet</li>
                )}
              </ul>
            )}
          </li>

          <li className={`dropdown${activeDropdowns.iicActivities ? " active" : ""}`}
            onMouseEnter={() => handleMouseEnter('iicActivities')}
            onMouseLeave={() => handleMouseLeave('iicActivities')}
            onClick={(e) => handleDropdownClick('iicActivities', e)}
          >
            <span className="tab-trigger">IIC - Activities ▾</span>
            {activeDropdowns.iicActivities && (
              <ul 
                className="dropdownMenu" 
                onClick={e => e.stopPropagation()}
                onMouseEnter={() => handleMouseEnter('iicActivities')}
                onMouseLeave={() => handleMouseLeave('iicActivities')}
              >
                {sortAcademicYears(dbIicActivities.filter(p => (p.activity_type || '').toLowerCase() === 'activity' || !p.activity_type)).map(act => (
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
                
                {dbIicActivities.filter(p => (p.activity_type || '').toLowerCase() === 'overall').length > 0 && (
                  <li className={`nestedDropdown link${activeDropdowns.overallReport ? " active" : ""}`}
                    onMouseEnter={() => handleMouseEnter('overallReport')}
                    onMouseLeave={() => handleMouseLeave('overallReport')}
                    onClick={(e) => handleDropdownClick('overallReport', e)}
                  >
                    <span className="nested-tab-trigger">Overall Report Year ▸</span>
                    {activeDropdowns.overallReport && (
                      <ul 
                        className="nestedDropdownMenu" 
                        onClick={e => e.stopPropagation()}
                        onMouseEnter={() => handleMouseEnter('overallReport')}
                        onMouseLeave={() => handleMouseLeave('overallReport')}
                      >
                        {sortAcademicYears(dbIicActivities.filter(p => (p.activity_type || '').toLowerCase() === 'overall')).map(act => (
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

                {dbIicActivities.length === 0 && (
                  <li className="no-docs-item">No IIC activities uploaded yet</li>
                )}
              </ul>
            )}
          </li>

          <li className={`dropdown${activeDropdowns.emdcActivities ? " active" : ""}`}
            onMouseEnter={() => handleMouseEnter('emdcActivities')}
            onMouseLeave={() => handleMouseLeave('emdcActivities')}
            onClick={(e) => handleDropdownClick('emdcActivities', e)}
          >
            <span className="tab-trigger">EMDC Activities ▾</span>
            {activeDropdowns.emdcActivities && (
              <ul 
                className="dropdownMenu" 
                onClick={e => e.stopPropagation()}
                onMouseEnter={() => handleMouseEnter('emdcActivities')}
                onMouseLeave={() => handleMouseLeave('emdcActivities')}
              >
                {sortAcademicYears(dbEmdcActivities.filter(p => (p.activity_type || '').toLowerCase() === 'current' || !p.activity_type)).map(act => (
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

                {dbEmdcActivities.filter(p => (p.activity_type || '').toLowerCase() === 'previous').length > 0 && (
                  <li className={`nestedDropdown link${activeDropdowns.previousEmdcActivity ? " active" : ""}`}
                    onMouseEnter={() => handleMouseEnter('previousEmdcActivity')}
                    onMouseLeave={() => handleMouseLeave('previousEmdcActivity')}
                    onClick={(e) => handleDropdownClick('previousEmdcActivity', e)}
                  >
                    <span className="nested-tab-trigger">Previous Year Activities ▸</span>
                    {activeDropdowns.previousEmdcActivity && (
                      <ul 
                        className="nestedDropdownMenu" 
                        onClick={e => e.stopPropagation()}
                        onMouseEnter={() => handleMouseEnter('previousEmdcActivity')}
                        onMouseLeave={() => handleMouseLeave('previousEmdcActivity')}
                      >
                        {sortAcademicYears(dbEmdcActivities.filter(p => (p.activity_type || '').toLowerCase() === 'previous')).map(act => (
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

                {dbEmdcActivities.length === 0 && (
                  <li className="no-docs-item">No EMDC activities uploaded yet</li>
                )}
              </ul>
            )}
          </li>

          <li className={`dropdown${activeDropdowns.ratings ? " active" : ""}`}
            onMouseEnter={() => handleMouseEnter('ratings')}
            onMouseLeave={() => handleMouseLeave('ratings')}
            onClick={(e) => handleDropdownClick('ratings', e)}
          >
            <span className="tab-trigger">Ratings ▾</span>
            {activeDropdowns.ratings && (
              <ul 
                className="dropdownMenu" 
                onClick={e => e.stopPropagation()}
                onMouseEnter={() => handleMouseEnter('ratings')}
                onMouseLeave={() => handleMouseLeave('ratings')}
              >
                {dbRatings.some(r => (r.rating_type || '').toLowerCase() === 'nirf_ariia') && (
                  <li className={`nestedDropdown link${activeDropdowns.nirfAriia ? " active" : ""}`}
                    onMouseEnter={() => handleMouseEnter('nirfAriia')}
                    onMouseLeave={() => handleMouseLeave('nirfAriia')}
                    onClick={(e) => handleDropdownClick('nirfAriia', e)}>
                    <span className="nested-tab-trigger">NIRF/ARIIA ▸</span>
                    {activeDropdowns.nirfAriia && (
                      <ul 
                        className="nestedDropdownMenu" 
                        onClick={e => e.stopPropagation()}
                        onMouseEnter={() => handleMouseEnter('nirfAriia')}
                        onMouseLeave={() => handleMouseLeave('nirfAriia')}
                      >
                        {dbRatings.filter(r => (r.rating_type || '').toLowerCase() === 'nirf_ariia').map(r => (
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
                {dbRatings.some(r => (r.rating_type || '').toLowerCase() === 'iic_rating') && (
                  <li className={`nestedDropdown link${activeDropdowns.iicRatings ? " active" : ""}`}
                    onMouseEnter={() => handleMouseEnter('iicRatings')}
                    onMouseLeave={() => handleMouseLeave('iicRatings')}
                    onClick={(e) => handleDropdownClick('iicRatings', e)}>
                    <span className="nested-tab-trigger">IIC Ratings ▸</span>
                    {activeDropdowns.iicRatings && (
                      <ul 
                        className="nestedDropdownMenu" 
                        onClick={e => e.stopPropagation()}
                        onMouseEnter={() => handleMouseEnter('iicRatings')}
                        onMouseLeave={() => handleMouseLeave('iicRatings')}
                      >
                        {dbRatings.filter(r => (r.rating_type || '').toLowerCase() === 'iic_rating').map(r => (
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
                {dbRatings.length === 0 && (
                  <li className="no-docs-item">No ratings uploaded yet</li>
                )}
              </ul>
            )}
          </li>

          <li className={`dropdown${activeDropdowns.sparkFund ? " active" : ""}`}
            onMouseEnter={() => handleMouseEnter('sparkFund')}
            onMouseLeave={() => handleMouseLeave('sparkFund')}
            onClick={(e) => handleDropdownClick('sparkFund', e)}
          >
            <span className="tab-trigger">Spark Fund ▾</span>
            {activeDropdowns.sparkFund && (
              <ul 
                className="dropdownMenu" 
                onClick={e => e.stopPropagation()}
                onMouseEnter={() => handleMouseEnter('sparkFund')}
                onMouseLeave={() => handleMouseLeave('sparkFund')}
              >
                {dbSparkFunds.length > 0 ? (
                  dbSparkFunds.map(fund => (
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
                  ))
                ) : (
                  <li className="no-docs-item">No Spark Fund documents uploaded yet</li>
                )}
              </ul>
            )}
          </li>

          <li className={`dropdown${activeDropdowns.annualReport ? " active" : ""}`}
            onMouseEnter={() => handleMouseEnter('annualReport')}
            onMouseLeave={() => handleMouseLeave('annualReport')}
            onClick={(e) => handleDropdownClick('annualReport', e)}
          >
            <span className="tab-trigger">Annual Report ▾</span>
            {activeDropdowns.annualReport && (
              <ul 
                className="dropdownMenu" 
                onClick={e => e.stopPropagation()}
                onMouseEnter={() => handleMouseEnter('annualReport')}
                onMouseLeave={() => handleMouseLeave('annualReport')}
              >
                {dbAnnualReports.length > 0 ? (
                  dbAnnualReports.map(report => (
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
                  ))
                ) : (
                  <li className="no-docs-item">No Annual Reports uploaded yet</li>
                )}
              </ul>
            )}
          </li>

          <li className={`dropdown${activeDropdowns.kapilaIpr ? " active" : ""}`}
            onMouseEnter={() => handleMouseEnter('kapilaIpr')}
            onMouseLeave={() => handleMouseLeave('kapilaIpr')}
            onClick={(e) => handleDropdownClick('kapilaIpr', e)}
          >
            <span className="tab-trigger">KAPILA / IPR ▾</span>
            {activeDropdowns.kapilaIpr && (
              <ul 
                className="dropdownMenu" 
                onClick={e => e.stopPropagation()}
                onMouseEnter={() => handleMouseEnter('kapilaIpr')}
                onMouseLeave={() => handleMouseLeave('kapilaIpr')}
              >
                {dbKapilaIprs.length > 0 ? (
                  dbKapilaIprs.map(item => (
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
                  ))
                ) : (
                  <li className="no-docs-item">No KAPILA / IPR documents uploaded yet</li>
                )}
              </ul>
            )}
          </li>

          <li className={`dropdown${activeDropdowns.inventionDisclosure ? " active" : ""}`}
            onMouseEnter={() => handleMouseEnter('inventionDisclosure')}
            onMouseLeave={() => handleMouseLeave('inventionDisclosure')}
            onClick={(e) => handleDropdownClick('inventionDisclosure', e)}
          >
            <span className="tab-trigger">Invention Disclosure ▾</span>
            {activeDropdowns.inventionDisclosure && (
              <ul 
                className="dropdownMenu" 
                onClick={e => e.stopPropagation()}
                onMouseEnter={() => handleMouseEnter('inventionDisclosure')}
                onMouseLeave={() => handleMouseLeave('inventionDisclosure')}
              >
                {dbInventionDisclosures.length > 0 ? (
                  dbInventionDisclosures.map(item => (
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
                  ))
                ) : (
                  <li className="no-docs-item">No Invention Disclosure documents uploaded yet</li>
                )}
              </ul>
            )}
          </li>

          <li onMouseEnter={() => { if (closeTimerRef.current) clearTimeout(closeTimerRef.current); setActiveDropdowns({}); }}>
            <Link to="/ief/achievements" className="link tab-trigger" onClick={() => { setActiveDropdowns({}); setIsMobileOpen(false); }}>Achievements</Link>
          </li>
          <li onMouseEnter={() => { if (closeTimerRef.current) clearTimeout(closeTimerRef.current); setActiveDropdowns({}); }}>
            <Link to="/ief/gallery" className="link tab-trigger" onClick={() => { setActiveDropdowns({}); setIsMobileOpen(false); }}>Gallery</Link>
          </li>
          <li onMouseEnter={() => { if (closeTimerRef.current) clearTimeout(closeTimerRef.current); setActiveDropdowns({}); }}>
            <a href="https://rnd.kongu.edu/#/patents" target="_blank" rel="noopener noreferrer" className="link tab-trigger" onClick={() => { setActiveDropdowns({}); setIsMobileOpen(false); }}>Patent Details</a>
          </li>
          <li onMouseEnter={() => { if (closeTimerRef.current) clearTimeout(closeTimerRef.current); setActiveDropdowns({}); }}>
            <button type="button" className="link tab-trigger contact-btn" onClick={(e) => { handleContactClick(e); setIsMobileOpen(false); }}>Contact</button>
          </li>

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