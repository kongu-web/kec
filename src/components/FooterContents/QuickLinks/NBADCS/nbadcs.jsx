import React, { useState, useEffect } from "react";
import "./nbadcs.css";
import Footer from "../../../HomePage/Footer/Footer";
import Section from "../../../HomePage/Section/Section";
import Navbar from "../../../HomePage/navbar/Navbar";
import "../../../../App.css";

const API_URL =
  typeof window !== "undefined" &&
  (window.location.hostname === "localhost" ||
    window.location.hostname === "127.0.0.1")
    ? "http://localhost:8000"
    : process.env.REACT_APP_API_URL || "https://api.kongu.edu";

// Dynamic NBA - DCS documents (managed via Admin Panel)
const Nbadcs = () => {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    fetch(`${API_URL}/kec/nba-dcs`)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        if (!isMounted) return;
        const rawItems = Array.isArray(data)
          ? data
          : Array.isArray(data?.items)
          ? data.items
          : [];
        const activeItems = rawItems.filter((d) => d.is_active !== false);
        setDocuments(
          activeItems.map((d) => {
            const rawPath = d.pdf_path || d.file_path || "";
            const url = rawPath.startsWith("http")
              ? rawPath
              : `${API_URL}${rawPath}`;
            return {
              id: d.id,
              name: d.title || d.pdf_filename || "NBA - DCS Document",
              file: url,
            };
          })
        );
      })
      .catch(() => {
        if (isMounted) setDocuments([]);
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <>
      {/* <Section /> */}
      <Navbar />

      <div className="ariia-container">
        <h1 className="page-title">NBA - DCS</h1>

        <div className="ariia-links">
          {loading ? (
            <p style={{ color: "#64748b", fontSize: "14px", textAlign: "center", width: "100%", marginTop: "20px" }}>
              Loading...
            </p>
          ) : documents.length > 0 ? (
            documents.map((pdf, index) => (
              <div key={pdf.id || index} className="ariia-link-item">
                <a
                  href={pdf.file}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {pdf.name}
                </a>
              </div>
            ))
          ) : (
            <p style={{ color: "#64748b", fontSize: "14px", textAlign: "center", width: "100%", marginTop: "20px" }}>
              No NBA - DCS documents available at this time.
            </p>
          )}
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Nbadcs;
