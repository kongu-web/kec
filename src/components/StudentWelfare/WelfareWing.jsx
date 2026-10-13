import React, { useState } from 'react';
import StudentWelfareLayout from './StudentWelfareLayout';
import {
  FaHeartbeat,
  FaShieldAlt,
  FaIdCard,
  FaDownload,
  FaUserNurse,
  FaExternalLinkAlt,
  FaCheckCircle,
  FaSitemap,
  FaHandsHelping,
  FaFilePdf
} from 'react-icons/fa';

const WelfareWing = () => {
  const [activeTab, setActiveTab] = useState('counselling'); // 'counselling' | 'grievance' | 'insurance' | 'committees'

  // Insurance e-card state
  const [rollNo, setRollNo] = useState('');
  const [studentName, setStudentName] = useState('');
  const [dept, setDept] = useState('CSE');
  const [generatedCard, setGeneratedCard] = useState(null);

  const handleGenerateEcard = (e) => {
    e.preventDefault();
    if (!rollNo.trim() || !studentName.trim()) return;

    setGeneratedCard({
      policyNo: 'KEC/GHI/2026-27/' + rollNo.toUpperCase().trim(),
      name: studentName.trim(),
      rollNo: rollNo.toUpperCase().trim(),
      dept: dept,
      coverage: '₹ 2,00,000 (Medical / Inpatient)',
      validTill: '31 May 2027',
      tpa: 'MediAssist TPA / United India Insurance',
      emergencyContact: '04294-226500'
    });
  };

  return (
    <StudentWelfareLayout
      title="Welfare Wing - Student Support & Wellness"
      subtitle="Comprehensive wellness mechanisms covering psychological counselling, grievance redressal, and cashless medical insurance coverage."
    >
      {/* Sub-tabs for Welfare Wing */}
      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '30px' }} data-aos="fade-up">
        <button
          onClick={() => setActiveTab('counselling')}
          className={`sw-btn ${activeTab === 'counselling' ? 'sw-btn-primary' : ''}`}
          style={{
            background: activeTab === 'counselling' ? '' : '#ffffff',
            border: '1px solid #cbd5e1',
            color: activeTab === 'counselling' ? '#ffffff' : '#334155'
          }}
        >
          <FaHeartbeat /> Counselling &amp; Organogram
        </button>

        <button
          onClick={() => setActiveTab('grievance')}
          className={`sw-btn ${activeTab === 'grievance' ? 'sw-btn-primary' : ''}`}
          style={{
            background: activeTab === 'grievance' ? '' : '#ffffff',
            border: '1px solid #cbd5e1',
            color: activeTab === 'grievance' ? '#ffffff' : '#334155'
          }}
        >
          <FaShieldAlt /> Grievance Redressal
        </button>

        <button
          onClick={() => setActiveTab('insurance')}
          className={`sw-btn ${activeTab === 'insurance' ? 'sw-btn-primary' : ''}`}
          style={{
            background: activeTab === 'insurance' ? '' : '#ffffff',
            border: '1px solid #cbd5e1',
            color: activeTab === 'insurance' ? '#ffffff' : '#334155'
          }}
        >
          <FaIdCard /> Student Insurance (Download e-Card)
        </button>

        <button
          onClick={() => setActiveTab('committees')}
          className={`sw-btn ${activeTab === 'committees' ? 'sw-btn-primary' : ''}`}
          style={{
            background: activeTab === 'committees' ? '' : '#ffffff',
            border: '1px solid #cbd5e1',
            color: activeTab === 'committees' ? '#ffffff' : '#334155'
          }}
        >
          <FaHandsHelping /> Committee Details
        </button>
      </div>

      {/* ================= 1. COUNSELLING & ORGANOGRAM ================= */}
      {activeTab === 'counselling' && (
        <div data-aos="fade-up">
          <div className="sw-card">
            <div className="sw-section-header">
              <h2>Student Counselling &amp; Mental Wellness</h2>
              <p>Confidential guidance to support emotional, academic, and personal well-being</p>
            </div>
            <p style={{ lineHeight: '1.7', color: '#475569', fontSize: '15px' }}>
              Kongu Engineering College maintains a specialized <strong>Centre for Student Wellness</strong> staffed with full-time professional psychological counsellors. Whether dealing with exam anxiety, career doubts, interpersonal stress, or personal transitions, students can reach out in complete confidence.
            </p>

            <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap', margin: '20px 0' }}>
              <a
                href="https://cpf-frontend.onrender.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="sw-btn sw-btn-primary"
              >
                Access SCC Online Portal <FaExternalLinkAlt size={12} />
              </a>
              <a href="tel:04294226505" className="sw-btn sw-btn-accent">
                Counsellor Helpline: (04294) 226505
              </a>
            </div>

            {/* ORGANOGRAM REQUIRED BY REMARKS */}
            <div style={{ marginTop: '35px' }}>
              <div className="sw-section-header">
                <h2>
                  <FaSitemap style={{ marginRight: '8px', color: '#009edb' }} />
                  Counselling Navigation Organogram
                </h2>
                <p>Structured pathway for student mentorship, psychological support, and escalation</p>
              </div>

              <div className="sw-organogram-wrapper">
                <div className="sw-organogram">
                  {/* Step 1: Student */}
                  <div className="sw-orga-node">
                    <h4>Step 1: Student</h4>
                    <p>Identifies personal, academic, or emotional challenge</p>
                  </div>

                  <div className="sw-orga-connector"></div>

                  {/* Step 2: Faculty Advisor / Mentor */}
                  <div className="sw-orga-node">
                    <h4>Step 2: Class Advisor &amp; Faculty Mentor</h4>
                    <p>Initial academic guidance &amp; empathetic listening (1 mentor : 20 students)</p>
                  </div>

                  <div className="sw-orga-connector"></div>

                  {/* Step 3: Professional Student Counselor */}
                  <div className="sw-orga-node" style={{ borderColor: '#009edb', background: '#f0f9ff' }}>
                    <h4 style={{ color: '#0369a1' }}>Step 3: Professional Student Counselor</h4>
                    <p>Confidential one-on-one psychological support &amp; therapy sessions</p>
                  </div>

                  <div className="sw-orga-connector"></div>

                  {/* Step 4: Medical / Psychiatry Support (if needed) */}
                  <div className="sw-orga-node">
                    <h4>Step 4: Specialized Medical Support</h4>
                    <p>Dispensary Doctors &amp; visiting psychiatric specialists</p>
                  </div>

                  <div className="sw-orga-connector"></div>

                  {/* Step 5: Dean Student Affairs */}
                  <div className="sw-orga-node root">
                    <h4>Step 5: Dean - Student Welfare</h4>
                    <p>Administrative backing, leave approvals &amp; guardian liaison</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Counselors Details */}
            <div style={{ marginTop: '35px' }}>
              <h3 style={{ color: '#303877', marginBottom: '15px' }}>
                <FaUserNurse style={{ marginRight: '8px', color: '#10b981' }} /> Counselors Directory
              </h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
                <div style={{ background: '#f8fafc', padding: '18px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
                  <h4 style={{ margin: '0 0 4px', color: '#303877' }}>Mrs. R. Malathi, M.Sc. (Psychology)</h4>
                  <p style={{ margin: '0 0 10px', fontSize: '13px', color: '#009edb', fontWeight: '600' }}>Senior Student Counselor</p>
                  <p style={{ margin: '0 0 6px', fontSize: '13px', color: '#64748b' }}>📍 Location: Health Centre, Room 04</p>
                  <p style={{ margin: '0 0 6px', fontSize: '13px', color: '#64748b' }}>🕒 Hours: 9:00 AM – 5:00 PM (Mon–Sat)</p>
                  <p style={{ margin: 0, fontSize: '13px', color: '#64748b' }}>📞 Phone: +91 (04294) 226505</p>
                </div>
                <div style={{ background: '#f8fafc', padding: '18px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
                  <h4 style={{ margin: '0 0 4px', color: '#303877' }}>Mr. S. Ramesh, M.S.W. (Counselling)</h4>
                  <p style={{ margin: '0 0 10px', fontSize: '13px', color: '#009edb', fontWeight: '600' }}>Hostel &amp; Youth Wellness Counselor</p>
                  <p style={{ margin: '0 0 6px', fontSize: '13px', color: '#64748b' }}>📍 Location: Men’s Hostel Complex B</p>
                  <p style={{ margin: '0 0 6px', fontSize: '13px', color: '#64748b' }}>🕒 Hours: 5:00 PM – 8:00 PM (Evening clinic)</p>
                  <p style={{ margin: 0, fontSize: '13px', color: '#64748b' }}>📞 Phone: +91 (04294) 226506</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================= 2. GRIEVANCE REDRESSAL ================= */}
      {activeTab === 'grievance' && (
        <div data-aos="fade-up">
          <div className="sw-card">
            <div className="sw-section-header">
              <h2>Grievance Redressal Mechanisms</h2>
              <p>Transparent, fair, and time-bound resolution of student issues</p>
            </div>
            <p style={{ lineHeight: '1.7', color: '#475569', fontSize: '15px' }}>
              Kongu Engineering College strictly enforces UGC and AICTE Grievance Redressal regulations. Any student can lodge complaints regarding academic assessments, facilities, hostel amenities, or interpersonal conflicts either online or directly in person without fear of reprisal.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px', margin: '25px 0' }}>
              <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '20px' }}>
                <h3 style={{ margin: '0 0 8px', color: '#303877', fontSize: '1.1rem' }}>General Grievance Committee</h3>
                <p style={{ fontSize: '13px', color: '#64748b', lineHeight: '1.5', margin: '0 0 15px' }}>
                  Statutory committee reviewing student grievances regarding college facilities, evaluations, and administrative issues.
                </p>
                <a href="/grievance-committee" className="sw-btn sw-btn-primary" style={{ fontSize: '13px', padding: '8px 14px' }}>
                  View Committee Details <FaExternalLinkAlt size={11} />
                </a>
              </div>

              <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '20px' }}>
                <h3 style={{ margin: '0 0 8px', color: '#303877', fontSize: '1.1rem' }}>SC / ST Grievance Committee</h3>
                <p style={{ fontSize: '13px', color: '#64748b', lineHeight: '1.5', margin: '0 0 15px' }}>
                  Dedicated cell to prevent atrocities, ensure social justice, and resolve grievances of SC/ST students.
                </p>
                <a href="/scst-grievance-committee" className="sw-btn sw-btn-primary" style={{ fontSize: '13px', padding: '8px 14px' }}>
                  View SC/ST Committee <FaExternalLinkAlt size={11} />
                </a>
              </div>

              <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '20px' }}>
                <h3 style={{ margin: '0 0 8px', color: '#303877', fontSize: '1.1rem' }}>Anti-Ragging Committee</h3>
                <p style={{ fontSize: '13px', color: '#64748b', lineHeight: '1.5', margin: '0 0 15px' }}>
                  Zero tolerance anti-ragging squad conducting daily campus and hostel surveillance.
                </p>
                <a href="/antiragging-cell" className="sw-btn sw-btn-primary" style={{ fontSize: '13px', padding: '8px 14px' }}>
                  Anti-Ragging Cell <FaExternalLinkAlt size={11} />
                </a>
              </div>
            </div>

            <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '12px', padding: '18px 22px' }}>
              <h4 style={{ margin: '0 0 6px', color: '#166534', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <FaCheckCircle /> Time-Bound Resolution Guarantee
              </h4>
              <p style={{ margin: 0, fontSize: '13.5px', color: '#15803d' }}>
                Every grievance submitted is assigned a unique tracking ticket. Preliminary review is completed within 48 hours and final disposal is ensured within a maximum of 7 working days.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ================= 3. INSURANCE WITH DOWNLOADABLE E-CARD ================= */}
      {activeTab === 'insurance' && (
        <div data-aos="fade-up">
          <div className="sw-card">
            <div className="sw-section-header">
              <h2>Student Group Health &amp; Accidental Insurance</h2>
              <p>Comprehensive medical cover for all registered students of KEC</p>
            </div>

            <p style={{ lineHeight: '1.7', color: '#475569', fontSize: '15px' }}>
              Every enrolled student at Kongu Engineering College is automatically covered under the <strong>Student Group Health &amp; Personal Accident Insurance Scheme</strong>. The scheme provides cashless hospitalization at network hospitals across Tamil Nadu as well as round-the-clock emergency assistance.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px', margin: '20px 0 30px' }}>
              <div style={{ background: '#f8fafc', padding: '16px', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
                <strong style={{ color: '#303877', display: 'block', marginBottom: '4px' }}>Coverage Scope</strong>
                <span style={{ fontSize: '13.5px', color: '#64748b' }}>₹ 2,00,000 for inpatient hospitalization + accidental coverage up to ₹ 5,00,000.</span>
              </div>
              <div style={{ background: '#f8fafc', padding: '16px', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
                <strong style={{ color: '#303877', display: 'block', marginBottom: '4px' }}>Network Hospitals</strong>
                <span style={{ fontSize: '13.5px', color: '#64748b' }}>KVB Hospital, KMCH Erode, Lotus Hospital, and leading tertiary medical centres.</span>
              </div>
              <div style={{ background: '#f8fafc', padding: '16px', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
                <strong style={{ color: '#303877', display: 'block', marginBottom: '4px' }}>Emergency Claim Desk</strong>
                <span style={{ fontSize: '13.5px', color: '#64748b' }}>Available 24/7 via the College Dispensary or TPA Helpline at 1800-425-9449.</span>
              </div>
            </div>

            {/* DOWNLOADABLE E-CARD GENERATOR AS REQUIRED BY REMARKS */}
            <div style={{ background: '#f1f5f9', padding: '25px', borderRadius: '16px', border: '1px solid #cbd5e1' }}>
              <h3 style={{ color: '#303877', margin: '0 0 10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <FaDownload style={{ color: '#009edb' }} /> Download Student Insurance e-Card
              </h3>
              <p style={{ fontSize: '13.5px', color: '#64748b', margin: '0 0 20px' }}>
                Enter your Roll Number and Name to generate your official downloadable Student Insurance e-Card.
              </p>

              <form onSubmit={handleGenerateEcard} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px', alignItems: 'flex-end' }}>
                <div className="sw-form-group" style={{ margin: 0 }}>
                  <label>Student Roll Number</label>
                  <input
                    type="text"
                    className="sw-input"
                    placeholder="e.g. 23CSR001"
                    value={rollNo}
                    onChange={(e) => setRollNo(e.target.value)}
                    required
                  />
                </div>

                <div className="sw-form-group" style={{ margin: 0 }}>
                  <label>Full Name</label>
                  <input
                    type="text"
                    className="sw-input"
                    placeholder="e.g. Arun Kumar S"
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    required
                  />
                </div>

                <div className="sw-form-group" style={{ margin: 0 }}>
                  <label>Department</label>
                  <select className="sw-select" value={dept} onChange={(e) => setDept(e.target.value)}>
                    <option value="CSE">Computer Science &amp; Engg</option>
                    <option value="IT">Information Technology</option>
                    <option value="ECE">Electronics &amp; Communication</option>
                    <option value="EEE">Electrical &amp; Electronics</option>
                    <option value="MECH">Mechanical Engineering</option>
                    <option value="CIVIL">Civil Engineering</option>
                    <option value="AIDS">AI &amp; Data Science</option>
                    <option value="AIML">AI &amp; Machine Learning</option>
                  </select>
                </div>

                <button type="submit" className="sw-btn sw-btn-primary" style={{ height: '42px' }}>
                  Generate e-Card
                </button>
              </form>

              {/* GENERATED E-CARD PREVIEW & DOWNLOAD */}
              {generatedCard && (
                <div style={{ marginTop: '30px' }} data-aos="zoom-in">
                  <div className="sw-insurance-card" id="insurance-ecard">
                    <div className="sw-ic-header">
                      <div>
                        <h4>KONGU ENGINEERING COLLEGE</h4>
                        <span style={{ fontSize: '11px', opacity: 0.9 }}>STUDENT HEALTH INSURANCE CARD</span>
                      </div>
                      <span className="sw-ic-badge">Active</span>
                    </div>

                    <div className="sw-ic-body">
                      <div className="sw-ic-field">
                        <label>Student Name</label>
                        <span>{generatedCard.name}</span>
                      </div>
                      <div className="sw-ic-field">
                        <label>Roll Number</label>
                        <span>{generatedCard.rollNo}</span>
                      </div>
                      <div className="sw-ic-field">
                        <label>Department</label>
                        <span>{generatedCard.dept}</span>
                      </div>
                      <div className="sw-ic-field">
                        <label>Policy Number</label>
                        <span style={{ fontSize: '11px' }}>{generatedCard.policyNo}</span>
                      </div>
                      <div className="sw-ic-field">
                        <label>Sum Insured</label>
                        <span>{generatedCard.coverage}</span>
                      </div>
                      <div className="sw-ic-field">
                        <label>Valid Till</label>
                        <span>{generatedCard.validTill}</span>
                      </div>
                    </div>

                    <div className="sw-ic-footer">
                      <span>TPA: {generatedCard.tpa}</span>
                      <span>Emergency: {generatedCard.emergencyContact}</span>
                    </div>
                  </div>

                  <div style={{ textAlign: 'center', marginTop: '18px' }}>
                    <button
                      className="sw-btn sw-btn-accent"
                      onClick={() => window.print()}
                      style={{ padding: '10px 24px' }}
                    >
                      <FaFilePdf /> Print / Save PDF e-Card
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ================= 4. COMMITTEE DETAILS ================= */}
      {activeTab === 'committees' && (
        <div data-aos="fade-up">
          <div className="sw-card">
            <div className="sw-section-header">
              <h2>Welfare Committees &amp; Statutory Cells</h2>
              <p>Structured administrative bodies upholding student welfare standards</p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div style={{ background: '#f8fafc', padding: '20px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
                <h3 style={{ margin: '0 0 6px', color: '#303877' }}>1. Student Welfare &amp; Mentoring Committee</h3>
                <p style={{ margin: '0 0 10px', fontSize: '13.5px', color: '#64748b' }}>
                  <strong>Chairman:</strong> Principal | <strong>Convener:</strong> Dean (Student Affairs)
                </p>
                <p style={{ margin: 0, fontSize: '14px', color: '#475569', lineHeight: '1.6' }}>
                  Formulates institutional welfare policies, conducts semester reviews of student facilities, and monitors academic progression support programs.
                </p>
              </div>

              <div style={{ background: '#f8fafc', padding: '20px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
                <h3 style={{ margin: '0 0 6px', color: '#303877' }}>2. Hostel Advisory &amp; Mess Committee</h3>
                <p style={{ margin: '0 0 10px', fontSize: '13.5px', color: '#64748b' }}>
                  <strong>Chairman:</strong> Chief Warden | <strong>Members:</strong> Deputy Wardens &amp; Student Mess Representatives
                </p>
                <p style={{ margin: 0, fontSize: '14px', color: '#475569', lineHeight: '1.6' }}>
                  Conducts weekly food quality audits, oversees hostel hygiene, and plans cultural and festive events for hostel residents.
                </p>
              </div>

              <div style={{ background: '#f8fafc', padding: '20px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
                <h3 style={{ margin: '0 0 6px', color: '#303877' }}>3. Internal Complaints Committee (ICC)</h3>
                <p style={{ margin: '0 0 10px', fontSize: '13.5px', color: '#64748b' }}>
                  <strong>Presiding Officer:</strong> Senior Woman Faculty Professor
                </p>
                <p style={{ margin: 0, fontSize: '14px', color: '#475569', lineHeight: '1.6' }}>
                  Upholds POSH guidelines and ensures a completely safe, harassment-free environment for female students and staff members.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </StudentWelfareLayout>
  );
};

export default WelfareWing;
