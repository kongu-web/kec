import React, { useState, useEffect } from "react";
import "./HelpDeskCommittee.css";
import Navbar from "../../../HomePage/navbar/Navbar";
import Footer from "../../../HomePage/Footer/Footer";
import "../../../../App.css";

const API_URL = ((typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')) ? 'http://localhost:8000' : (process.env.REACT_APP_API_URL || 'https://api.kongu.edu'));

const HelpDeskCommittee = () => {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_URL}/kec/helpdesk`)
      .then(res => res.json())
      .then(data => {
        if (data && data.members) {
          setMembers(data.members.filter(m => m.is_active));
        }
      })
      .catch(err => console.error("Error fetching Help Desk members:", err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <Navbar />
      <div className="helpdesk-container">
        <h2 className="page-title">Help Desk Committee</h2>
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
                            <path d="M20 6h-2.18c.07-.44.18-.88.18-1.33C18 2.99 16.54 1.5 14.83 1.5c-1.31 0-2.4.83-3.16 2.07L12 4.69l-.67-1.12C10.57 2.33 9.48 1.5 8.17 1.5 6.46 1.5 5 2.99 5 4.67c0 .45.11.89.18 1.33H3c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h18c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2z"/>
                          </svg>
                        </div>
                        Category
                      </div>
                    </th>
                    <th>
                      <div className="th-content">
                        <div className="th-icon">
                          <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                            <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
                          </svg>
                        </div>
                        Mobile
                      </div>
                    </th>
                    <th>
                      <div className="th-content">
                        <div className="th-icon">
                          <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                            <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                          </svg>
                        </div>
                        Email
                      </div>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {members.map((m, index) => (
                    <tr key={m.id || index}>
                      <td>
                        <div className="name-cell">
                          <div className="avatar">
                            <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                              <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                            </svg>
                          </div>
                          <span className="member-name">{m.name}</span>
                        </div>
                      </td>
                      <td>
                        <span className="role-badge role-member">{m.category}</span>
                      </td>
                      <td className="contact-cell">{m.mobile || "—"}</td>
                      <td className="contact-cell">{m.email || "—"}</td>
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

export default HelpDeskCommittee;
