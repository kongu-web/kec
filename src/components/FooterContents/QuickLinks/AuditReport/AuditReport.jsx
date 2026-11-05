import React, { useState, useEffect } from "react";
import "./AuditReport.css";
import Footer from "../../../HomePage/Footer/Footer";
import Navbar from "../../../HomePage/navbar/Navbar";
import "../../../../App.css";

const API_URL =
  typeof window !== "undefined" &&
  (window.location.hostname === "localhost" ||
    window.location.hostname === "127.0.0.1")
    ? "http://localhost:8000"
    : process.env.REACT_APP_API_URL || "https://api.kongu.edu";

// Import all Audit Report PDFs from assets folder
const auditContext = require.context(
  "../../../../assets/docs/Footer/AuditReport",
  false,
  /\.pdf$/
);

const parseAuditItem = (rawName, fileUrl) => {
  if (!rawName) return null;
  // Extract file basename without path
  const fileName = rawName.split("/").pop().split("\\").pop();

  // Match academic/financial year patterns like 2024-25, 2021_22, 2024-2025
  const matchRange = fileName.match(/(\d{4})[-_](\d{2,4})/);
  if (matchRange) {
    const startYear = parseInt(matchRange[1], 10);
    const endPart =
      matchRange[2].length === 4 ? matchRange[2].slice(-2) : matchRange[2];
    const displayYear = `${startYear}-${endPart}`;
    return {
      year: displayYear,
      startYear,
      file: fileUrl,
    };
  }

  // Match single 4-digit year like 2024
  const matchSingle = fileName.match(/(\d{4})/);
  if (matchSingle) {
    const startYear = parseInt(matchSingle[1], 10);
    return {
      year: `${startYear}`,
      startYear,
      file: fileUrl,
    };
  }

  // Fallback: strip .pdf and leading prefixes
  const fallbackYear = fileName
    .replace(/\.pdf$/i, "")
    .replace(/^[a-z]{1,3}[-_]/i, "");
  return {
    year: fallbackYear,
    startYear: 0,
    file: fileUrl,
  };
};

// Deduplicate by year and sort descending
const deduplicateAndSort = (items) => {
  const sorted = [...items].sort(
    (a, b) => b.startYear - a.startYear || b.year.localeCompare(a.year)
  );
  const seenYears = new Set();
  const unique = [];

  for (const item of sorted) {
    if (item && item.year && !seenYears.has(item.year)) {
      seenYears.add(item.year);
      unique.push(item);
    }
  }

  return unique;
};

// Pre-process static fallback files
const staticAuditFiles = deduplicateAndSort(
  auditContext.keys().map((key) => parseAuditItem(key, auditContext(key)))
);

const AuditReport = () => {
  const [documents, setDocuments] = useState(null);

  useEffect(() => {
    let isMounted = true;
    fetch(`${API_URL}/kec/audit-report`)
      .then((res) => {
        if (!res.ok) throw new Error("Dynamic audit reports not available");
        return res.json();
      })
      .then((data) => {
        if (isMounted) {
          const rawItems = Array.isArray(data)
            ? data
            : Array.isArray(data?.items)
            ? data.items
            : [];
          if (rawItems.length > 0) {
            const parsed = rawItems
              .map((d) => {
                const titleOrFile =
                  d.title || d.pdf_filename || d.file_path || "";
                const url = d.file_path?.startsWith("http")
                  ? d.file_path
                  : `${API_URL}${d.file_path}`;
                return parseAuditItem(titleOrFile, url);
              })
              .filter(Boolean);
            setDocuments(deduplicateAndSort(parsed));
          } else {
            setDocuments(null);
          }
        }
      })
      .catch(() => {
        if (isMounted) {
          setDocuments(null);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const displayList =
    documents !== null && documents.length > 0 ? documents : staticAuditFiles;

  return (
    <>
      <Navbar />
      <div className="ariia-container audit-report-container">
        <h1 className="page-title">Audit Report</h1>
        <div className="ariia-links audit-report-links">
          {displayList.map((pdf, index) => (
            <div key={index} className="ariia-link-item audit-report-item">
              <a href={pdf.file} target="_blank" rel="noopener noreferrer">
                {pdf.year}
              </a>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default AuditReport;
