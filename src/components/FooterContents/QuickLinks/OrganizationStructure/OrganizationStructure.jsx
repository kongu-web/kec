import React, { useState, useEffect } from "react";
import "./OrganizationStructure.css";
import Footer from "../../../HomePage/Footer/Footer";
import Navbar from "../../../HomePage/navbar/Navbar";
import "../../../../App.css";

const IS_LOCAL = typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');
const API_URL = IS_LOCAL ? 'http://localhost:8000' : (process.env.REACT_APP_API_URL || 'https://kongu.ac.in');
const PROD_API_URL = IS_LOCAL ? 'https://api.kongu.edu' : (process.env.REACT_APP_API_URL || 'https://kongu.ac.in');

// Fallback static files
const staticContext = require.context(
  "../../../../assets/docs/Footer/OrganizationStructure",
  false,
  /\.pdf$/
);
const fallbackFiles = staticContext
  .keys()
  .map((key) => ({
    name: key.replace("./", ""),
    file: staticContext(key),
  }))
  .sort((a, b) => b.name.localeCompare(a.name));

const OrganizationStructure = () => {
  const [documents, setDocuments] = useState(null);
  const [activeBaseUrl, setActiveBaseUrl] = useState(API_URL);

  useEffect(() => {
    let isMounted = true;

    const loadData = async () => {
      try {
        const res = await fetch(`${API_URL}/kec/organization-structure`);
        if (res.ok) {
          const data = await res.json();
          if (isMounted) {
            setDocuments(data.items || (data.pdf ? [data.pdf] : []));
            setActiveBaseUrl(API_URL);
          }
          return;
        }
      } catch (err) {
        if (API_URL !== PROD_API_URL) {
          try {
            const resProd = await fetch(`${PROD_API_URL}/kec/organization-structure`);
            if (resProd.ok) {
              const data = await resProd.json();
              if (isMounted) {
                setDocuments(data.items || (data.pdf ? [data.pdf] : []));
                setActiveBaseUrl(PROD_API_URL);
              }
              return;
            }
          } catch (e) {
            // fallback below
          }
        }
      }
      if (isMounted) {
        setDocuments(null);
      }
    };

    loadData();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <>
      <Navbar />
      <div className="ariia-container">
        <h1 className="page-title">Organization Structure</h1>
        <div className="ariia-links">
          {documents !== null ? (
            documents.length > 0 ? (
              documents.map((pdf) => (
                <div key={pdf.id} className="ariia-link-item">
                  <a
                    href={pdf.pdf_path?.startsWith("http") ? pdf.pdf_path : `${activeBaseUrl}${pdf.pdf_path}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {pdf.title || pdf.pdf_filename}
                  </a>
                </div>
              ))
            ) : (
              <p style={{ color: "#64748b", fontSize: "14px", textAlign: "center", width: "100%", marginTop: "20px" }}>
                No documents available at this time.
              </p>
            )
          ) : (
            fallbackFiles.map((pdf, index) => (
              <div key={index} className="ariia-link-item">
                <a href={pdf.file} target="_blank" rel="noopener noreferrer">
                  {pdf.name.replace(".pdf", "").replace(/_/g, " ")}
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

export default OrganizationStructure;
