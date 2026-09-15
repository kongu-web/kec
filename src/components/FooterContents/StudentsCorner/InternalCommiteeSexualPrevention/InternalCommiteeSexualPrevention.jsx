import React, { useState, useEffect } from "react";
import "./InternalCommiteeSexualPrevention.css";
import Navbar from "../../../HomePage/navbar/Navbar";
import Footer from "../../../HomePage/Footer/Footer";
import defaultPdf from "../../../../assets/docs/Footer/InternalCompliantandAntiSexual/act_InternalComplaintsCommittee.pdf";
import "../../../../App.css";

const API_URL = ((typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')) ? 'http://localhost:8000' : (process.env.REACT_APP_API_URL || 'https://api.kongu.edu'));

const InternalCommiteeSexualPrevention = () => {
  const [members, setMembers] = useState([]);
  const [pdfUrl, setPdfUrl] = useState(defaultPdf);
  const [pdfTitle, setPdfTitle] = useState("THE SEXUAL HARASSMENT OF WOMEN AT WORKPLACE (PREVENTION, PROHIBITION AND REDRESSAL) ACT, 2013");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_URL}/kec/internal-complaint`)
      .then(res => res.json())
      .then(data => {
        if (data) {
          if (data.members) setMembers(data.members.filter(m => m.is_active));
          if (data.pdf && data.pdf.pdf_url) {
            setPdfUrl(`${API_URL}${data.pdf.pdf_url}`);
            if (data.pdf.title) setPdfTitle(data.pdf.title);
          }
        }
      })
      .catch(err => console.error("Error fetching Internal Complaint data:", err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <Navbar />
      <div className="icc-container">
        <h1 className="page-title">
          Internal Complaint Committee / Anti Sexual Harassment Cell
        </h1>
        <p className="icc-desc">
          KONGU ENGINEERING COLLEGE is committed to provide safe academic and
          working environment to all girl students and its women employees. As
          per the guidelines of University Grants Commission and the Supreme
          Court, an Anti-Sexual Harassment cell / Internal Complaint Committee
          (ICC) has been established by the College. Its Internal Complaints
          Committee (ICC) members, who can be contacted by any aggrieved person,
          are as follows:
        </p>

        <div className="table-wrapper">
          {loading ? (
            <div style={{ textAlign: "center", padding: "2rem", color: "#64748b" }}>Loading...</div>
          ) : members.length === 0 ? (
            <div style={{ textAlign: "center", padding: "2rem", color: "#64748b" }}>No members available.</div>
          ) : (
            <div className="icc-table-wrapper">
              <table className="icc-table">
                <thead>
                  <tr>
                    <th>Name of the Committee Members</th>
                    <th>Category</th>
                    <th>Mobile No</th>
                    <th>Email ID</th>
                  </tr>
                </thead>
                <tbody>
                  {members.map((member, index) => (
                    <tr key={member.id || index}>
                      <td>{member.name}</td>
                      <td>{member.category}</td>
                      <td>{member.mobile || "—"}</td>
                      <td>{member.email || "—"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <h3>
          <a href={pdfUrl} target="_blank" rel="noopener noreferrer" className="icc-act">
            {pdfTitle}
          </a>
        </h3>
      </div>
      <Footer />
    </>
  );
};

export default InternalCommiteeSexualPrevention;
