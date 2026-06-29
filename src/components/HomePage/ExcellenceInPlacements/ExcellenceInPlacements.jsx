import React, { useState, useEffect } from "react";
import "./ExcellenceInPlacements.css";
import { Link } from "react-router-dom";

const API_URL = process.env.REACT_APP_API_URL || '';

const StatCard = ({ value, label }) => (
  <div className="eip-stat-card">
    <h3>{value}</h3>
    <span>{label}</span>
  </div>
);

function ExcellenceInPlacements() {
  const [data, setData] = useState({
    year: "2024 - 2025",
    offers_received: "1693",
    average_salary: "5.5",
    above_8lpa: "143",
    highest_salary: "61.21",
    companies_visited: "371",
    placement_percentage: "94.3"
  });

  useEffect(() => {
    fetch(`${API_URL}/kec/placement-overall`)
      .then(res => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then(resultList => {
        if (Array.isArray(resultList) && resultList.length > 0) {
          // The API returns rows ordered by year DESC, so the first one is the latest year
          const latest = resultList[0];
          setData({
            year: latest.year.replace('-', ' - '),
            offers_received: String(latest.offers_received),
            average_salary: String(latest.average_salary),
            above_8lpa: String(latest.above_8lpa),
            highest_salary: String(latest.highest_salary),
            companies_visited: String(latest.companies_visited),
            placement_percentage: String(latest.placement_percentage)
          });
        }
      })
      .catch((err) => {
        console.error("Failed to load overall placement stats for homepage:", err);
      });
  }, []);

  return (
    <section className="eip-placement-section">
      <div className="placement-wrapper">
        <span className="placement-pill">Excellence In Placements @ KEC</span>
        <h2>Results That Resonate ({data.year})</h2>
        <p className="placement-subtitle">
          The leading companies across diverse industries recruit our students
        </p>

        <div className="eip-stats-grid">
          <StatCard value={data.offers_received} label="Offers received" />
          <StatCard value={`${data.average_salary} LPA`} label="Average Salary" />
          <StatCard value={data.above_8lpa} label="Above 8 LPA" />
          <StatCard value={`${data.highest_salary} LPA`} label="Highest salary" />
          <StatCard value={data.companies_visited} label="Companies Visited" />
          <StatCard value={`${data.placement_percentage}%`} label="Placement Status" />
        </div>

        <button className="eip-know-more-btn">
          <Link to="/placement" className="legacy-link">Know More</Link>
        </button>
      </div>
    </section>
  );
}

export default ExcellenceInPlacements;

