import React, { useState, useEffect } from "react";
import "./GrievanceRedressalCommitteeSCST.css";
import Navbar from "../../../HomePage/navbar/Navbar";
import Footer from "../../../HomePage/Footer/Footer";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUserShield,
  faPhone,
  faExternalLinkAlt,
  faGraduationCap,
  faBriefcase,
} from "@fortawesome/free-solid-svg-icons";
import "../../../../App.css";

const API_URL = ((typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')) ? 'http://localhost:8000' : (process.env.REACT_APP_API_URL || 'https://api.kongu.edu'));

const DEFAULT_MEMBERS = [
  {
    name: "Dr.R.Viswanathan (Dean S&H)",
    role: "Chairman",
    mobile: "9715814284",
  },
  { name: "Dr.K.Prabu (Physics)", role: "Member", mobile: "9095171720" },
  { name: "Dr.R.Ramyasri (English)", role: "Member", mobile: "8012617387" },
  {
    name: "Mr.K.V.Satheesh Kumar (Mechanical)",
    role: "Member",
    mobile: "6383219802",
  },
  { name: "Mr.P.Karthikeyan (EEE)", role: "Member", mobile: "9976466438" },
  {
    name: "Ms.K.K.Sri Mohana Priya (FT)",
    role: "Member",
    mobile: "9524245729",
  },
  { name: "Ms.M.Kannukkiniyal (CSE)", role: "Member", mobile: "6374088547" },
];

const DEFAULT_OBJECTIVES = [
  "To enhance the employability of SC/ST students",
  "To redress the grievances / complaints of SC/ST students",
  "To provide counseling services to SC/ST students",
  "To redress the grievances / complaints of SC/ST employees",
];

const GrievanceRedressalCommitteeSCST = () => {
  const [members, setMembers] = useState([]);
  const [objectives, setObjectives] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(`${API_URL}/kec/scst-grievance-committee`);
        if (!res.ok) return;
        const data = await res.json();
        if (data) {
          if (data.members && data.members.length > 0) {
            setMembers(data.members.filter((m) => m.is_active));
          }
          if (data.objectives && data.objectives.length > 0) {
            setObjectives(data.objectives.filter((o) => o.is_active));
          }
        }
      } catch (err) {
        console.warn("Backend API not reachable, using default SC/ST committee data.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const displayMembers =
    members.length > 0
      ? members.map((m) => ({
          name: m.name,
          role: m.category || m.role || "Member",
          mobile: m.mobile || "—",
        }))
      : DEFAULT_MEMBERS;

  const displayObjectives =
    objectives.length > 0
      ? objectives.map((o) => o.objective_text)
      : DEFAULT_OBJECTIVES;

  return (
    <>
      <Navbar />
      <div className="scst-container">
        <h1 className="page-title">
          Grievance Redressal & Empowerment Committee for SC/ST
        </h1>

        {loading ? (
          <div
            style={{ textAlign: "center", padding: "2rem", color: "#64748b" }}
          >
            Loading...
          </div>
        ) : (
          <div className="cards">
            {displayMembers.map((member, index) => (
              <div className="card" key={index}>
                <FontAwesomeIcon
                  icon={faUserShield}
                  className="profile1-icon"
                />
                <h3 className="gre_name">{member.name}</h3>
                <p className="role1">{member.role}</p>
                <p className="mobile">
                  <FontAwesomeIcon icon={faPhone} /> {member.mobile}
                </p>
              </div>
            ))}
          </div>
        )}

        <div className="objectives">
          <h2>Objectives</h2>
          <ul>
            {displayObjectives.map((obj, index) => (
              <li key={index}>{obj}</li>
            ))}
          </ul>
        </div>

        <div className="scst-registration">
          <h2>SC/ST Student & Employee Registration Form</h2>
          <div className="registration-links">
            <a
              href="https://forms.gle/4f4bfmBXCwznmaXM6"
              target="_blank"
              rel="noopener noreferrer"
              className="registration-card"
            >
              <div className="reg-icon-wrapper">
                <FontAwesomeIcon icon={faBriefcase} />
              </div>
              <div className="reg-info">
                <h3>SC/ST Employee Registration Form</h3>
                <p>
                  Click here to fill out the online registration form for SC/ST
                  Employees
                </p>
              </div>
              <div className="reg-action">
                <span>Submit the Form</span>
                <FontAwesomeIcon icon={faExternalLinkAlt} />
              </div>
            </a>
            <a
              href="https://forms.gle/SwCTUt4uZfMbkEtCA"
              target="_blank"
              rel="noopener noreferrer"
              className="registration-card"
            >
              <div className="reg-icon-wrapper">
                <FontAwesomeIcon icon={faGraduationCap} />
              </div>
              <div className="reg-info">
                <h3>SC/ST Student Registration Form</h3>
                <p>
                  Click here to fill out the online registration form for SC/ST
                  Students
                </p>
              </div>
              <div className="reg-action">
                <span>Submit the Form</span>
                <FontAwesomeIcon icon={faExternalLinkAlt} />
              </div>
            </a>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default GrievanceRedressalCommitteeSCST;

