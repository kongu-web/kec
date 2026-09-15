import React, { useState, useEffect } from "react";
import "./ResearchIPRCommittee.css";
import Navbar from "../../../HomePage/navbar/Navbar";
import Footer from "../../../HomePage/Footer/Footer";
import "../../../../App.css";

const API_URL = ((typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')) ? 'http://localhost:8000' : (process.env.REACT_APP_API_URL || 'https://api.kongu.edu'));

const ResearchIPRCommittee = () => {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_URL}/kec/research-ipr`)
      .then(res => res.json())
      .then(data => {
        if (data && data.members) {
          setMembers(data.members.filter(m => m.is_active));
        }
      })
      .catch(err => console.error("Error fetching Research IPR members:", err))
      .finally(() => setLoading(false));
  }, []);

  const getRoleBadge = (role) => {
    const isChairman = role.toLowerCase().includes("chairman");
    return (
      <span className={`role-badge ${isChairman ? "role-chairman" : "role-member"}`}>
        {role.toUpperCase()}
      </span>
    );
  };

  return (
    <>
      <Navbar />
      <div className="research-container">
        <h2 className="page-title">Research & IPR Committee</h2>
        <p className="description">
          A Research and IPR Committee is formed to monitor and address the
          issues of Research. CCO R&D is the chairman and a faculty from each
          department as Research Coordinator / Members. The Research committee
          will facilitate the research activities and it will be reviewed
          fortnightly by the Head of the Institution.
        </p>

        <div className="table-wrapper">
          {loading ? (
            <div className="loading-state">Loading...</div>
          ) : members.length === 0 ? (
            <div className="empty-state">No members available.</div>
          ) : (
            <div className="styled-table-container">
              <table className="styled-table">
                <thead>
                  <tr>
                    <th>
                      <div className="th-content">
                        <div className="th-icon">
                          <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                            <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/>
                          </svg>
                        </div>
                        Name
                      </div>
                    </th>
                    <th>
                      <div className="th-content">
                        <div className="th-icon">
                          <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                            <path d="M20 6h-2.18c.07-.44.18-.88.18-1.33C18 2.99 16.54 1.5 14.83 1.5c-1.31 0-2.4.83-3.16 2.07L12 4.69l-.67-1.12C10.57 2.33 9.48 1.5 8.17 1.5 6.46 1.5 5 2.99 5 4.67c0 .45.11.89.18 1.33H3c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h18c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm-5.17-3c.98 0 1.67.67 1.67 1.67 0 1-.69 1.67-1.67 1.67h-2.28c.56-1.06 1.28-3.34 2.28-3.34zM7.5 4.67C7.5 3.67 8.19 3 9.17 3c1 0 1.72 2.28 2.28 3.34H9.17C8.19 6.34 7.5 5.67 7.5 4.67zM21 20H3V8h18v12z"/>
                          </svg>
                        </div>
                        Role
                      </div>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {members.map((member, index) => (
                    <tr key={member.id || index} className={index % 2 === 0 ? "row-even" : "row-odd"}>
                      <td>
                        <div className="name-cell">
                          <div className="avatar">
                            <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                              <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                            </svg>
                          </div>
                          <span className="member-name">{member.name}</span>
                        </div>
                      </td>
                      <td>{getRoleBadge(member.role)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default ResearchIPRCommittee;
