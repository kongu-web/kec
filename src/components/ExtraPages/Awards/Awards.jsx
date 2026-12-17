import React, { useEffect, useState } from "react";
import "./Awards.css";
import Navbar from "../../HomePage/navbar/Navbar";
import Section from "../../HomePage/Section/Section";
import Footer from "../../HomePage/Footer/Footer";
import Spinner from "../../Spinner";
import { staticAwards } from "./staticAwards";
import { fetchJsonWithFallback, resolveBackendFileUrl } from "../../../config/api";

const Awards = () => {
  const [pdfs, setPdfs] = useState(staticAwards);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    // Fetch custom awards from DB
    fetchJsonWithFallback('/kec/awards')
      .then(({ data, baseUrl }) => {
        if (!mounted) return;
        if (Array.isArray(data) && data.length > 0) {
          const dbFormatted = data.map(item => ({
            name: item.description,
            url: resolveBackendFileUrl(item.file_path, baseUrl)
          }));
          // Combine DB custom awards first, followed by hardcoded static awards
          setPdfs([...dbFormatted, ...staticAwards]);
        } else {
          setPdfs(staticAwards);
        }
      })
      .catch(err => {
        console.log("Could not load awards from DB, displaying static only", err);
        if (mounted) setPdfs(staticAwards);
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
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
