import React, { useState, useEffect } from "react";
import "./UniversityRanks.css";
import Section from "../../HomePage/Section/Section";
import Navbar from "../../HomePage/navbar/Navbar";
import Footer from "../../HomePage/Footer/Footer";
import Spinner from "../../Spinner";
import { fetchJsonWithFallback } from "../../../config/api";

const UniversityRanks = () => {
  const [ranks, setRanks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    fetchJsonWithFallback('/kec/university-ranks')
      .then(({ data }) => {
        if (!mounted) return;
        if (Array.isArray(data)) {
          setRanks(data);
        }
      })
      .catch(err => {
        console.error("Could not load ranks from DB:", err);
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  return loading ? (
    <Spinner />
  ) : (
    <>
      {/* <Section/> */}
      <Navbar />
      <div className="ranks-container">
        <h1 className="page-title">University Ranks</h1>
        <p className="ranks-subtitle">
          The rank holders have placed the college successfully at the top
          position in University Examinations in different disciplines as
          follows.
        </p>
        <div className="ranks-table-wrapper">
          <table className="ranks-table">
            <thead>
              <tr>
                <th>Year</th>
                <th>University</th>
                <th>Total Ranks (University)</th>
                <th>Ranks by KEC</th>
                <th>Gold Medals</th>
              </tr>
            </thead>
            <tbody>
              {ranks.map((row, index) => (
                <tr key={index}>
                  <td>{row.year}</td>
                  <td>{row.university}</td>
                  <td>{row.total}</td>
                  <td>{row.obtained}</td>
                  <td>{row.gold}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <h3> From 2010-2011 onwards Autonomous </h3>
      </div>
      <Footer />
    </>
  );
};

export default UniversityRanks;
