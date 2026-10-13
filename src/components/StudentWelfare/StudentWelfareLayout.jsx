import React, { useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import Navbar from '../HomePage/navbar/Navbar';
import Footer from '../HomePage/Footer/Footer';
import './StudentWelfare.css';
import EmergencyCard from './EmergencyCard';
import {
  FaUserTie,
  FaUsers,
  FaHandsHelping,
  FaHeartbeat,
  FaBuilding
} from 'react-icons/fa';
import AOS from 'aos';
import 'aos/dist/aos.css';

const modules = [
  { name: 'Dean Office', path: '/student-welfare/dean-office', icon: <FaUserTie className="sw-tab-icon" /> },
  { name: 'Our Team', path: '/student-welfare/our-team', icon: <FaUsers className="sw-tab-icon" /> },
  { name: 'Clubs, Cells & Societies', path: '/student-welfare/clubs', icon: <FaHandsHelping className="sw-tab-icon" /> },
  { name: 'Welfare Wing', path: '/student-welfare/welfare-wing', icon: <FaHeartbeat className="sw-tab-icon" /> },
  { name: 'Facilities', path: '/campus-life/our-facilities', icon: <FaBuilding className="sw-tab-icon" /> },
];

const StudentWelfareLayout = ({ title, subtitle, children }) => {
  const location = useLocation();

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname]);

  return (
    <div className="sw-wrapper">
      <Navbar />

      {/* Hero Section */}
      <section className="sw-hero">
        <div className="sw-hero-container" data-aos="fade-up">
          <h1>{title || 'Student Welfare and Development Activities'}</h1>
          <p>
            {subtitle ||
              'Empowering students with holistic development, dedicated welfare support, modern amenities, and extracurricular vibrancy at Kongu Engineering College.'}
          </p>
        </div>
      </section>

      {/* Sleek Right-Side Floating Emergency Card */}
      <EmergencyCard />

      {/* Interlinked Sub-Navigation for All 6 Modules */}
      <nav className="sw-nav-tabs-wrapper" data-aos="fade-up">
        <div className="sw-nav-tabs">
          {modules.map((mod) => (
            <NavLink
              key={mod.path}
              to={mod.path}
              className={({ isActive }) =>
                `sw-tab-link ${isActive || (mod.path === '/campus-life/our-facilities' && location.pathname.includes('our-facilities')) || (mod.path === '/student-welfare/clubs' && location.pathname === '/student-centric-activities') ? 'active' : ''}`
              }
            >
              {mod.icon}
              <span>{mod.name}</span>
            </NavLink>
          ))}
        </div>
      </nav>

      {/* Page Body Content */}
      <main className="sw-container">
        {children}
      </main>

      <Footer />
    </div>
  );
};

export default StudentWelfareLayout;
