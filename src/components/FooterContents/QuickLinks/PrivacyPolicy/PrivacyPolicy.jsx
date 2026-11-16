import React, { useEffect } from "react";
import Navbar from "../../../HomePage/navbar/Navbar";
import Footer from "../../../HomePage/Footer/Footer";
import "./PrivacyPolicy.css";

const PrivacyPolicy = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="privacy-policy-wrapper">
      <Navbar />

      <div className="privacy-policy-header">
        <div className="privacy-policy-container">
          <h1>Privacy Policy</h1>
          <p>Kongu Engineering College (Autonomous), Perundurai, Erode</p>
        </div>
      </div>

      <div className="privacy-policy-container privacy-policy-content">
        <section className="privacy-section">
          <h2>1. Introduction</h2>
          <p>
            Kongu Engineering College (KEC) is committed to protecting the privacy
            of its students, faculty, staff, alumni, and visitors who access our
            official web portal. This Privacy Policy outlines our practices
            regarding the collection, use, and disclosure of personal information
            gathered through our website and digital services.
          </p>
        </section>

        <section className="privacy-section">
          <h2>2. Information We Collect</h2>
          <p>We may collect information in several ways, including:</p>
          <ul>
            <li>
              <strong>Personal Information:</strong> Name, email address, phone
              number, educational qualifications, admission enquiry details, and
              identification information provided voluntarily through online forms.
            </li>
            <li>
              <strong>Academic & Administrative Data:</strong> Information required
              for student admissions, examinations, ERP access, academic
              performance, and faculty portfolio records.
            </li>
            <li>
              <strong>Usage Data & Analytics:</strong> IP addresses, browser
              types, operating systems, referring URLs, and interaction data
              collected automatically to enhance website performance and security.
            </li>
          </ul>
        </section>

        <section className="privacy-section">
          <h2>3. How We Use Your Information</h2>
          <p>The information collected is used solely for institutional purposes:</p>
          <ul>
            <li>Processing admissions, academic registrations, and alumni relations.</li>
            <li>Providing portal access to students, faculty, and administrators.</li>
            <li>Communicating important institutional notices, circulars, and events.</li>
            <li>Enhancing website security, preventing unauthorized access, and improving user experience.</li>
          </ul>
        </section>

        <section className="privacy-section">
          <h2>4. Data Protection & Security</h2>
          <p>
            We implement industry-standard physical, electronic, and managerial
            safeguards to protect your personal information from unauthorized
            access, alteration, disclosure, or destruction. We do not sell, trade,
            or rent personal data to third parties.
          </p>
        </section>

        <section className="privacy-section">
          <h2>5. Cookies & Tracking Technologies</h2>
          <p>
            Our website may use cookies to improve user experience and ensure
            session security. Users can configure their browsers to refuse cookies,
            though certain portal features may not function optimally without them.
          </p>
        </section>

        <section className="privacy-section">
          <h2>6. Contact Us</h2>
          <p>
            If you have questions or concerns regarding this Privacy Policy, please
            contact us:
          </p>
          <div className="privacy-contact-card">
            <p><strong>Kongu Engineering College (Autonomous)</strong></p>
            <p>Perundurai, Erode - 638 060, Tamil Nadu, India</p>
            <p>Phone: +91 4294 226555, 226666</p>
            <p>Email: <a href="mailto:registrar@kongu.ac.in">registrar@kongu.ac.in</a></p>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
};

export default PrivacyPolicy;
