import React, { useState, useEffect } from "react";
import "./FinanceCommittee.css";
import Navbar from "../../../HomePage/navbar/Navbar";
import Footer from "../../../HomePage/Footer/Footer";
import "../../../../App.css";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMoneyBillWave } from "@fortawesome/free-solid-svg-icons";

const API_URL = ((typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')) ? 'http://localhost:8000' : (process.env.REACT_APP_API_URL || 'https://api.kongu.edu'));

const FinanceCommittee = () => {
  const [committeeMembers, setCommitteeMembers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_URL}/kec/finance-committee`)
      .then(res => res.json())
      .then(data => {
        if (data && data.members) {
          setCommitteeMembers(data.members.filter(m => m.is_active));
        }
      })
      .catch(err => console.error("Error fetching Finance Committee members:", err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <Navbar />
      <div className="financecommittee-container">
        <h1 className="page-title">Finance Committee</h1>
        <p className="financecommittee-desc">
          The Finance Committee is reconstituted with the following members.
        </p>

        {loading ? (
          <div style={{ textAlign: "center", padding: "2rem", color: "#64748b" }}>Loading...</div>
        ) : committeeMembers.length === 0 ? (
          <div style={{ textAlign: "center", padding: "2rem", color: "#64748b" }}>No members available.</div>
        ) : (
          <div className="profile-cards">
            {committeeMembers.map((member, index) => (
              <div className="profile-card" key={member.id || index}>
                <div className="profile-image-placeholder">
                  <FontAwesomeIcon icon={faMoneyBillWave} size="2x" />
                </div>
                <div className="profile-name">{member.name}</div>
                <div className="profile-role">{member.role}</div>
              </div>
            ))}
          </div>
        )}
      </div>
      <Footer />
    </>
  );
};

export default FinanceCommittee;
