import React, { useState, useEffect } from "react";
import "./WomenHelpLine.css";
import Navbar from "../../../HomePage/navbar/Navbar";
import Footer from "../../../HomePage/Footer/Footer";
import "../../../../App.css";

const API_URL = ((typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')) ? 'http://localhost:8000' : (process.env.REACT_APP_API_URL || 'https://api.kongu.edu'));

const WomenHelpLine = () => {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_URL}/kec/women-helpline`)
      .then(res => res.json())
      .then(data => {
        if (data && data.members) {
          setMembers(data.members.filter(m => m.is_active));
        }
      })
      .catch(err => console.error("Error fetching Women Help Line members:", err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <Navbar />
      <div className="womenhelp-container">
        <h2 className="page-title">24x7 Women Help Line</h2>
        <p className="description">
          24x7 Women Help Line is reconstituted with the following members:
        </p>

        <div className="table-wrapper">
          {loading ? (
            <div className="loading-state">Loading...</div>
          ) : members.length === 0 ? (
            <div className="empty-state">No contacts available.</div>
          ) : (
            <div className="styled-table-container">
              <table className="styled-table">
                <thead>
                  <tr>
                    <th>
                      <div className="th-content">
                        <div className="th-icon">
                          <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                            <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                          </svg>
                        </div>
                        Name
                      </div>
                    </th>
                    <th>
                      <div className="th-content">
                        <div className="th-icon">
                          <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                            <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
                          </svg>
                        </div>
                        Mobile Number
                      </div>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {members.map((member, index) => (
                    <tr key={member.id || index}>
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
                      <td>
                        <span className="role-badge role-chairman">{member.role}</span>
                      </td>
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

export default WomenHelpLine;
