import React, { useState, useEffect } from "react";
import "./Ariia.css";
import Footer from "../../../HomePage/Footer/Footer";
import Section from "../../../HomePage/Section/Section";
import Navbar from "../../../HomePage/navbar/Navbar";
import "../../../../App.css";

const API_URL = ((typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')) ? 'http://localhost:8000' : (process.env.REACT_APP_API_URL || 'https://api.kongu.edu'));

// Static fallback files only if backend network error
const ariiacontext = require.context(
  "../../../../assets/docs/Footer/Ariia",
  false,
  /\.pdf$/
);
const ariiaFiles = ariiacontext
  .keys()
  .map((key) => ({
    name: key.replace("./", ""),
    file: ariiacontext(key),
  }))
  .sort((a, b) => b.name.localeCompare(a.name));

const Ariia = () => {
  const [documents, setDocuments] = useState(null);

  useEffect(() => {
    let isMounted = true;
    fetch(`${API_URL}/kec/ariia`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch ARIIA documents");
        return res.json();
      })
      .then((data) => {
        if (isMounted) {
          setDocuments(data.items || []);
        }
      })
      .catch((err) => {
        console.warn("Could not load dynamic ARIIA documents, using static fallback:", err);
        if (isMounted) {
          setDocuments(null);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <>
      {/* <Section/> */}
      <Navbar />
      <div className="ariia-container">
        <h1 className="page-title">
          ARIIA (Atal Ranking of Institutions on Innovation Achievements)
        </h1>
        <div className="ariia-links">
          {documents !== null ? (
            documents.length > 0 ? (
              documents.map((pdf) => (
                <div key={pdf.id} className="ariia-link-item">
                  <a
                    href={pdf.pdf_path?.startsWith("http") ? pdf.pdf_path : `${API_URL}${pdf.pdf_path}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {pdf.title || pdf.pdf_filename}
                  </a>
                </div>
              ))
            ) : (
              <p style={{ color: "#64748b", fontSize: "14px", textAlign: "center", width: "100%", marginTop: "20px" }}>
                No ARIIA reports available at this time.
              </p>
            )
          ) : (
            ariiaFiles.map((pdf, index) => (
              <div key={index} className="ariia-link-item">
                <a href={pdf.file} target="_blank" rel="noopener noreferrer">
                  {pdf.name.slice(6)}
                </a>
              </div>
            ))
          )}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Ariia;
