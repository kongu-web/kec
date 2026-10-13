import React from 'react';
import StudentWelfareLayout from './StudentWelfareLayout';
import { FaEnvelope, FaPhoneAlt, FaUserCheck, FaAward, FaUserTie } from 'react-icons/fa';

const teamMembers = [
  {
    name: 'Dr. R. Sasikumar',
    designation: 'Dean - Student Affairs & Welfare',
    department: 'Directorate of Student Welfare',
    roles: [
      'Strategic leadership of student welfare initiatives and policy enforcement',
      'Overseeing campus disciplinary standards and ombudsman representations',
      'Coordination with management for student facility enhancements'
    ],
    email: 'dean.students@kongu.edu',
    phone: '+91 (04294) 226520'
  },
  {
    name: 'Dr. S. Karthikeyan',
    designation: 'Associate Dean - Student Activities',
    department: 'Department of Mechanical Engineering',
    roles: [
      'Nodal coordinator for all 27+ student clubs, cells, and professional societies',
      'Budget approvals and calendar scheduling for cultural & flagship fests',
      'Student chapter liaison with IEEE, ACM, CSI, and ISTE'
    ],
    email: 'assocdean.activities@kongu.edu',
    phone: '+91 (04294) 226522'
  },
  {
    name: 'Dr. P. Sharmila',
    designation: 'Associate Dean - Student Welfare & Mentorship',
    department: 'Department of Computer Science & Engineering',
    roles: [
      'Heading the mentor-mentee allocation framework across all academic years',
      'Supervision of student counselling sessions and mental wellness workshops',
      'Management of student group insurance and emergency medical care aid'
    ],
    email: 'assocdean.welfare@kongu.edu',
    phone: '+91 (04294) 226523'
  },
  {
    name: 'Dr. M. Sangeetha',
    designation: 'Student Welfare Officer (Hostels & Dining)',
    department: 'Department of Electronics & Communication',
    roles: [
      'Hostel welfare monitoring and student grievance resolution for campus residents',
      'Quality audits of dining halls, food courts, and clean drinking water facilities',
      'Coordination of hostel recreational, gym, and sports evenings'
    ],
    email: 'welfare.hostels@kongu.edu',
    phone: '+91 (04294) 226525'
  },
  {
    name: 'Mr. K. Vigneswaran',
    designation: 'Faculty Coordinator - Grievance & Anti-Ragging',
    department: 'Department of Civil Engineering',
    roles: [
      'Online grievance ticket processing and confidential preliminary inquiries',
      'Vigilance squad surveillance during first-year induction periods',
      'Liaison with National Anti-Ragging monitoring cells'
    ],
    email: 'grievance.coord@kongu.edu',
    phone: '+91 (04294) 226528'
  },
  {
    name: 'Mrs. R. Malathi',
    designation: 'Chief Student Counselor',
    department: 'Centre for Student Wellness & Counselling',
    roles: [
      'One-on-one confidential psychological counselling and emotional support',
      'Conducting stress management, mindfulness, and exam preparation clinics',
      'Guiding students with transitional adjustment challenges'
    ],
    email: 'counsellor@kongu.edu',
    phone: '+91 (04294) 226505'
  }
];

const OurTeam = () => {
  return (
    <StudentWelfareLayout
      title="Our Team - Student Welfare & Development"
      subtitle="Dedicated faculty administrators and welfare professionals working round the clock to enrich your campus experience."
    >
      <div className="sw-section-header" data-aos="fade-up">
        <h2>Leadership &amp; Welfare Committee</h2>
        <p>Faculty members, coordinators, and their designated spheres of student support</p>
      </div>

      <div className="sw-team-grid">
        {teamMembers.map((member, index) => (
          <div className="sw-team-card" key={index} data-aos="fade-up" data-aos-delay={(index % 3) * 100}>
            <div className="sw-team-header">
              {member.photo ? (
                <img src={member.photo} alt={member.name} className="sw-team-avatar" />
              ) : (
                <div className="sw-team-avatar-card">
                  <FaUserTie className="sw-avatar-icon" />
                </div>
              )}
              <div className="sw-team-info">
                <h3>{member.name}</h3>
                <span>{member.designation}</span>
                <small style={{ color: '#64748b', fontSize: '11.5px' }}>{member.department}</small>
              </div>
            </div>

            <div className="sw-team-role">
              <div className="sw-team-role-header">
                <FaUserCheck className="sw-role-icon" />
                <span>Key Responsibilities:</span>
              </div>
              <ul style={{ margin: 0, paddingLeft: '18px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                {member.roles.map((role, rIdx) => (
                  <li key={rIdx}>{role}</li>
                ))}
              </ul>
            </div>

            <div className="sw-team-contacts">
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <FaEnvelope style={{ color: '#009edb' }} />
                <a href={`mailto:${member.email}`} style={{ color: '#334155', textDecoration: 'none' }}>
                  {member.email}
                </a>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <FaPhoneAlt style={{ color: '#10b981' }} />
                <span>{member.phone}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Student Representation Box */}
      <div className="sw-card" style={{ marginTop: '35px' }} data-aos="fade-up">
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '15px' }}>
          <div style={{ background: '#e0f2fe', color: '#0284c7', padding: '12px', borderRadius: '12px', fontSize: '24px' }}>
            <FaAward />
          </div>
          <div>
            <h3 style={{ margin: 0, color: '#303877', fontSize: '1.3rem' }}>Student Leadership Council &amp; Class Representatives</h3>
            <p style={{ margin: 0, color: '#64748b', fontSize: '14px' }}>Democratic student representation across all 18 academic departments</p>
          </div>
        </div>
        <p style={{ lineHeight: '1.65', color: '#475569', fontSize: '14.5px' }}>
          Each academic class elects one male and one female representative who participate in monthly Student Welfare Advisory meetings. If you wish to escalate an idea, facility enhancement request, or class-level suggestion, you can connect directly with your Department Student Representative or visit the Dean’s Office during open student hours.
        </p>
      </div>
    </StudentWelfareLayout>
  );
};

export default OurTeam;
