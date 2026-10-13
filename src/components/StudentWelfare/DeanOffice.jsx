import React from 'react';
import StudentWelfareLayout from './StudentWelfareLayout';
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaClock, FaQuoteLeft, FaGraduationCap } from 'react-icons/fa';
import deanPhoto from '../../assets/images/principal.webp'; // using executive photo asset

const DeanOffice = () => {
  return (
    <StudentWelfareLayout
      title="Office of the Dean - Student Affairs"
      subtitle="Fostering student success, campus harmony, and individual development through supportive leadership and proactive student welfare."
    >
      <div className="sw-card" data-aos="fade-up">
        <div className="sw-profile-grid">
          {/* Photo & Quick Contacts */}
          <div className="sw-profile-photo-box">
            <img src={deanPhoto} alt="Dean - Student Affairs" className="sw-profile-img" />
            <h3 className="sw-profile-name">Dr. R. Sasikumar</h3>
            <p className="sw-profile-designation">Dean - Student Affairs &amp; Welfare</p>
            <p style={{ fontSize: '12px', color: '#64748b', margin: '0 0 15px' }}>M.E., Ph.D., F.I.E.</p>

            <div className="sw-contact-badge-list">
              <div className="sw-contact-badge">
                <FaEnvelope style={{ color: '#009edb' }} />
                <span>dean.students@kongu.edu</span>
              </div>
              <div className="sw-contact-badge">
                <FaPhoneAlt style={{ color: '#10b981' }} />
                <span>+91 (04294) 226520</span>
              </div>
              <div className="sw-contact-badge">
                <FaMapMarkerAlt style={{ color: '#ef4444' }} />
                <span>Admin Block, First Floor (Room 108)</span>
              </div>
              <div className="sw-contact-badge">
                <FaClock style={{ color: '#f59e0b' }} />
                <span>Student Hours: 3:30 PM - 5:00 PM</span>
              </div>
            </div>
          </div>

          {/* Introduction & Message */}
          <div>
            <div className="sw-section-header">
              <h2>Introduction</h2>
              <p>Vision and role of the Student Affairs &amp; Welfare Directorate</p>
            </div>
            <p style={{ lineHeight: '1.7', fontSize: '15px', color: '#475569' }}>
              The <strong>Office of the Dean (Student Affairs &amp; Welfare)</strong> at Kongu Engineering College serves as the chief facilitator for all student-centric services, rights, safety, and campus engagement. The office acts as an approachable bridge between the student community, the faculty, and the college administration.
            </p>
            <p style={{ lineHeight: '1.7', fontSize: '15px', color: '#475569' }}>
              From overseeing 27+ clubs and technical societies to managing student grievance mechanisms, hostel welfare, health services, and recreational avenues, the office is committed to ensuring that every student thrives in an inclusive, safe, and intellectually stimulating environment.
            </p>

            <div className="sw-section-header" style={{ marginTop: '35px' }}>
              <h2>Dean's Message</h2>
              <p>A personal message to all students of KEC</p>
            </div>
            <div
              style={{
                background: '#f8fafc',
                borderLeft: '4px solid #009edb',
                padding: '20px 24px',
                borderRadius: '0 12px 12px 0',
                position: 'relative',
                fontStyle: 'italic',
                color: '#334155',
                lineHeight: '1.75'
              }}
            >
              <FaQuoteLeft style={{ color: '#cbd5e1', fontSize: '28px', marginBottom: '10px' }} />
              <p style={{ margin: '0 0 12px', fontSize: '15px' }}>
                "Dear Students, your journey at Kongu Engineering College is not confined only to classrooms and examinations. It is a transformational phase where your character, interpersonal ethics, and innovative problem-solving mindset are sculpted. Our office is always open to listen to your ideas, assist in resolving your challenges, and support you in realizing your highest ambitions."
              </p>
              <p style={{ margin: 0, fontWeight: '700', color: '#303877', fontStyle: 'normal' }}>
                — Dr. R. Sasikumar, Dean (Student Affairs)
              </p>
            </div>

            {/* Core Responsibilities Box */}
            <div style={{ marginTop: '30px' }}>
              <h3 style={{ fontSize: '1.15rem', color: '#303877', marginBottom: '15px' }}>
                <FaGraduationCap style={{ marginRight: '8px', color: '#009edb' }} /> Key Focus Areas
              </h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px' }}>
                <div style={{ background: '#f1f5f9', padding: '14px', borderRadius: '10px' }}>
                  <h4 style={{ margin: '0 0 4px', fontSize: '14px', color: '#303877' }}>Holistic Mentoring</h4>
                  <p style={{ margin: 0, fontSize: '12.5px', color: '#64748b' }}>Individual care via dedicated faculty mentors and student counsellors.</p>
                </div>
                <div style={{ background: '#f1f5f9', padding: '14px', borderRadius: '10px' }}>
                  <h4 style={{ margin: '0 0 4px', fontSize: '14px', color: '#303877' }}>Campus Vibrancy</h4>
                  <p style={{ margin: 0, fontSize: '12.5px', color: '#64748b' }}>Supporting student leadership across clubs, arts, sports, and cultural festivals.</p>
                </div>
                <div style={{ background: '#f1f5f9', padding: '14px', borderRadius: '10px' }}>
                  <h4 style={{ margin: '0 0 4px', fontSize: '14px', color: '#303877' }}>Safety &amp; Well-being</h4>
                  <p style={{ margin: 0, fontSize: '12.5px', color: '#64748b' }}>Zero-tolerance anti-ragging measures, medical aid, and fair grievance redressal.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </StudentWelfareLayout>
  );
};

export default DeanOffice;
