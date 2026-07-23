import React, { useState, useEffect } from "react";

const API_URL = process.env.REACT_APP_API_URL || (typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') ? 'http://localhost:8000' : 'https://admin-backend-5wj7.onrender.com');

const API_BASE = API_URL;

/**
 * DbFacultySection
 * Fetches faculty members added via the Admin Portal from the `departments_faculty`
 * table and renders them at the bottom of a department's faculty list.
 *
 * Props:
 *   deptName (string) – exact name stored in the DB (e.g. "Chemistry")
 */
const DbFacultySection = ({ deptName }) => {
  const [dbFaculty, setDbFaculty] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!deptName) return;
    const fetchDbFaculty = async () => {
      setLoading(true);
      try {
        const encoded = encodeURIComponent(deptName);
        const res = await fetch(`${API_BASE}/kec/departments/faculty/${encoded}`);
        if (res.ok) {
          const data = await res.json();
          setDbFaculty(data);
        }
      } catch (err) {
        console.error("Error fetching DB faculty:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchDbFaculty();
  }, [deptName]);

  if (loading || dbFaculty.length === 0) return null;

  return (
    <div className="auto-faculty-container" style={{ marginTop: "0" }}>
      {dbFaculty.map((fac) => {
        let imageUrl = null;
        if (fac.image_url) {
          if (fac.image_url.startsWith("http://localhost:8000") || fac.image_url.startsWith("http://127.0.0.1:8000")) {
            imageUrl = `${API_BASE}${fac.image_url.replace(/^http:\/\/(localhost|127\.0\.0\.1):8000/, "")}`;
          } else if (fac.image_url.startsWith("http")) {
            imageUrl = fac.image_url;
          } else if (fac.image_url.startsWith("/assets/")) {
            imageUrl = fac.image_url;
          } else {
            imageUrl = `${API_BASE}${fac.image_url.startsWith("/") ? "" : "/"}${fac.image_url}`;
          }
        }

        return (
          <div
            key={fac.id}
            className="civil-faculty-card"
            onClick={() => fac.profile_link && window.open(fac.profile_link, "_blank")}
            style={{ cursor: fac.profile_link ? "pointer" : "default" }}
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
