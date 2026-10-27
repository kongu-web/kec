import React, { useEffect, useState } from "react";
import "./Hackathon.css";
import Footer from "../../HomePage/Footer/Footer";
import Section from "../../HomePage/Section/Section";
import Navbar from "../../HomePage/navbar/Navbar";

const API_URL = ((typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')) ? 'http://localhost:8000' : (process.env.REACT_APP_API_URL || 'https://api.kongu.edu'));

const getMediaUrl = (urlPath) => {
  if (!urlPath) return '';
  if (urlPath.startsWith('http://') || urlPath.startsWith('https://')) return urlPath;
  const cleanPath = urlPath.startsWith('/') ? urlPath : `/${urlPath}`;
  return `${API_URL}${cleanPath}`;
};

const parseDateForSort = (str) => {
  if (!str) return 0;
  // Match: Month startDay - endDay year OR Month day year
  const match = str.match(/([A-Za-z]+)\s+(\d{1,2})(?:\s*-\s*(?:[A-Za-z]+\s+)?\d{1,2})?[,\s]+(\d{4})/);
  if (match) {
    const d = new Date(`${match[1]} ${match[2]} ${match[3]}`);
    if (!isNaN(d.getTime())) return d.getTime();
  }
  const slashMatch = str.match(/(\d{1,2})\/(\d{1,2})\/(\d{4})/);
  if (slashMatch) {
    const d = new Date(slashMatch[3], slashMatch[2] - 1, slashMatch[1]);
    if (!isNaN(d.getTime())) return d.getTime();
  }
  const direct = new Date(str).getTime();
  return isNaN(direct) ? 0 : direct;
};

const renderEventDates = (datesStr) => {
  if (!datesStr || datesStr === 'TBA') return 'TBA';
  const clean = String(datesStr).trim();

  // Match: Month startDay - endDay year OR Month day year
  const match = clean.match(/^(.*?\d{1,2}(?:\s*-\s*(?:[A-Za-z]+\s+)?\d{1,2})?)[,\s]+(\d{4})$/);
  if (match) {
    const mainRange = match[1].trim();
    const year = match[2];
    return (
      <div className="hackathon-date-col">
        <span className="hackathon-date-main">{mainRange}</span>
        <span className="hackathon-date-year">{year}</span>
      </div>
    );
  }

  // Handle DD/MM/YYYY legacy format
  if (clean.includes('/')) {
    const parts = clean.split('/');
    if (parts.length === 3) {
      const day = parseInt(parts[0], 10);
      const mIdx = parseInt(parts[1], 10) - 1;
      const year = parts[2];
      const monthNames = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
      ];
      if (mIdx >= 0 && mIdx < 12 && !isNaN(day)) {
        return (
          <div className="hackathon-date-col">
            <span className="hackathon-date-main">{`${monthNames[mIdx]} ${day}`}</span>
            <span className="hackathon-date-year">{year}</span>
          </div>
        );
      }
    }
  }

  return clean;
};

const Hackathon = () => {
  const [events, setEvents] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortField, setSortField] = useState("dates");
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const [modalImage, setModalImage] = useState(null);

  useEffect(() => {
    fetch(`${API_URL}/kec/hackathons`)
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setEvents(data);
        } else {
          setEvents([]);
        }
      })
      .catch((err) => {
        console.error("Error loading hackathons from API:", err);
        setEvents([]);
      });

    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const filteredEvents = events
    .filter((event) =>
      Object.values(event).some((val) =>
        String(val || '').toLowerCase().includes(searchTerm.toLowerCase())
      )
    )
    .sort((a, b) => {
      if (sortField === "dates") {
        const dateA = parseDateForSort(a.dates);
        const dateB = parseDateForSort(b.dates);
        return dateB - dateA; // Latest date first (descending order)
      } else {
        const aField = a[sortField]?.toLowerCase?.() || "";
        const bField = b[sortField]?.toLowerCase?.() || "";
        return aField.localeCompare(bField);
      }
    });

  const openModal = (imgSrc) => setModalImage(imgSrc);
  const closeModal = () => setModalImage(null);

  return (
    <>
      {/* <Section/> */}
      <Navbar />
      <div className="hackathon-container">
        <h1 className="hackathon-title">Hackathons & Events</h1>
        <div className="hackathon-controls">
          <input
            type="text"
            placeholder="Search events..."
            className="hackathon-search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <select
            className="hackathon-sort"
            value={sortField}
            onChange={(e) => setSortField(e.target.value)}
          >
            <option value="name">Sort by Name</option>
            <option value="department">Sort by Department</option>
            <option value="dates">Sort by Date (Recent first)</option>
          </select>
        </div>

        {filteredEvents.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px 20px', color: '#64748b', fontSize: '15px', fontWeight: '500' }}>
            No events listed.
          </div>
        ) : !isMobile ? (
          <div className="hackathon-table-wrapper">
            <table className="hackathon-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Department</th>
                  <th>Venue</th>
                  <th>Dates</th>
                  <th>Description</th>
                  <th>Poster</th>
                  <th>Link</th>
                </tr>
              </thead>
              <tbody>
                {filteredEvents.map((event, index) => {
                  const targetUrl = event.pdf_path 
                    ? getMediaUrl(event.pdf_path) 
                    : (event.link ? (event.link.startsWith('http') ? event.link : `https://${event.link}`) : null);

                  return (
                    <tr key={index}>
                      <td>
                        {targetUrl ? (
                          <a
                            href={targetUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {event.name}
                          </a>
                        ) : (
                          event.name
                        )}
                      </td>
                      <td>{event.department || 'College Level'}</td>
                      <td>{event.venue || 'KEC Campus'}</td>
                      <td>{renderEventDates(event.dates)}</td>
                      <td>{event.description || '—'}</td>
                      <td>
                        {event.poster ? (
                          <img
                            src={getMediaUrl(event.poster)}
                            alt="poster"
                            className="event-poster"
                            onClick={() => openModal(getMediaUrl(event.poster))}
                            style={{ cursor: "pointer" }}
                          />
                        ) : (
                          "N/A"
                        )}
                      </td>
                      <td>
                        {event.pdf_path ? (
                          <a
                            href={getMediaUrl(event.pdf_path)}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '6px',
                              padding: '6px 12px',
                              backgroundColor: '#ecfdf5',
                              color: '#047857',
                              borderRadius: '6px',
                              fontSize: '12px',
                              fontWeight: '600',
                              textDecoration: 'none',
                              border: '1px solid #a7f3d0'
                            }}
                          >
                            📄 PDF
                          </a>
                        ) : event.link ? (
                          <a
                            href={event.link.startsWith('http') ? event.link : `https://${event.link}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '6px',
                              padding: '6px 12px',
                              backgroundColor: '#eff6ff',
                              color: '#1d4ed8',
                              borderRadius: '6px',
                              fontSize: '12px',
                              fontWeight: '600',
                              textDecoration: 'none',
                              border: '1px solid #bfdbfe'
                            }}
                          >
                            🔗 Link
                          </a>
                        ) : (
                          "—"
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="hackathon-cards-wrapper">
            {filteredEvents.map((event, index) => {
              const targetUrl = event.pdf_path 
                ? getMediaUrl(event.pdf_path) 
                : (event.link ? (event.link.startsWith('http') ? event.link : `https://${event.link}`) : null);

              return (
                <div className="hackathon-card" key={index}>
                  <h3>{event.name}</h3>
                  <p>
                    <strong>Department:</strong> {event.department || 'College Level'}
                  </p>
                  <p>
                    <strong>Venue:</strong> {event.venue || 'KEC Campus'}
                  </p>
                  <p>
                    <strong>Date:</strong> {event.dates || 'TBA'}
                  </p>
                  <p>
                    <strong>Description:</strong> {event.description || '—'}
                  </p>
                  {event.poster && (
                    <img
                      src={getMediaUrl(event.poster)}
                      alt="poster"
                      className="event-poster"
                      onClick={() => openModal(getMediaUrl(event.poster))}
                      style={{ cursor: "pointer" }}
                    />
                  )}
                  {targetUrl && (
                    <a
                      href={targetUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: 'inline-block',
                        marginTop: '10px',
                        padding: '8px 16px',
                        backgroundColor: event.pdf_path ? '#059669' : '#004080',
                        color: '#fff',
                        borderRadius: '6px',
                        fontSize: '13px',
                        fontWeight: '600',
                        textAlign: 'center',
                        textDecoration: 'none'
                      }}
                    >
                      {event.pdf_path ? 'PDF' : 'Link'}
                    </a>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {modalImage && (
          <div className="modal-overlay" onClick={closeModal}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <button 
                className="modal-close" 
                onClick={closeModal}
                aria-label="Close poster preview"
                title="Close"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
              <div className="modal-image-scroll-wrapper">
                <img src={modalImage} alt="Poster preview" className="modal-image" />
              </div>
            </div>
          </div>
        )}
      </div>
      <Footer />
    </>
  );
};

export default Hackathon;
