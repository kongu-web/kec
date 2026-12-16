import React, { useState, useEffect, useMemo } from 'react';
import Navbar from '../HomePage/navbar/Navbar';
import Footer from '../HomePage/Footer/Footer';
import kvitBuilding from '../../assets/images/kvitbuilding.webp';
import { FaSearch, FaTimes, FaSpinner } from 'react-icons/fa';
import './FacultyMembersPage.css';

const IS_LOCAL = typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');
const PROD_API_URL = process.env.REACT_APP_API_URL || 'https://kongu.ac.in';
const API_URL = IS_LOCAL ? 'http://localhost:8000' : PROD_API_URL;
const REMOTE_FALLBACK_URL = IS_LOCAL ? 'https://api.kongu.edu' : PROD_API_URL;

// SVG Red PDF Icon matching user's design
const PdfIcon = () => (
  <div className="pdf-icon-wrapper" aria-hidden="true">
    <svg width="28" height="34" viewBox="0 0 24 28" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M4 0C1.79086 0 0 1.79086 0 4V24C0 26.2091 1.79086 28 4 28H20C22.2091 28 24 26.2091 24 24V7.5L16.5 0H4Z" fill="#DC2626" />
      <path d="M16.5 0V5.5C16.5 6.60457 17.3954 7.5 18.5 7.5H24L16.5 0Z" fill="#991B1B" />
      <text x="12" y="20.5" fill="#FFFFFF" fontSize="7" fontWeight="900" textAnchor="middle" fontFamily="Arial, Helvetica, sans-serif" letterSpacing="0.5">PDF</text>
    </svg>
  </div>
);

// 4 Canonical Academic Categories requested by User
const CANONICAL_CATEGORIES = [
  { id: 'engineering', title: 'Engineering' },
  { id: 'computer-technology', title: 'Computer Technology' },
  { id: 'masters', title: 'Masters' },
  { id: 'science-humanities', title: 'Science & Humanities' }
];

const FacultyMembersPage = () => {
  const [facultyPdfs, setFacultyPdfs] = useState([]);
  const [baseApiUrl, setBaseApiUrl] = useState(API_URL);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  // Fetch only admin-uploaded PDFs from backend API (with production fallback on localhost)
  useEffect(() => {
    let ignore = false;
    const fetchFromBase = async (baseUrl) => {
      const res = await fetch(`${baseUrl}/kec/faculty-members`);
      if (!res.ok) throw new Error(`Failed to load faculty documents (${res.status})`);
      const data = await res.json();
      return { items: data.data || [], baseUrl };
    };

    const fetchPdfs = async () => {
      try {
        setLoading(true);
        let result;
        try {
          result = await fetchFromBase(API_URL);
        } catch (localErr) {
          if (API_URL !== REMOTE_FALLBACK_URL) {
            result = await fetchFromBase(REMOTE_FALLBACK_URL);
          } else {
            throw localErr;
          }
        }
        if (!ignore) {
          setFacultyPdfs(result.items);
          setBaseApiUrl(result.baseUrl);
        }
      } catch (err) {
        console.error('Error fetching faculty member PDFs:', err);
      } finally {
        if (!ignore) setLoading(false);
      }
    };

    fetchPdfs();
    return () => { ignore = true; };
  }, []);

  // Filter and group by category, sorted alphabetically (A-Z)
  const categorizedData = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return CANONICAL_CATEGORIES.map((cat) => {
      // Find all items belonging to this category
      const itemsInCat = facultyPdfs.filter(
        (item) => (item.category || '').toLowerCase() === cat.title.toLowerCase()
      );

      // Search filter
      const filtered = q
        ? itemsInCat.filter((item) => (item.name || '').toLowerCase().includes(q))
        : itemsInCat;

      // Sort alphabetically A-Z
      const sorted = [...filtered].sort((a, b) =>
        (a.name || '').localeCompare(b.name || '', undefined, { sensitivity: 'base' })
      );

      return {
        ...cat,
        items: sorted,
        totalInCat: itemsInCat.length
      };
    });
  }, [facultyPdfs, searchQuery]);

  // Total matching items across all categories
  const totalMatches = useMemo(() => {
    return categorizedData.reduce((acc, cat) => acc + cat.items.length, 0);
  }, [categorizedData]);

  // Total uploaded files overall
  // State for opening PDF in popup modal (matching 2nd image)
  const [activePdfDoc, setActivePdfDoc] = useState(null);

  // Close modal on Escape key & manage body scroll
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setActivePdfDoc(null);
    };
    if (activePdfDoc) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [activePdfDoc]);

  // Construct PDF URL
  const getPdfUrl = (filePath) => {
    if (!filePath) return '';
    if (filePath.startsWith('http://') || filePath.startsWith('https://')) {
      if (!IS_LOCAL && /^https?:\/\/api\.kongu\.edu(\/|$)/i.test(filePath)) {
        return filePath.replace(/^https?:\/\/api\.kongu\.edu/i, baseApiUrl);
      }
      return filePath;
    }
    return `${baseApiUrl}${filePath.startsWith('/') ? '' : '/'}${filePath}`;
  };

  const totalUploaded = facultyPdfs.length;

  // Open PDF in popup modal (no download/print icons shown)
  const handlePdfClick = (item) => {
    setActivePdfDoc(item);
  };

  return (
    <div className="faculty-members-page">
      <Navbar />

      {/* ================= HERO SECTION ================= */}
      <section
        className="faculty-hero-section"
        style={{ backgroundImage: `url(${kvitBuilding})` }}
      >
        <div className="faculty-hero-overlay"></div>
        <div className="faculty-hero-content">
          <h1 className="faculty-hero-title">Faculty Members</h1>
        </div>
      </section>

      {/* ================= SEARCH BAR ================= */}
      <section className="faculty-search-wrapper">
        <div className="faculty-search-capsule">
          <FaSearch className="faculty-search-icon" />
          <input
            type="text"
            className="faculty-search-input"
            placeholder="Search department (e.g., Computer Science, Civil, MBA, Physics)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            autoComplete="off"
          />
          {searchQuery && (
            <button
              type="button"
              className="faculty-search-clear"
              onClick={() => setSearchQuery('')}
              title="Clear Search"
            >
              <FaTimes />
            </button>
          )}
        </div>
      </section>

      {/* ================= 4 SUB-HEADING SECTIONS ================= */}
      <main className="faculty-content-container">
        {loading ? (
          <div className="faculty-loading-state" style={{ textAlign: 'center', padding: '60px 20px', color: '#009edb' }}>
            <FaSpinner className="animate-spin" size={32} style={{ animation: 'spin 1s linear infinite', margin: '0 auto 12px auto' }} />
            <p style={{ fontSize: '14px', fontWeight: 600, color: '#64748b' }}>Loading faculty members...</p>
          </div>
        ) : totalUploaded === 0 ? (
          <div className="faculty-no-results">
            <h3 style={{ color: '#003d5b', marginBottom: '8px', fontSize: '1.25rem' }}>No Faculty Documents Available</h3>
            <p style={{ color: '#64748b', fontSize: '14px' }}>
              Faculty member document lists are being uploaded by administration. Please check back soon.
            </p>
          </div>
        ) : totalMatches > 0 ? (
          categorizedData.map((category) => {
            if (category.items.length === 0) return null;

            return (
              <section key={category.id} className="faculty-category-section">
                {/* Sub-heading Header */}
                <div className="faculty-category-header">
                  <h2 className="faculty-category-title">{category.title}</h2>
                </div>

                {/* 3-Column Grid of PDF Department Cards */}
                <div className="departments-grid">
                  {category.items.map((item) => (
                    <div
                      key={item.id}
                      className="dept-directory-card"
                      onClick={() => handlePdfClick(item)}
                      title={`View ${item.name} Faculty PDF`}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          handlePdfClick(item);
                        }
                      }}
                    >
                      <PdfIcon />
                      <h3 className="dept-card-title">{item.name}</h3>
                    </div>
                  ))}
                </div>
              </section>
            );
          })
        ) : (
          <div className="faculty-no-results">
            <FaSearch size={32} style={{ color: '#94a3b8', marginBottom: '12px' }} />
            <h3>No departments found</h3>
            <p>We couldn't find any department matching "{searchQuery}". Please check the keyword or search another department.</p>
          </div>
        )}
      </main>

      {/* ================= PDF POPUP MODAL (MATCHES 2ND IMAGE) ================= */}
      {activePdfDoc && (
        <div
          className="faculty-modal-overlay"
          onClick={() => setActivePdfDoc(null)}
          onContextMenu={(e) => e.preventDefault()}
        >
          <div
            className="faculty-modal-container"
            onClick={(e) => e.stopPropagation()}
            onContextMenu={(e) => e.preventDefault()}
          >
            {/* Modal Header */}
            <div className="faculty-modal-header">
              <div className="faculty-modal-title-wrap">
                <PdfIcon />
                <h3 className="faculty-modal-title">{activePdfDoc.name}</h3>
              </div>
              <button
                type="button"
                className="faculty-modal-close"
                onClick={() => setActivePdfDoc(null)}
                title="Close"
              >
                <FaTimes />
              </button>
            </div>

            {/* Modal Body: PDF viewer with toolbar=0 to hide download and print icons */}
            <div className="faculty-modal-body">
              <iframe
                src={`${getPdfUrl(activePdfDoc.file_path)}#toolbar=0&navpanes=0&scrollbar=0`}
                className="faculty-modal-iframe"
                title={`${activePdfDoc.name} Faculty PDF`}
              />
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default FacultyMembersPage;
