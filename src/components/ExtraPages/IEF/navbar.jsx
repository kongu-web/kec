import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './IEF.css'; // Import the CSS file

const API_URL = process.env.REACT_APP_API_URL || (typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') ? 'http://localhost:8000' : 'https://api.kongu.edu');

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

  const isMobile = () => window.innerWidth <= 768;

  const handleMouseEnter = (dropdownName) => {
    if (isMobile()) return;
    setActiveDropdowns(prev => ({ ...prev, [dropdownName]: true }));
  };

  const handleMouseLeave = (dropdownName) => {
    if (isMobile()) return;
    setActiveDropdowns(prev => ({ ...prev, [dropdownName]: false }));
  };

  const handleDropdownClick = (dropdownName) => {
    if (!isMobile()) return;
    setActiveDropdowns(prev => ({ ...prev, [dropdownName]: !prev[dropdownName] }));
  };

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
        <span className="nav-brand">IEF @ KEC</span>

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

          <li className={dbPolicies.length > 0 ? "dropdown" : "link"}
            onMouseEnter={() => dbPolicies.length > 0 && handleMouseEnter('policies')}
            onMouseLeave={() => dbPolicies.length > 0 && handleMouseLeave('policies')}
            onClick={() => dbPolicies.length > 0 && handleDropdownClick('policies')}>
            Policies {dbPolicies.length > 0 && "▾"}
            {dbPolicies.length > 0 && activeDropdowns.policies && (
              <ul className="dropdownMenu">
                {dbPolicies.map(policy => (
                  <li key={policy.id}>
                    <a 
                      href={`${API_URL}${policy.pdf_path}`} 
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
            onClick={() => dbMembers.length > 0 && handleDropdownClick('members')}>
            Members {dbMembers.length > 0 && "▾"}
            {dbMembers.length > 0 && activeDropdowns.members && (
              <ul className="dropdownMenu">
                {dbMembers.map(member => (
                  <li key={member.id}>
                    <a 
                      href={`${API_URL}${member.pdf_path}`} 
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
            onClick={() => handleDropdownClick('yearPlan')}>
            Year Plan ▾
            {activeDropdowns.yearPlan && (
              <ul className="dropdownMenu">
                {dbYearPlans.filter(p => p.plan_type === 'current').map(plan => (
                  <li key={plan.id}>
                    <a 
                      href={`${API_URL}${plan.pdf_path}`} 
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
                    style={{ color: 'rgba(255, 255, 255, 0.95)' }}
                  >
                    Previous Year Plan ▸
                    {activeDropdowns.previousYearPlan && (
                      <ul className="nestedDropdownMenu">
                        {dbYearPlans.filter(p => p.plan_type === 'previous').map(plan => (
                          <li key={plan.id}>
                            <a 
                              href={`${API_URL}${plan.pdf_path}`} 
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
            onClick={() => dbIicActivities.length > 0 && handleDropdownClick('iicActivities')}
            style={{ color: 'rgba(255, 255, 255, 0.95)' }}
          >
            IIC - Activities {dbIicActivities.length > 0 && '▾'}
            {dbIicActivities.length > 0 && activeDropdowns.iicActivities && (
              <ul className="dropdownMenu">
                {dbIicActivities.filter(p => p.activity_type === 'activity').map(act => (
                  <li key={act.id}>
                    <a 
                      href={`${API_URL}${act.pdf_path}`} 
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
                    style={{ color: 'rgba(255, 255, 255, 0.95)' }}
                  >
                    Overall Report Year ▸
                    {activeDropdowns.overallReport && (
                      <ul className="nestedDropdownMenu">
                        {dbIicActivities.filter(p => p.activity_type === 'overall').map(act => (
                          <li key={act.id}>
                            <a 
                              href={`${API_URL}${act.pdf_path}`} 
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
            onClick={() => dbEmdcActivities.length > 0 && handleDropdownClick('emdcActivities')}
            style={{ color: 'rgba(255, 255, 255, 0.95)' }}
          >
            EMDC Activities {dbEmdcActivities.length > 0 && '▾'}
            {dbEmdcActivities.length > 0 && activeDropdowns.emdcActivities && (
              <ul className="dropdownMenu">
                {dbEmdcActivities.filter(p => p.activity_type === 'current' || !p.activity_type).map(act => (
                  <li key={act.id}>
                    <a 
                      href={`${API_URL}${act.pdf_path}`} 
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
                    style={{ color: 'rgba(255, 255, 255, 0.95)' }}
                  >
                    Previous Year Activities ▸
                    {activeDropdowns.previousEmdcActivity && (
                      <ul className="nestedDropdownMenu">
                        {dbEmdcActivities.filter(p => p.activity_type === 'previous').map(act => (
                          <li key={act.id}>
                            <a 
                              href={`${API_URL}${act.pdf_path}`} 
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
            onClick={() => dbRatings.length > 0 && handleDropdownClick('ratings')}
            style={{ color: 'rgba(255, 255, 255, 0.95)' }}
          >
            Ratings {dbRatings.length > 0 && '▾'}
            {dbRatings.length > 0 && activeDropdowns.ratings && (
              <ul className="dropdownMenu">
                {dbRatings.some(r => r.rating_type === 'nirf_ariia') && (
                  <li className="nestedDropdown"
                    onMouseEnter={() => handleMouseEnter('nirfAriia')}
                    onMouseLeave={() => handleMouseLeave('nirfAriia')}>
                    NIRF/ARIIA
                    {activeDropdowns.nirfAriia && (
                      <ul className="nestedDropdownMenu">
                        {dbRatings.filter(r => r.rating_type === 'nirf_ariia').map(r => (
                          <li key={r.id}>
                            <a href={`${API_URL}${r.pdf_path}`} className="link" target="_blank" rel="noopener noreferrer">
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
                    onMouseLeave={() => handleMouseLeave('iicRatings')}>
                    IIC Ratings
                    {activeDropdowns.iicRatings && (
                      <ul className="nestedDropdownMenu">
                        {dbRatings.filter(r => r.rating_type === 'iic_rating').map(r => (
                          <li key={r.id}>
                            <a href={`${API_URL}${r.pdf_path}`} className="link" target="_blank" rel="noopener noreferrer">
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
            onClick={() => dbSparkFunds.length > 0 && handleDropdownClick('sparkFund')}
            style={{ color: 'rgba(255, 255, 255, 0.95)' }}
          >
            Spark Fund {dbSparkFunds.length > 0 && '▾'}
            {dbSparkFunds.length > 0 && activeDropdowns.sparkFund && (
              <ul className="dropdownMenu">
                {dbSparkFunds.map(fund => (
                  <li key={fund.id}>
                    <a 
                      href={`${API_URL}${fund.pdf_path}`} 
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
            onClick={() => dbAnnualReports.length > 0 && handleDropdownClick('annualReport')}
            style={{ color: 'rgba(255, 255, 255, 0.95)' }}
          >
            Annual Report {dbAnnualReports.length > 0 && '▾'}
            {dbAnnualReports.length > 0 && activeDropdowns.annualReport && (
              <ul className="dropdownMenu">
                {dbAnnualReports.map(report => (
                  <li key={report.id}>
                    <a 
                      href={`${API_URL}${report.pdf_path}`} 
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
            onClick={() => dbKapilaIprs.length > 0 && handleDropdownClick('kapilaIpr')}
            style={{ color: 'rgba(255, 255, 255, 0.95)' }}
          >
            KAPILA / IPR {dbKapilaIprs.length > 0 && '▾'}
            {dbKapilaIprs.length > 0 && activeDropdowns.kapilaIpr && (
              <ul className="dropdownMenu">
                {dbKapilaIprs.map(item => (
                  <li key={item.id}>
                    <a 
                      href={`${API_URL}${item.pdf_path}`} 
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
            onClick={() => dbInventionDisclosures.length > 0 && handleDropdownClick('inventionDisclosure')}
            style={{ color: 'rgba(255, 255, 255, 0.95)' }}
          >
            Invention Disclosure {dbInventionDisclosures.length > 0 && '▾'}
            {dbInventionDisclosures.length > 0 && activeDropdowns.inventionDisclosure && (
              <ul className="dropdownMenu">
                {dbInventionDisclosures.map(item => (
                  <li key={item.id}>
                    <a 
                      href={`${API_URL}${item.pdf_path}`} 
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

          <li className={dbAchievements.length > 0 ? "dropdown" : "link"}
            onMouseEnter={() => dbAchievements.length > 0 && handleMouseEnter('achievements')}
            onMouseLeave={() => dbAchievements.length > 0 && handleMouseLeave('achievements')}
            onClick={() => dbAchievements.length > 0 && handleDropdownClick('achievements')}
            style={{ color: 'rgba(255, 255, 255, 0.95)' }}
          >
            Achievements {dbAchievements.length > 0 && '▾'}
            {dbAchievements.length > 0 && activeDropdowns.achievements && (
              <ul className="dropdownMenu">
                {dbAchievements.map(item => (
                  <li key={item.id}>
                    <a 
                      href={`${API_URL}${item.pdf_path}`} 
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
          <li><Link to="/ief/gallery" className="link">Gallery</Link></li>
          <li><a href="https://rnd.kongu.edu/#/patents" target="_blank" rel="noopener noreferrer" className="link">Patent Details</a></li>
          <li><a href="" className="link" onClick={handleContactClick}>Contact</a></li> {/* Apply className */}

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

                <a href={`tel:${(dbContact?.phone || '+916382650340').replace(/[^0-9+]/g, '')}`} className="contact-method-card phone">
                  <div className="method-icon"><i className="fas fa-phone-alt"></i></div>
                  <div className="method-info">
                    <span>Call Us</span>
                    <strong>{dbContact?.phone || "+91-6382-650-340"}</strong>
                  </div>
                </a>

                <a href={`mailto:${dbContact?.personal_email || "praveenkumar.mts@kongu.edu"}`} className="contact-method-card email">
                  <div className="method-icon"><i className="fas fa-envelope"></i></div>
                  <div className="method-info">
                    <span>Personal</span>
                    <strong>{dbContact?.personal_email || "praveenkumar.mts@kongu.edu"}</strong>
                  </div>
                </a>

                <a href={`mailto:${dbContact?.official_email || "iickec@kongu.edu"}`} className="contact-method-card email-official">
                  <div className="method-icon"><i className="fas fa-building"></i></div>
                  <div className="method-info">
                    <span>Official</span>
                    <strong>{dbContact?.official_email || "iickec@kongu.edu"}</strong>
                  </div>
                </a>
              </div>

              <div className="social-connect">
                <p>Follow our Journey</p>
                <div className="social-pills">
                  <a href="https://www.facebook.com/iickec" target="_blank" rel="noopener noreferrer" className="social-pill fb">
                    <i className="fab fa-facebook-f"></i> Facebook
                  </a>
                  <a href="https://twitter.com/IicKongu" target="_blank" rel="noopener noreferrer" className="social-pill tw">
                    <i className="fab fa-twitter"></i> Twitter
                  </a>
                  <a href="https://www.instagram.com/iic_kec/" target="_blank" rel="noopener noreferrer" className="social-pill ig">
                    <i className="fab fa-instagram"></i> Instagram
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;