import React from 'react';
import StudentWelfareLayout from './StudentWelfareLayout';
import { Link } from 'react-router-dom';
import {
  FaUserTie,
  FaUsers,
  FaHandsHelping,
  FaHeartbeat,
  FaBuilding,
  FaArrowRight,
  FaCheck
} from 'react-icons/fa';

const hubModules = [
  {
    title: '1. Dean Office',
    path: '/student-welfare/dean-office',
    icon: <FaUserTie />,
    color: '#1e3a8a',
    desc: 'Introduction, official message from the Dean, leadership vision, office hours, and direct contact details.',
    highlights: ['Message from the Dean', 'Student walk-in hours (3:30 - 5 PM)', 'Admin Block Room 108']
  },
  {
    title: '2. Our Team',
    path: '/student-welfare/our-team',
    icon: <FaUsers />,
    color: '#0284c7',
    desc: 'Directory of Associate Deans, Student Welfare Officers, faculty coordinators, roles & responsibilities.',
    highlights: ['Key roles & responsibilities', 'Direct email & extension contacts', 'Student leadership council']
  },
  {
    title: '3. Clubs, Cells & Societies',
    path: '/student-centric-activities',
    icon: <FaHandsHelping />,
    color: '#8b5cf6',
    desc: 'Vibrant ecosystem of 27+ student clubs, technical chapters, cultural arts, NSS, NCC, events, and reports.',
    highlights: ['27+ dynamic clubs & cells', 'Coordinators & Office Bearers', 'Live gallery & reports']
  },
  {
    title: '4. Welfare Wing',
    path: '/student-welfare/welfare-wing',
    icon: <FaHeartbeat />,
    color: '#ec4899',
    desc: 'Counselling centre with Navigation Organogram, statutory grievance committees, and downloadable Insurance e-card.',
    highlights: ['Counselling Navigation Organogram', 'Downloadable Insurance e-Card', 'Grievance ticket resolution']
  },
  {
    title: '5. Facilities & Amenities',
    path: '/campus-life/our-facilities',
    icon: <FaBuilding />,
    color: '#10b981',
    desc: 'Campus life amenities including modern food court, grocery kiosk, xerox centre, 24/7 dispensary, ambulance, and ATM.',
    highlights: ['Multi-cuisine foodcourt', '24/7 Dispensary & Ambulance', 'On-campus Bank, ATM & Post Office']
  }
];

const StudentWelfareHub = () => {
  return (
    <StudentWelfareLayout
      title="Student Welfare and Development Activities"
      subtitle="The centralized student portal for Dean's office, welfare mechanisms, 27+ clubs, campus amenities, and health services."
    >
      <div className="sw-section-header" data-aos="fade-up">
        <h2>Student Welfare &amp; Development Modules</h2>
        <p>Explore the five essential pillars supporting your life and growth at KEC</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '25px', marginBottom: '40px' }}>
        {hubModules.map((item, index) => (
          <div
            key={item.path}
            className="sw-card"
            style={{ margin: 0, display: 'flex', flexDirection: 'column' }}
            data-aos="fade-up"
            data-aos-delay={(index % 3) * 100}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '14px' }}>
              <div
                style={{
                  background: item.color,
                  color: '#ffffff',
                  width: '50px',
                  height: '50px',
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '22px',
                  boxShadow: `0 6px 14px ${item.color}40`
                }}
              >
                {item.icon}
              </div>
              <h3 style={{ margin: 0, color: '#303877', fontSize: '1.25rem' }}>{item.title}</h3>
            </div>

            <p style={{ color: '#64748b', fontSize: '14px', lineHeight: '1.55', flex: 1, margin: '0 0 16px' }}>
              {item.desc}
            </p>

            <div style={{ background: '#f8fafc', padding: '12px 14px', borderRadius: '10px', marginBottom: '18px', border: '1px solid #e2e8f0' }}>
              {item.highlights.map((hl, hIdx) => (
                <div key={hIdx} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12.5px', color: '#475569', marginBottom: hIdx === 2 ? 0 : '4px' }}>
                  <FaCheck style={{ color: '#10b981', fontSize: '11px' }} />
                  <span>{hl}</span>
                </div>
              ))}
            </div>

            <Link
              to={item.path}
              className="sw-btn sw-btn-primary"
              style={{ width: '100%', boxSizing: 'border-box' }}
            >
              Open Module <FaArrowRight size={12} />
            </Link>
          </div>
        ))}
      </div>
    </StudentWelfareLayout>
  );
};

export default StudentWelfareHub;
