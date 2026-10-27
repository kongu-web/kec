import React from 'react';
import StudentWelfareLayout from './StudentWelfareLayout';
import { FaEnvelope } from 'react-icons/fa';

import kannanPhoto from '../../assets/images/faculty_images/chemical/kannan.webp';
import baluprithvirajPhoto from '../../assets/images/faculty_images/eie/baluprithiviraj.webp';
import karthikeyanPhoto from '../../assets/images/faculty_images/civil/karthikeyan.webp';
import thirumalaiPhoto from '../../assets/images/faculty_images/english/thirumalairajan.webp';
import aarthiPhoto from '../../assets/images/faculty_images/it/aarthi.webp';
import pavithraPhoto from '../../assets/images/faculty_images/ece/pavithra.webp';

const coordinators = [
  {
    role: 'Coordinator - Professional Societies',
    name: 'Dr. K.N. Baluprithviraj',
    designation: 'Associate Professor',
    department: 'Department of Electronics and Instrumentation Engineering',
    email: 'prithviraj@kongu.ac.in',
    photo: baluprithvirajPhoto
  },
  {
    role: 'Coordinator - Associations',
    name: 'Dr. S. Karthikeyan',
    designation: 'Associate Professor',
    department: 'Department of Civil Engineering',
    email: 'karthikeyan.civil@kongu.ac.in',
    photo: karthikeyanPhoto
  },
  {
    role: 'Coordinator - 1st Year STUDENTS',
    name: 'Mr. R. Thirumalai Rajan',
    designation: 'Assistant Professor',
    department: 'Department of English',
    email: 'thirumalai.eng@kongu.ac.in',
    photo: thirumalaiPhoto
  },
  {
    role: 'Coordinator - Clubs and Cells',
    name: 'Ms. R. Aarthi',
    designation: 'Assistant Professor (SRG)',
    department: 'Department of Information Technology',
    email: 'aarthi.it@kongu.ac.in',
    photo: aarthiPhoto
  },
  {
    role: 'Coordinator - Counselling, Anti-ragging and Grievances',
    name: 'Dr. M. Pavithra',
    designation: 'Assistant Professor (SLG)',
    department: 'Department of Electronics and Communication Engineering',
    email: 'mpavithra.ece@kongu.ac.in',
    photo: pavithraPhoto
  }
];

const OurTeam = () => {
  return (
    <StudentWelfareLayout
      title="Our Team - Student Welfare & Development"
      subtitle="Dedicated faculty administrators and coordinators working to enrich student life, development, and extracurricular excellence."
    >
      <div className="sw-team-section">
        {/* Dean Section */}
        <h2 className="sw-team-title-red" data-aos="fade-up">
          Dean – Student Affairs
        </h2>

        <div className="sw-team-profile-card" data-aos="fade-up">
          <div className="sw-team-profile-row">
            <div className="sw-team-img-col">
              <img
                src={kannanPhoto}
                alt="Dr. K. Kannan"
                className="sw-team-portrait"
              />
            </div>
            <div className="sw-team-details-col">
              <h3 className="sw-team-name">Dr. K. Kannan</h3>
              <p className="sw-team-designation">Senior Professor</p>
              <p className="sw-team-dept">Department of Chemical Engineering</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginTop: '6px' }}>
                <a href="mailto:kannank@kongu.ac.in" className="sw-team-email-link">
                  <FaEnvelope style={{ fontSize: '13px' }} /> kannank@kongu.ac.in
                </a>
                <a href="mailto:studentaffairs@kongu.ac.in" className="sw-team-email-link">
                  <FaEnvelope style={{ fontSize: '13px' }} /> studentaffairs@kongu.ac.in
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Coordinators Section */}
        <h2 className="sw-team-title-red" style={{ marginTop: '55px' }} data-aos="fade-up">
          Coordinators
        </h2>

        {coordinators.map((coord, idx) => {
          // Alternating zigzag: Dean is Image-Left, Coord 0 is Image-Right, Coord 1 is Image-Left, Coord 2 is Image-Right, etc.
          const isReverse = idx % 2 === 0;
          return (
            <div
              className="sw-team-profile-card"
              key={idx}
              data-aos="fade-up"
              data-aos-delay={idx * 80}
            >
              <div className="sw-team-coordinator-role">
                {coord.role}
              </div>
              <div className={`sw-team-profile-row ${isReverse ? 'reverse' : ''}`}>
                <div className="sw-team-img-col">
                  <img
                    src={coord.photo}
                    alt={coord.name}
                    className="sw-team-portrait"
                  />
                </div>
                <div className="sw-team-details-col">
                  <h3 className="sw-team-name">{coord.name}</h3>
                  <p className="sw-team-designation">{coord.designation}</p>
                  <p className="sw-team-dept">{coord.department}</p>
                  <div style={{ marginTop: '6px' }}>
                    <a href={`mailto:${coord.email}`} className="sw-team-email-link">
                      <FaEnvelope style={{ fontSize: '13px' }} /> {coord.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </StudentWelfareLayout>
  );
};

export default OurTeam;

