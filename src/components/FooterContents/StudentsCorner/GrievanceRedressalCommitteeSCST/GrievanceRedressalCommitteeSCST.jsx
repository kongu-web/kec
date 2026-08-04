import React, { useState, useEffect } from "react";
import "./GrievanceRedressalCommitteeSCST.css";
import Navbar from "../../../HomePage/navbar/Navbar";
import Footer from "../../../HomePage/Footer/Footer";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUserShield, faPhone } from "@fortawesome/free-solid-svg-icons";
import "../../../../App.css";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:8000";

const DEFAULT_OBJECTIVES = [
  "To enhance the employability of SC/ST students",
  "To redress the grievances / complaints of SC/ST students",
  "To provide counseling services to SC/ST students",
  "To redress the grievances / complaints of SC/ST employees"
];

const GrievanceRedressalCommitteeSCST = () => {
  const [members, setMembers] = useState([]);
  const [objectives, setObjectives] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_URL}/kec/scst-grievance-committee`)
      .then(res => res.json())
      .then(data => {
        if (data) {
          if (data.members) setMembers(data.members.filter(m => m.is_active));
          if (data.objectives) setObjectives(data.objectives.filter(o => o.is_active));
        }
      })
      .catch(err => console.error("Error fetching SC/ST Grievance Committee data:", err))
      .finally(() => setLoading(false));
  }, []);

  const displayObjectives = objectives.length > 0
    ? objectives.map(o => o.objective_text)
    : DEFAULT_OBJECTIVES;

  return (
    <>
      <Navbar />
      <div className="scst-container">
        <h1 className="page-title">
          Grievance Redressal & Empowerment Committee for SC/ST
        </h1>

        {loading ? (
          <div style={{ textAlign: "center", padding: "2rem", color: "#64748b" }}>Loading...</div>
        ) : members.length === 0 ? (
          <div style={{ textAlign: "center", padding: "2rem", color: "#64748b" }}>No members available.</div>
        ) : (
          <div className="cards">
            {members.map((member, index) => (
              <div className="card" key={member.id || index}>
                <FontAwesomeIcon icon={faUserShield} className="profile1-icon" />
                <h3 className="gre_name">{member.name}</h3>
                <p className="role1">{member.category}</p>
                <p className="mobile">
                  <FontAwesomeIcon icon={faPhone} /> {member.mobile || "—"}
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
      </div>
      <Footer />
    </>
  );
};

export default GrievanceRedressalCommitteeSCST;
