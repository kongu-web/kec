import React, { useState, useEffect } from "react";
import { getFacultyByDepartment } from "../../utils/facultyHelper";

const API_URL = process.env.REACT_APP_API_URL || (typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') ? 'http://localhost:8000' : 'https://api.kongu.edu');

const API_BASE = API_URL;

/**
 * DbFacultySection
 * Renders static faculty members for a given department.
 *
 * Props:
 *   deptName (string) – department name (e.g. "Chemistry")
 */
const DbFacultySection = ({ deptName }) => {
  const [dbFaculty, setDbFaculty] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!deptName) return;
    const staticFac = getFacultyByDepartment(deptName);
    setDbFaculty(staticFac);
    setLoading(false);
  }, [deptName]);


  if (loading || dbFaculty.length === 0) return null;

  return (
    <div className="auto-faculty-container" style={{ marginTop: "0" }}>
      {dbFaculty.map((fac) => {
        let imageUrl = fac.image || fac.image_url || null;
        const link = fac.profileLink || fac.profile_link || "";

        return (
          <div
            key={fac.id}
            className="civil-faculty-card"
            onClick={() => link && window.open(link, "_blank")}
            style={{ cursor: link ? "pointer" : "default" }}
          >
            <div className="faculty-photo">
              {imageUrl ? (
                <img src={imageUrl} alt={fac.name} loading="lazy" />
              ) : (
                <div
                  style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: "#e0e7ff",
                    color: "#4f46e5",
                    fontSize: "2rem",
                    fontWeight: "bold",
                  }}
                >
                  {fac.name ? fac.name.charAt(0).toUpperCase() : "F"}
                </div>
              )}
            </div>
            <div className="faculty-info">
              <h4>{fac.name}</h4>
              <p>{fac.designation}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default DbFacultySection;
