import React, { useState, useEffect } from "react";
import "./AntiraggingCell.css";
import Navbar from "../../../HomePage/navbar/Navbar";
import Footer from "../../../HomePage/Footer/Footer";
import "../../../../App.css";

const API_URL = ((typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')) ? 'http://localhost:8000' : (process.env.REACT_APP_API_URL || 'https://api.kongu.edu'));

const AntiraggingCell = () => {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_URL}/kec/antiragging-cell`)
      .then(res => res.json())
      .then(data => {
        if (data && data.members) {
          setMembers(data.members.filter(m => m.is_active));
        }
      })
      .catch(err => console.error("Error fetching Anti-Ragging Cell members:", err))
      .finally(() => setLoading(false));
  }, []);

  const getRoleBadge = (category) => {
    const isSpecial = ["chairman", "principal", "police"].some(r =>
      category.toLowerCase().includes(r)
    );
    return (
      <span className={`role-badge ${isSpecial ? "role-chairman" : "role-member"}`}>
        {category}
      </span>
    );
  };

  return (
    <>
      <Navbar />
      <div className="antiragging-container">
        <h2 className="page-title">Anti-Ragging Cell</h2>
        <p className="description">
          Students may contact the following committee in case of any ragging activity:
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
                        Mobile Number
                      </div>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {members.map((person, index) => (
                    <tr key={person.id || index}>
                      <td>
                        <div className="name-cell">
                          <div className="avatar">
                            <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                              <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                            </svg>
                          </div>
                          <span className="member-name">{person.name}</span>
                        </div>
                      </td>
                      <td>{getRoleBadge(person.category)}</td>
                      <td className="contact-cell">{person.mobile || "—"}</td>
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

export default AntiraggingCell;
