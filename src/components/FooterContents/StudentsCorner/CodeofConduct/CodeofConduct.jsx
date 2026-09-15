import React, { useState, useEffect } from "react";
import "./CodeofConduct.css";
import Navbar from "../../../HomePage/navbar/Navbar";
import Footer from "../../../HomePage/Footer/Footer";
import "../../../../App.css";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBalanceScale } from "@fortawesome/free-solid-svg-icons";

const API_URL = ((typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')) ? 'http://localhost:8000' : (process.env.REACT_APP_API_URL || 'https://api.kongu.edu'));

const CodeofConduct = () => {
  const [committeeMembers, setCommitteeMembers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_URL}/kec/ethics-committee`)
      .then(res => res.json())
      .then(data => {
        if (data && data.members) {
          setCommitteeMembers(data.members.filter(m => m.is_active));
        }
      })
      .catch(err => console.error("Error fetching Ethics Committee members:", err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <Navbar />
      <div className="codeconduct-container">
        <h1 className="page-title">Code of Conduct and Ethics Committee</h1>
        <p className="codeconduct-desc">
          Code of Conduct and Ethics Committee is reconstituted with the
          following members.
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
                  <FontAwesomeIcon
                    className="icon"
                    icon={faBalanceScale}
                    size="2x"
                  />
                </div>
                <div className="profile1-name">{member.name}</div>
                <div className="profile1-role">{member.role}</div>
              </div>
            ))}
          </div>
        )}
      </div>
      <Footer />
    </>
  );
};

export default CodeofConduct;
