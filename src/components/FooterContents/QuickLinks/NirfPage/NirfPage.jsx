import React, { useState } from "react";
import "./NirfPage.css";
import Footer from "../../../HomePage/Footer/Footer";
import Section from "../../../HomePage/Section/Section";
import Navbar from "../../../HomePage/navbar/Navbar";
import "../../../../App.css";

// Dynamically import all PDF files in the folder
const nirfContext = require.context(
  "../../../../assets/docs/Footer/Nirf",
  false,
  /\.pdf$/
);
const nirfFiles = nirfContext
  .keys()
  .map((key) => ({
    name: key.replace("./", ""),
    file: nirfContext(key),
  }))
  .sort((a, b) => b.name.localeCompare(a.name)); // Sort descending

// Dynamically import all images from nirf facilities folder
const imageContext = require.context(
  "../../../../assets/images/Footer/NirfPage",
  false,
  /\.(png|jpe?g|webp)$/
);
const nirfImages = imageContext.keys().map((key) => imageContext(key));

const API_URL = ((typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')) ? 'http://localhost:8000' : (process.env.REACT_APP_API_URL || 'https://api.kongu.edu'));

const DEFAULT_FACILITIES_DESC = "Kongu Engineering College provides various facilities to ensure accessibility and convenience for physically challenged students including:";
const DEFAULT_FACILITIES_POINTS = [
  "Wheelchair accessible buildings and pathways",
  "Elevators and ramps in academic and hostel blocks",
  "Special seating arrangements in classrooms and labs",
  "Accessible restrooms in every department",
  "Dedicated assistance and support staff"
];

const NirfPage = () => {
  const [activeTab, setActiveTab] = useState("mhrd");
  const [dbData, setDbData] = useState([]);
  const [dbLoaded, setDbLoaded] = useState(false);
  const [facilitiesData, setFacilitiesData] = useState({
    description: DEFAULT_FACILITIES_DESC,
    points: DEFAULT_FACILITIES_POINTS,
    photos: []
  });

  // Fetch MHRD NIRF Documents
  React.useEffect(() => {
    fetch(`${API_URL}/kec/nirf`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch NIRF documents");
        return res.json();
      })
      .then((data) => {
        if (Array.isArray(data)) {
          setDbData(data);
        }
      })
      .catch((err) => {
        console.error("Error fetching NIRF documents:", err);
      })
      .finally(() => {
        setDbLoaded(true);
      });
  }, []);

  // Fetch Facilities for Physically Challenged Students
  React.useEffect(() => {
    fetch(`${API_URL}/kec/nirf/facilities`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch facilities");
        return res.json();
      })
      .then((data) => {
        if (data) {
          setFacilitiesData((prev) => ({
            description: data.description || prev.description,
            points: Array.isArray(data.points) && data.points.length > 0 ? data.points : prev.points,
            photos: Array.isArray(data.photos) ? data.photos : []
          }));
        }
      })
      .catch((err) => {
        console.error("Error fetching NIRF facilities:", err);
      });
  }, []);

  const displayFiles = React.useMemo(() => {
    if (!dbLoaded) return [];
    return dbData
      .filter((doc) => doc.category === 'mhrd' || doc.category === 'reports' || doc.category === 'certificates' || !doc.category)
      .map((doc) => ({
        name: doc.title,
        file: doc.file_path.startsWith('/uploads/')
          ? `${API_URL}${doc.file_path}`
          : doc.file_path,
      }))
      .sort((a, b) => b.name.localeCompare(a.name));
  }, [dbData, dbLoaded]);

  return (
    <>
      {/* <Section/> */}
      <Navbar />
      <div className="nirf-container">
        <h1 className="page-title">NIRF Reports</h1>

        <div className="nirf-tabs">
          <button
            className={activeTab === "mhrd" ? "active" : ""}
            onClick={() => setActiveTab("mhrd")}
          >
            MHRD - NIRF RANKING
          </button>
          <button
            className={activeTab === "facilities" ? "active" : ""}
            onClick={() => setActiveTab("facilities")}
          >
            Facilities for Physically Challenged Students
          </button>
        </div>

        <div className="nirf-content">
          {activeTab === "mhrd" ? (
            <div className="nirf-links">
              {displayFiles.length > 0 ? (
                displayFiles.map((pdf, index) => (
                  <div key={index} className="nirf-link-item">
                    <a
                      href={pdf.file}
                      target="_blank"
                      rel="noopener noreferrer"
                      download
                    >
                      {pdf.name}
                    </a>
                  </div>
                ))
              ) : dbLoaded ? (
                <p style={{ color: "#64748b", fontSize: "14px", textAlign: "center", width: "100%", padding: "40px 0" }}>
                  No NIRF documents available at this time.
                </p>
              ) : null}
            </div>
          ) : (
            <div className="nirf-facilities">
              {facilitiesData.description && <p>{facilitiesData.description}</p>}
              {facilitiesData.points && facilitiesData.points.length > 0 && (
                <ul>
                  {facilitiesData.points.map((pt, idx) => (
                    <li key={idx}>{pt}</li>
                  ))}
                </ul>
              )}

              <div className="nirf-facilities-gallery">
                {facilitiesData.photos && facilitiesData.photos.length > 0 ? (
                  facilitiesData.photos.map((item, index) => {
                    const src = item.image_path?.startsWith('/uploads/')
                      ? `${API_URL}${item.image_path}`
                      : item.image_path;
                    return (
                      <div key={item.id || index} className="nirf-image-card">
                        <img
                          src={src}
                          alt={item.title || `Facility ${index + 1}`}
                          className="nirf-card-img"
                        />
                      </div>
                    );
                  })
                ) : (
                  <p style={{ color: "#64748b", fontSize: "14px", textAlign: "center", width: "100%", padding: "40px 0" }}>
                    No facility photos available at this time.
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default NirfPage;
