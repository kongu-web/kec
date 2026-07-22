import React, { useEffect, useState } from "react";
import "./Awards.css";
import Navbar from "../../HomePage/navbar/Navbar";
import Section from "../../HomePage/Section/Section";
import Footer from "../../HomePage/Footer/Footer";
import Spinner from "../../Spinner";
import { staticAwards } from "./staticAwards";

const API_URL = process.env.REACT_APP_API_URL || (typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') ? 'http://localhost:8000' : 'https://admin-backend-5wj7.onrender.com');

const Awards = () => {
  const [pdfs, setPdfs] = useState(staticAwards);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const api_url = process.env.REACT_APP_API_URL || '';

    // Fetch custom awards from DB
    fetch(`${api_url}/kec/awards`)
      .then(res => {
        if (!res.ok) throw new Error("Failed to fetch custom awards");
        return res.json();
      })
      .then(data => {
        if (Array.isArray(data) && data.length > 0) {
          const dbFormatted = data.map(item => ({
            name: item.description,
            url: item.file_path.startsWith('http') ? item.file_path : `${api_url}${item.file_path}`
          }));
          // Combine DB custom awards first, followed by hardcoded static awards
          setPdfs([...dbFormatted, ...staticAwards]);
        } else {
          setPdfs(staticAwards);
        }
      })
      .catch(err => {
        console.log("Could not load awards from DB, displaying static only", err);
        setPdfs(staticAwards);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <>
      {/* <Section/> */}
      <Navbar />
      <div className="awards-container">
        <h2 className="awards-heading">Awards & Recognitions</h2>
        {loading ? (
          <Spinner />
        ) : (
          <div className="awards-list">
            {pdfs.map((pdf, index) => (
              <a
                key={index}
                href={pdf.url}
                target="_blank"
                className="award-card"
              >
                {pdf.name}
              </a>
            ))}
          </div>
        )}
      </div>
      <Footer />
    </>
  );
};

export default Awards;
