import React, { useState, useEffect } from "react";
import "./ExcellenceInPlacements.css";
import { Link } from "react-router-dom";
import API_URL from "../../../config/api";

const StatCard = ({ value, label }) => (
  <div className="eip-stat-card">
    <h3>{value}</h3>
    <span>{label}</span>
  </div>
);

function ExcellenceInPlacements() {
  const [data, setData] = useState({
    year: "2026 - 2027",
    offers_received: "123",
    average_salary: "13.00",
    above_8lpa: "23",
    highest_salary: "344.00",
    companies_visited: "56",
    placement_percentage: "45.00"
  });

  useEffect(() => {
    fetch(`${API_URL}/kec/placement-overall`)
      .then(res => {
        if (!res.ok) throw new Error("API error");
        return res.json();
      })
      .then(resultList => {
        if (Array.isArray(resultList) && resultList.length > 0) {
          // Sort rows strictly by starting year descending so the latest uploaded year is always displayed
          const sorted = [...resultList].sort((a, b) => {
            const aYear = parseInt(String(a.year).split('-')[0]) || 0;
            const bYear = parseInt(String(b.year).split('-')[0]) || 0;
            return bYear - aYear;
          });
          const latest = sorted[0];
          setData({
            year: (latest.year || "").replace('-', ' - '),
            offers_received: String(latest.offers_received ?? 0),
            average_salary: Number(latest.average_salary ?? 0).toFixed(2),
            above_8lpa: String(latest.above_8lpa ?? 0),
            highest_salary: Number(latest.highest_salary ?? 0).toFixed(2),
            companies_visited: String(latest.companies_visited ?? 0),
            placement_percentage: Number(latest.placement_percentage ?? 0).toFixed(2)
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
