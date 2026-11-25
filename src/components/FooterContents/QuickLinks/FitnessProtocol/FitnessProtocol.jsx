import React, { useState, useEffect } from "react";
import "./FitnessProtocol.css";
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

// Import all Fitness Protocol PDFs from folder as static fallback
const ariiacontext = require.context(
  "../../../../assets/docs/Footer/Fitness",
  false,
  /\.pdf$/
);
const staticFitnessFiles = ariiacontext
  .keys()
  .map((key) => ({
    name: key.replace("./", "").slice(3),
    file: ariiacontext(key),
  }))
  .sort((a, b) => b.name.localeCompare(a.name));

const FitnessProtocol = () => {
  const [documents, setDocuments] = useState(null);

  useEffect(() => {
    let isMounted = true;
    fetch(`${API_URL}/kec/fitness-protocol`)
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
        if (activeItems.length > 0) {
          setDocuments(
            activeItems.map((d) => {
              const rawPath = d.pdf_path || d.file_path || "";
              const url = rawPath.startsWith("http")
                ? rawPath
                : `${API_URL}${rawPath}`;
              return {
                name: d.title || d.pdf_filename || "Fitness Protocol Document",
                file: url,
              };
            })
          );
        } else {
          setDocuments(null);
        }
      })
      .catch(() => {
        if (isMounted) setDocuments(null);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const displayList =
    documents !== null && documents.length > 0 ? documents : staticFitnessFiles;

  return (
    <>
      {/* <Section/> */}
      <Navbar />
      <div className="ariia-container">
        <h1 className="page-title">Fitness Protocols and Guidelines</h1>
        <div className="ariia-links">
          {displayList.map((pdf, index) => (
            <div key={index} className="ariia-link-item">
              <a href={pdf.file} target="_blank" rel="noopener noreferrer">
                {pdf.name}
              </a>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default FitnessProtocol;
