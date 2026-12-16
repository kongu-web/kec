import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import "./CustomFooterPage.css";
import Footer from "../../../HomePage/Footer/Footer";
import Navbar from "../../../HomePage/navbar/Navbar";
import "../../../../App.css";

const IS_LOCAL = typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');
const API_URL = IS_LOCAL ? 'http://localhost:8000' : (process.env.REACT_APP_API_URL || 'https://kongu.ac.in');
const PROD_API_URL = IS_LOCAL ? 'https://api.kongu.edu' : (process.env.REACT_APP_API_URL || 'https://kongu.ac.in');

const CustomFooterPage = () => {
  const { slug } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeBaseUrl, setActiveBaseUrl] = useState(API_URL);

  useEffect(() => {
    let isMounted = true;
    setLoading(true);

    const loadPage = async () => {
      try {
        const res = await fetch(`${API_URL}/kec/custom-footer/public/${slug}`);
        if (res.ok) {
          const json = await res.json();
          if (isMounted) {
            setData(json);
            setError(null);
            setActiveBaseUrl(API_URL);
          }
          return;
        }
      } catch (err) {
        if (API_URL !== PROD_API_URL) {
          try {
            const resProd = await fetch(`${PROD_API_URL}/kec/custom-footer/public/${slug}`);
            if (resProd.ok) {
              const json = await resProd.json();
              if (isMounted) {
                setData(json);
                setError(null);
                setActiveBaseUrl(PROD_API_URL);
              }
              return;
            }
          } catch (e) {
            // will handle below
          }
        }
      }

      if (isMounted) {
        setError("Page not found");
      }
    };

    loadPage().finally(() => {
      if (isMounted) setLoading(false);
    });

    return () => {
      isMounted = false;
    };
  }, [slug]);

  return (
    <>
      <Navbar />
      <div className="custom-page-container">
        {loading ? (
          <div className="custom-empty-state">Loading content...</div>
        ) : error || !data ? (
          <div className="custom-empty-state">
            <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#003d5b', marginBottom: '0.5rem' }}>Page Not Found</h2>
            <p>The requested page could not be located.</p>
          </div>
        ) : (
          <>
            <h1 className="custom-page-title">{data.title}</h1>

            {/* Template 1: PDF Documents */}
            {data.template_type === "pdf" ? (
              <div className="custom-pdf-links">
                {data.documents && data.documents.length > 0 ? (
                  data.documents.map((pdf) => (
                    <div key={pdf.id} className="custom-pdf-item">
                      <a
                        href={pdf.pdf_path?.startsWith("http") ? pdf.pdf_path : `${activeBaseUrl}${pdf.pdf_path}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                          <polyline points="14 2 14 8 20 8"></polyline>
                          <line x1="16" y1="13" x2="8" y2="13"></line>
                          <line x1="16" y1="17" x2="8" y2="17"></line>
                          <polyline points="10 9 9 9 8 9"></polyline>
                        </svg>
                        <span>{pdf.title || pdf.pdf_filename}</span>
                      </a>
                    </div>
                  ))
                ) : (
                  <div className="custom-empty-state">No documents available at this time.</div>
                )}
              </div>
            ) : (
              /* Template 2: Dynamic Table */
              <div className="custom-table-wrapper">
                <table className="custom-dynamic-table">
                  <thead>
                    <tr>
                      <th style={{ width: '60px', textAlign: 'center' }}>S.No</th>
                      {(data.columns || []).map((colName, idx) => (
                        <th key={idx}>{colName}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {data.rows && data.rows.length > 0 ? (
                      data.rows.map((row, rIdx) => (
                        <tr key={row.id || rIdx}>
                          <td style={{ textAlign: 'center', fontWeight: 'bold', color: '#64748b' }}>{rIdx + 1}</td>
                          {(data.columns || []).map((colName, cIdx) => (
                            <td key={cIdx}>{row.row_data?.[colName] || row.row_data?.[`col_${cIdx}`] || "-"}</td>
                          ))}
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={(data.columns?.length || 0) + 1} className="custom-empty-state">
                          No records available.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}
      </div>
      <Footer />
    </>
  );
};

export default CustomFooterPage;
