import React, { useState, useEffect } from "react";
import "./GrievanceRedressalCommittee.css";
import Navbar from "../../../HomePage/navbar/Navbar";
import Footer from "../../../HomePage/Footer/Footer";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUserTie,
  faUserGraduate,
  faPhone,
} from "@fortawesome/free-solid-svg-icons";
import "../../../../App.css";

const API_URL = ((typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')) ? 'http://localhost:8000' : (process.env.REACT_APP_API_URL || 'https://api.kongu.edu'));

const GrievanceRedressalCommittee = () => {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_URL}/kec/grievance-committee`)
      .then(res => res.json())
      .then(data => {
        if (data && data.members) {
          setMembers(data.members.filter(m => m.is_active));
        }
      })
      .catch(err => console.error("Error fetching Grievance Redressal Committee members:", err))
      .finally(() => setLoading(false));
  }, []);

  const getMemberIcon = (roleStr) => {
    if (!roleStr) return faUserTie;
    return roleStr.toLowerCase().includes("student") ? faUserGraduate : faUserTie;
  };

  return (
    <>
      <Navbar />
      <div className="grievance-container">
        <h1 className="page-title">Grievance Redressal Committee</h1>

        {loading ? (
          <div style={{ textAlign: "center", padding: "2rem", color: "#64748b" }}>Loading...</div>
        ) : members.length === 0 ? (
          <div style={{ textAlign: "center", padding: "2rem", color: "#64748b" }}>No members available.</div>
        ) : (
          <div className="cards">
            {members.map((member, index) => (
              <div className="card" key={member.id || index}>
                <FontAwesomeIcon icon={getMemberIcon(member.category)} className="profile1-icon" />
                <h3 className="grc_name">{member.name}</h3>
                <p className="role1">{member.category}</p>
                <p className="mobile">
                  <FontAwesomeIcon icon={faPhone} /> {member.mobile || "—"}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
      <Footer />
    </>
  );
};

export default GrievanceRedressalCommittee;
