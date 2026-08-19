import React, { useState, useEffect } from "react";
import "./PlacementStatus.css";

const API_URL = process.env.REACT_APP_API_URL || '';

const PlacementStatus = () => {
  const [year, setYear] = useState("");
  const [availableYears, setAvailableYears] = useState([]);
  const [data, setData] = useState(null);
  const [dbSummaries, setDbSummaries] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadYears = async () => {
      setLoading(true);
      setError("");
      try {
        const res = await fetch(`${API_URL}/kec/placement-summary`);
        if (res.ok) {
          const fetchedSummaries = await res.json();
          setDbSummaries(fetchedSummaries);
          
          const dbYears = fetchedSummaries.map((s) => s.year).sort((a, b) => {
            const aStart = parseInt(a.split("-")[0]);
            const bStart = parseInt(b.split("-")[0]);
            return bStart - aStart; // latest year first
          });

          setAvailableYears(dbYears);
          if (dbYears.length > 0) {
            setYear(dbYears[0]);
          } else {
            setData(null);
          }
        } else {
          setError("Failed to fetch placement summaries.");
        }
      } catch (err) {
        console.error("Error fetching placement summaries from DB:", err);
        setError("Error connecting to server.");
      } finally {
        setLoading(false);
      }
    };

    loadYears();
  }, []);

  useEffect(() => {
    if (!year) {
      setData(null);
      return;
    }

    const fetchYearData = async () => {
      setLoading(true);
      setError("");
      const dbMatch = dbSummaries.find((s) => s.year === year);
      if (dbMatch) {
        try {
          const res = await fetch(`${API_URL}/kec/placement-summary/${dbMatch.id}`);
          if (res.ok) {
            const details = await res.json();
            setData(details);
          } else {
            setError("Failed to load details for " + year);
          }
        } catch (err) {
          console.error("Error fetching details for year from DB:", year, err);
          setError("Error loading details from server.");
        } finally {
          setLoading(false);
        }
      } else {
        setLoading(false);
      }
    };

    fetchYearData();
  }, [year, dbSummaries]);

  const renderSummary = () => {
    if (data?.summary) {
      const hasOffers = data.summary.offers !== null && data.summary.offers !== undefined && data.summary.offers !== "";
      const hasPlaced = data.summary.placed !== null && data.summary.placed !== undefined && data.summary.placed !== "";
      const hasCompanies = data.summary.companies !== null && data.summary.companies !== undefined && data.summary.companies !== "";

      if (!hasOffers && !hasPlaced && !hasCompanies) return null;

      return (
        <div className="status-summary">
          {hasOffers ? (
            <p><strong>Total Offers:</strong> {data.summary.offers}</p>
          ) : null}
          {hasPlaced ? (
            <p><strong>Students Placed:</strong> {data.summary.placed}</p>
          ) : null}
          {hasCompanies ? (
            <p><strong>Companies Visited:</strong> {data.summary.companies}</p>
          ) : null}
        </div>
      );
    }
    return null;
  };

  const renderCompaniesTable = () => {
    if (data?.companies && data.companies.length > 0) {
      return (
        <table className="status-table">
          <thead>
            <tr>
              <th>Company Name</th>
              <th>No. of Offers</th>
            </tr>
          </thead>
          <tbody>
            {data.companies.map((company, index) => (
              <tr key={index}>
                <td>{company.name}</td>
                <td>{company.offers}</td>
              </tr>
            ))}
          </tbody>
        </table>
      );
    }
    return null;
  };

  return (
    <div className="placement-status-wrapper">
      <div className="status-header">
        <div className="status-title-group">
          <h2 className="status-main-heading">
            <span className="heading-vertical-bar"></span>
            Placement Statistics {year ? year.replace('-', ' - ') : '2025 - 2026'}
          </h2>
          <p className="status-subtitle">
            A comprehensive overview of our placement performance
          </p>
        </div>

        {availableYears.length > 0 && (
          <select value={year} onChange={(e) => setYear(e.target.value)}>
            {availableYears.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
        )}
      </div>

      {loading ? (
        <div className="status-loading" style={{ textAlign: "center", padding: "40px 20px", color: "#666", fontSize: "16px" }}>
          Loading placement status...
        </div>
      ) : error ? (
        <div className="status-error" style={{ textAlign: "center", padding: "40px 20px", color: "red", fontSize: "16px" }}>
          {error}
        </div>
      ) : availableYears.length === 0 ? (
        <div className="status-empty" style={{ textAlign: "center", padding: "40px 20px", color: "#888", fontSize: "16px" }}>
          No placement records uploaded yet by admin.
        </div>
      ) : (
        <>
          {renderSummary()}
          {renderCompaniesTable()}
        </>
      )}
    </div>
  );
};

export default PlacementStatus;
