import React, { useState, useEffect } from "react";
import "./Achievements.css";
import Footer from "../../HomePage/Footer/Footer";
import Section from "../../HomePage/Section/Section";
import Navbar from "../../HomePage/navbar/Navbar";
import Spinner from "../../Spinner";
import Slider from "./Slider/Slider";

const API_URL = process.env.REACT_APP_API_URL || '';

// Load faculty achievement images
const importAll = (r) =>
  r.keys().map((key) => ({
    src: r(key),
    name: key
      .split("/")
      .pop()
      .replace(/\.[^/.]+$/, ""),
    rawName: key, // Keep the raw filename for troubleshooting
  }));

let facultyImages = [];
try {
  facultyImages = importAll(
    require.context(
      "../../../assets/images/Achievements/Faculties",
      false,
      /\.(png|jpe?g|jpg|JPG|webp|svg)$/i
    )
  );
} catch (e) {
  console.log("No local faculty images context found");
}

// Extract year from filename and sort descending
facultyImages.sort((a, b) => {
  const extractYear = (str) => {
    const match = str.match(/\b(19|20)\d{2}\b/);
    return match ? parseInt(match[0]) : 0;
  };
  return extractYear(b.name) - extractYear(a.name);
});

// Load student achievement PDFs
let studentPDFs = [];
try {
  studentPDFs = importAll(
    require.context("../../../assets/docs/Achievements/Students", false, /\.pdf$/)
  );
} catch (e) {
  console.log("No local student PDFs context found");
}

const Achievements = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState("faculty"); // 'faculty' | 'student'
  const [dbFaculty, setDbFaculty] = useState([]);
  const [dbStudent, setDbStudent] = useState([]);

  useEffect(() => {
    fetch(`${API_URL}/kec/achievements`)
      .then(res => {
        if (!res.ok) throw new Error("Failed to fetch");
        return res.json();
      })
      .then(data => {
        if (Array.isArray(data) && data.length > 0) {
          const fac = data
            .filter(x => x.category === 'faculty')
            .sort((a, b) => b.id - a.id);

          const std = data
            .filter(x => x.category === 'student')
            .sort((a, b) => {
              const aMatch = String(a.title).match(/\b(19|20)\d{2}\b/);
              const bMatch = String(b.title).match(/\b(19|20)\d{2}\b/);
              const aYear = aMatch ? parseInt(aMatch[0]) : (a.order_num || a.id);
              const bYear = bMatch ? parseInt(bMatch[0]) : (b.order_num || b.id);
              return bYear - aYear;
            });

          setDbFaculty(fac);
          setDbStudent(std);
        }
      })
      .catch(err => {
        console.log("Could not load achievements from DB, using fallback", err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const splitLines = (name) => {
    if (!name) return { line1: "", line2: "" };
    const words = name.split(" ");
    if (words.length <= 4) return { line1: name, line2: "" };
    const mid = Math.ceil(words.length / 2);
    return {
      line1: words.slice(0, mid).join(" "),
      line2: words.slice(mid).join(" "),
    };
  };

  const handleCardClick = (img) => setSelectedImage(img);
  const handleCloseModal = () => setSelectedImage(null);

  // Lock background scroll when modal is open
  useEffect(() => {
    if (selectedImage) {
      const originalBodyOverflow = document.body.style.overflow;
      const originalHtmlOverflow = document.documentElement.style.overflow;
      const originalTouchAction = document.body.style.touchAction;

      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
      document.body.style.touchAction = 'none';

      const handleKeyDown = (e) => {
        if (e.key === 'Escape') handleCloseModal();
      };
      window.addEventListener('keydown', handleKeyDown);

      return () => {
        document.body.style.overflow = originalBodyOverflow || '';
        document.documentElement.style.overflow = originalHtmlOverflow || '';
        document.body.style.touchAction = originalTouchAction || '';
        window.removeEventListener('keydown', handleKeyDown);
      };
    }
  }, [selectedImage]);

  return loading ? (
    <Spinner />
  ) : (
    <>
      {/* <Section/> */}
      <Navbar />
      <div className="achievements-container">
        <h2 className="achievements-title">Achievements</h2>

        {/* Tab Switch */}
        <div className="achievements-navsection">
          <button
            className={category === "faculty" ? "active" : ""}
            onClick={() => setCategory("faculty")}
          >
            Faculty Achievements
          </button>
          <button
            className={category === "student" ? "active" : ""}
            onClick={() => setCategory("student")}
          >
            Student Achievements
          </button>
        </div>

        {/* Faculty View */}
        {category === "faculty" && (
          <>
            <h2 className="achievements-section-heading">Explore the Achievements of Our Faculty</h2>
            <div className="kec-achievements-grid">
              {dbFaculty.length > 0 ? (
                dbFaculty.map((item, idx) => {
                  const resolvedSrc = item.file_path.startsWith('http') ? item.file_path : `${API_URL}${item.file_path}`;
                  const isImage = item.file_type === 'image' || /\.(png|jpe?g|webp|svg|gif)$/i.test(item.file_path);
                  const isCsv = item.file_type === 'csv' || /\.csv$/i.test(item.file_path);
                  const { line1, line2 } = splitLines(item.title);

                  if (isImage) {
                    return (
                      <div
                        className="kec-achievement-card image-card"
                        key={idx}
                        onClick={() => handleCardClick({ src: resolvedSrc, name: item.title })}
                      >
                        <img
                          src={resolvedSrc}
                          alt={item.title}
                          className="achievement-img"
                          onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = "/assets/images/kecicon.png";
                          }}
                        />
                        <p className="achievement-caption">
                          {line1}
                          {line2 && (
                            <>
                              <br />
                              {line2}
                            </>
                          )}
                        </p>
                      </div>
                    );
                  }

                  return (
                    <div
                      className="kec-achievement-card document-card"
                      key={idx}
                      onClick={() => window.open(resolvedSrc, '_blank', 'noopener,noreferrer')}
                    >
                      <div className="document-card-box">
                        <div className="file-icon">
                          {isCsv ? '📊' : '📄'}
                        </div>
                      </div>
                      <div className="document-info">
                        <h4 className="document-title">{item.title}</h4>
                      </div>
                    </div>
                  );
                })
              ) : (
                facultyImages.map((img, idx) => {
                  const name = img.name;
                  const { line1, line2 } = splitLines(name);
                  return (
                    <div
                      className="kec-achievement-card image-card"
                      key={idx}
                      onClick={() => handleCardClick(img)}
                    >
                      <img
                        src={img.src}
                        alt={name}
                        className="achievement-img"
                        onError={(e) => {
                          e.target.onerror = null;
                          const fileName = encodeURIComponent(img.name);
                          e.target.src = `/assets/images/Achievements/Faculties/${fileName}`;
                        }}
                      />
                      <p className="achievement-caption">
                        {line1}
                        {line2 && (
                          <>
                            <br />
                            {line2}
                          </>
                        )}
                      </p>
                    </div>
                  );
                })
              )}
            </div>
          </>
        )}

        {/* Student View */}
        {category === "student" && (
          <>
            <h2 className="achievements-section-heading">Explore the Achievements of Our Students</h2>
            {/* Banner Slider */}
            <Slider />

            {/* Academic Year PDF List */}
            <div className="achievements-pdf-list">
              {dbStudent.length > 0 ? (
                dbStudent.map((pdf, idx) => {
                  const name = pdf.title;
                  const resolvedSrc = pdf.file_path.startsWith('http') ? pdf.file_path : `${API_URL}${pdf.file_path}`;
                  return (
                    <div key={idx} className="achievement-pdf-item">
                      <a
                        href={resolvedSrc}
                        target="_blank"
                        rel="noopener noreferrer"
                        download
                      >
                        📄 {name}
                      </a>
                    </div>
                  );
                })
              ) : (
                studentPDFs.map((pdf, idx) => {
                  const name = pdf.name;
                  const resolvedSrc = pdf.src;
                  return (
                    <div key={idx} className="achievement-pdf-item">
                      <a
                        href={resolvedSrc}
                        target="_blank"
                        rel="noopener noreferrer"
                        download
                      >
                        📄 {name}
                      </a>
                    </div>
                  );
                })
              )}
            </div>
          </>
        )}

        {/* Modal */}
        {selectedImage && (
          <div className="achievements-modal" onClick={handleCloseModal}>
            <div className="achievements-modal-content">
              <img
                src={selectedImage.src}
                alt={selectedImage.name}
                className="achievements-modal-image"
              />
              <div className="achievements-modal-text">
                {selectedImage.name}
              </div>
              <button
                className="achievements-modal-close"
                onClick={handleCloseModal}
              >
                ×
              </button>
            </div>
          </div>
        )}
      </div>
      <Footer />
    </>
  );
};

export default Achievements;
