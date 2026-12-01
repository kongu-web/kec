import React, { useState, useEffect, useRef } from 'react';
import './DeptExploreSection.css';
import {
  FaFilePdf,
  FaExternalLinkAlt,
  FaTimes,
  FaChevronDown,
  FaChevronUp,
  FaFolderOpen,
  FaRedo,
  FaDownload
} from 'react-icons/fa';

const API_URL = ((typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'))
  ? 'http://localhost:8000'
  : (process.env.REACT_APP_API_URL || 'https://api.kongu.edu'));

const DEFAULT_EXPLORE_SECTIONS = [
  {
    id: 'default-student-details',
    title: 'Student Details',
    slug: 'student-details',
    display_order: 1,
    description: 'Batch-wise official student lists and academic enrollment details.',
    documents: [],
    subsections: [],
  },
  {
    id: 'default-curriculum-syllabus',
    title: 'Curriculum',
    slug: 'curriculum-syllabus',
    display_order: 2,
    description: 'Regulation-wise curriculum frameworks and detailed course syllabi.',
    documents: [],
    subsections: [],
  },
  {
    id: 'default-students-participation',
    title: 'Student Participant',
    slug: 'students-participation',
    display_order: 3,
    description: 'Co-curricular participation, hackathons, symposiums, and student events.',
    documents: [],
    subsections: [],
  },
  {
    id: 'default-industrial-training',
    title: 'Industrial Training',
    slug: 'industrial-training-visits',
    display_order: 4,
    description: 'Industrial visits, internship records, and practical training reports.',
    documents: [],
    subsections: [],
  },
  {
    id: 'default-addon-courses',
    title: 'Add on - Non formal / One Credit / Certification Course',
    slug: 'addon-courses',
    display_order: 5,
    description: 'Add-on, non-formal, one-credit, and certification courses.',
    documents: [],
    subsections: [],
  },
  {
    id: 'default-student-achievement',
    title: 'Student Achievement',
    slug: 'student-achievement',
    display_order: 6,
    description: 'Awards, honors, and notable accomplishments by department students.',
    documents: [],
    subsections: [],
  },
  {
    id: 'default-renowned-alumni',
    title: 'Renowned Alumni',
    slug: 'renowned-alumni',
    display_order: 7,
    description: 'Distinguished alumni profiles and notable career milestones.',
    documents: [],
    subsections: [],
  },
  {
    id: 'default-gallery',
    title: 'Gallery',
    slug: 'gallery',
    display_order: 8,
    description: 'Department event photos and campus activity gallery.',
    documents: [],
    subsections: [],
  },
];

const isGallerySection = (sec) =>
  (sec?.slug || '').trim().toLowerCase() === 'gallery' ||
  (sec?.title || '').trim().toLowerCase() === 'gallery';

const isImageDoc = (doc) => {
  const target = `${doc?.file_url || ''} ${doc?.file_name || ''}`.toLowerCase();
  return /\.(webp|png|jpe?g|gif)(\?|#|$)/i.test(target);
};

const resolveFileUrl = (url) => {
  if (!url) return '';
  const clean = String(url).trim();
  if (clean.startsWith('http://') || clean.startsWith('https://') || clean.startsWith('blob:')) {
    return clean;
  }
  const rel = clean.startsWith('/') ? clean : `/${clean}`;
  return `${API_URL}${rel}`;
};

export default function DeptExploreSection({ deptSlug, deptName }) {
  const [sections, setSections] = useState(DEFAULT_EXPLORE_SECTIONS);
  const [loading, setLoading] = useState(true);
  const [syncWarning, setSyncWarning] = useState(null);
  const [activeSectionId, setActiveSectionId] = useState(DEFAULT_EXPLORE_SECTIONS[0].id);
  const [previewDoc, setPreviewDoc] = useState(null);
  const [expandedSections, setExpandedSections] = useState({});
  const [selectedSubsections, setSelectedSubsections] = useState({});

  const sectionRefs = useRef({});
  const mainContentRef = useRef(null);

  const loadExploreData = (isActiveRef = { current: true }) => {
    if (!deptSlug) {
      setLoading(false);
      return;
    }
    setLoading(true);
    setSyncWarning(null);

    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timeoutId = controller ? setTimeout(() => controller.abort(), 12000) : null;

    fetch(`${API_URL}/kec/departments/${encodeURIComponent(deptSlug)}/explore/public`, {
      ...(controller ? { signal: controller.signal } : {})
    })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        if (!isActiveRef.current) return;
        const list = Array.isArray(data) ? data : (data?.sections || []);
        if (list.length > 0) {
          const sorted = [...list].sort(
            (a, b) => (a.order ?? a.display_order ?? 999) - (b.order ?? b.display_order ?? 999)
          );
          setSections(sorted);
          setActiveSectionId(sorted[0].id);
        }
        setLoading(false);
      })
      .catch((err) => {
        if (!isActiveRef.current) return;
        console.error('Explore fetch error:', err);
        setSyncWarning('Could not sync uploaded documents from server right now.');
        setLoading(false);
      })
      .finally(() => {
        if (timeoutId) clearTimeout(timeoutId);
      });
  };

  useEffect(() => {
    const activeRef = { current: true };
    loadExploreData(activeRef);
    return () => {
      activeRef.current = false;
    };
  }, [deptSlug]);

  // Scroll-spy tracking visible section (works for both right-pane internal scroll on desktop and window scroll on mobile)
  useEffect(() => {
    if (sections.length === 0) return;

    const handleScroll = () => {
      const mainEl = mainContentRef.current;
      const isInternalScroll = mainEl && mainEl.scrollHeight > mainEl.clientHeight + 4;
      let currentId = sections[0]?.id;

      if (isInternalScroll) {
        const mainTop = mainEl.getBoundingClientRect().top;
        for (const sec of sections) {
          const el = sectionRefs.current[sec.id];
          if (el) {
            const relTop = el.getBoundingClientRect().top - mainTop;
            if (relTop <= 80) {
              currentId = sec.id;
            }
          }
        }
      } else {
        const scrollPos = window.scrollY + 170;
        for (const sec of sections) {
          const el = sectionRefs.current[sec.id];
          if (el) {
            const rectTop = el.getBoundingClientRect().top + window.pageYOffset;
            if (scrollPos >= rectTop) {
              currentId = sec.id;
            }
          }
        }
      }

      if (currentId) {
        setActiveSectionId(currentId);
      }
    };

    const mainEl = mainContentRef.current;
    if (mainEl) {
      mainEl.addEventListener('scroll', handleScroll, { passive: true });
    }
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => {
      if (mainEl) {
        mainEl.removeEventListener('scroll', handleScroll);
      }
      window.removeEventListener('scroll', handleScroll);
    };
  }, [sections, loading]);

  // Close Preview Modal on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setPreviewDoc(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const scrollToSection = (secId) => {
    const el = sectionRefs.current[secId];
    const mainEl = mainContentRef.current;
    if (el) {
      if (mainEl && mainEl.scrollHeight > mainEl.clientHeight + 4) {
        const delta = el.getBoundingClientRect().top - mainEl.getBoundingClientRect().top;
        mainEl.scrollTo({ top: mainEl.scrollTop + delta - 4, behavior: 'smooth' });
      } else {
        const navOffset = 165;
        const elTop = el.getBoundingClientRect().top + window.pageYOffset - navOffset;
        window.scrollTo({ top: elTop, behavior: 'smooth' });
      }
      setActiveSectionId(secId);
    }
  };

  const toggleShowMore = (secId) => {
    setExpandedSections((prev) => ({
      ...prev,
      [secId]: !prev[secId]
    }));
  };

  const setSubsectionFilter = (secId, subId) => {
    setSelectedSubsections((prev) => ({
      ...prev,
      [secId]: prev[secId] === subId ? null : subId
    }));
  };

  const handleView = (doc, e) => {
    e.stopPropagation();
    const url = resolveFileUrl(doc.file_url);
    if (!url) return;
    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
    if (isIOS) {
      window.open(url, '_blank', 'noopener,noreferrer');
    } else {
      setPreviewDoc(doc);
    }
  };

  return (
    <div className="dept-explore-container">
      {/* Page Header */}
      <div className="dept-explore-page-header">
        <div className="explore-header-content">
          <h2 className="explore-main-title">{deptName || 'Department'} Activities</h2>
          <p className="explore-main-desc">
            Browse student details, curriculum syllabi, student participation, industrial training, add-on courses, achievements, renowned alumni, and gallery.
          </p>
        </div>
      </div>

      {/* Non-blocking sync warning if backend temporarily unavailable */}
      {syncWarning && (
        <div className="explore-sync-banner" role="status">
          <span>{syncWarning}</span>
          <button
            type="button"
            className="explore-retry-inline-btn"
            onClick={() => loadExploreData({ current: true })}
          >
            <FaRedo /> Retry
          </button>
        </div>
      )}

      {/* Main Layout: Sticky Left Section Sidebar + Scrollable Right Content Sections */}
      <div className="dept-explore-layout">
        {/* Left Side Navigation (First item: Student Details) */}
        <aside className="dept-explore-left-sidebar" aria-label="Explore sections sidebar">
          <div className="explore-left-nav-list">
            {sections.map((sec) => {
              const isActive = activeSectionId === sec.id;
              return (
                <button
                  key={sec.id}
                  type="button"
                  className={`explore-left-nav-card ${isActive ? 'active' : ''}`}
                  onClick={() => scrollToSection(sec.id)}
                >
                  <span className="explore-left-nav-title">{sec.title}</span>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Sections Content Column (Right-side scrollable container on desktop; starts with Student Details) */}
        <div ref={mainContentRef} className="dept-explore-main-content">
          {loading ? (
            <div className="dept-explore-main">
              {[1, 2, 3].map((n) => (
                <div key={n} className="skeleton-section-card">
                  <div className="skeleton-sec-header"></div>
                  <div className="skeleton-cards-grid">
                    {[1, 2, 3].map((m) => (
                      <div key={m} className="skeleton-doc-card"></div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            sections.map((section) => {
              const hasSubsections =
                section.subsections &&
                section.subsections.some((sub) => (sub.documents || []).length > 0);
              const activeSubId = selectedSubsections[section.id] || null;

              let displayedDocs = [];
              if (!activeSubId) {
                const directDocs = section.documents || [];
                const subDocs = (section.subsections || []).flatMap((sub) =>
                  (sub.documents || []).map((d) => ({ ...d, subTitle: sub.title }))
                );
                displayedDocs = [...directDocs, ...subDocs];
              } else {
                const subObj = section.subsections.find((s) => s.id === activeSubId);
                displayedDocs = subObj ? (subObj.documents || []).map((d) => ({ ...d, subTitle: subObj.title })) : [];
              }

              const uniqueDocs = [];
              const seen = new Set();
              for (const d of displayedDocs) {
                if (!seen.has(d.id)) {
                  seen.add(d.id);
                  uniqueDocs.push(d);
                }
              }

              const isGallery = isGallerySection(section);
              if (isGallery) {
                uniqueDocs.sort((a, b) => {
                  const ca = a.created_at || '';
                  const cb = b.created_at || '';
                  if (ca !== cb) return cb.localeCompare(ca);
                  return (Number(b.id) || 0) - (Number(a.id) || 0);
                });
              }

              const isExpanded = !!expandedSections[section.id];
              const visibleDocs = (isGallery || isExpanded) ? uniqueDocs : uniqueDocs.slice(0, 6);
              const hiddenCount = uniqueDocs.length - 6;

              return (
                <section
                  key={section.id}
                  id={`explore-sec-${section.id}`}
                  ref={(el) => { sectionRefs.current[section.id] = el; }}
                  className="dept-explore-section"
                >
                  <div className="explore-section-header">
                    <div className="sec-title-wrap">
                      <h3 className="explore-section-title">{section.title}</h3>
                      {section.description && (
                        <p className="explore-section-desc">{section.description}</p>
                      )}
                    </div>
                  </div>

                  {/* Sub-sections Filter Pills (shown only when uploaded sub-sections exist; counts hidden) */}
                  {hasSubsections && (
                    <div className="explore-subsection-pills" role="tablist">
                      <button
                        type="button"
                        role="tab"
                        aria-selected={!activeSubId}
                        className={`subsection-pill ${!activeSubId ? 'active' : ''}`}
                        onClick={() => setSubsectionFilter(section.id, null)}
                      >
                        All
                      </button>
                      {section.subsections.map((sub) => (
                        <button
                          key={sub.id}
                          type="button"
                          role="tab"
                          aria-selected={activeSubId === sub.id}
                          className={`subsection-pill ${activeSubId === sub.id ? 'active' : ''}`}
                          onClick={() => setSubsectionFilter(section.id, sub.id)}
                        >
                          {sub.title}
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Document Cards or Gallery Grid */}
                  {uniqueDocs.length === 0 ? (
                    <div className="explore-empty-state">
                      <FaFolderOpen className="empty-state-icon" />
                      <p className="empty-state-title">
                        {isGallerySection(section) ? 'No gallery images uploaded yet' : 'No documents uploaded yet'}
                      </p>
                      <p className="empty-state-subtitle">
                        {isGallerySection(section)
                          ? 'Gallery images uploaded for this department will appear here.'
                          : `Documents uploaded for ${section.title} will appear here.`}
                      </p>
                    </div>
                  ) : isGallerySection(section) ? (
                    <>
                      <div className="explore-cards-grid">
                        {visibleDocs.map((doc) => (
                          <button
                            key={doc.id}
                            type="button"
                            onClick={(e) => handleView(doc, e)}
                            title={doc.title}
                            aria-label={`View ${doc.title}`}
                            style={{
                              padding: 0,
                              border: '1px solid #e2e8f0',
                              borderRadius: '10px',
                              overflow: 'hidden',
                              background: '#fff',
                              cursor: 'pointer',
                              display: 'flex',
                              flexDirection: 'column',
                              textAlign: 'left',
                            }}
                          >
                            <img
                              src={resolveFileUrl(doc.file_url)}
                              alt={doc.title}
                              loading="lazy"
                              style={{ width: '100%', height: '180px', objectFit: 'cover', display: 'block' }}
                            />
                          </button>
                        ))}
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="explore-cards-grid">
                        {visibleDocs.map((doc) => (
                          <button
                            key={doc.id}
                            type="button"
                            className="explore-doc-btn"
                            onClick={(e) => handleView(doc, e)}
                            title={doc.title}
                            aria-label={`Open ${doc.title}`}
                          >
                            <span className="explore-doc-btn-icon" aria-hidden="true">
                              <FaFilePdf className="pdf-icon" />
                            </span>
                            <span className="explore-doc-btn-title">{doc.title}</span>
                          </button>
                        ))}
                      </div>

                      {uniqueDocs.length > 6 && (
                        <div className="explore-show-more-wrap">
                          <button
                            type="button"
                            className="explore-show-more-btn"
                            onClick={() => toggleShowMore(section.id)}
                          >
                            {isExpanded ? (
                              <>
                                <span>Show less</span>
                                <FaChevronUp className="btn-arrow" />
                              </>
                            ) : (
                              <>
                                <span>Show {hiddenCount} more documents</span>
                                <FaChevronDown className="btn-arrow" />
                              </>
                            )}
                          </button>
                        </div>
                      )}
                    </>
                  )}
                </section>
              );
            })
          )}
        </div>
      </div>

      {/* In-Modal PDF Preview (Desktop) */}
      {previewDoc && (
        <div
          className="explore-preview-backdrop"
          onClick={() => setPreviewDoc(null)}
        >
          <div
            className="explore-preview-modal"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={previewDoc.title}
          >
            <div className="preview-modal-header">
              <div className="preview-title-wrap">
                <FaFilePdf className="preview-pdf-icon" />
                <h4 className="preview-modal-title">{previewDoc.title}</h4>
              </div>
              <div className="preview-modal-actions">
                <a
                  href={resolveFileUrl(previewDoc.file_url)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="preview-ext-btn"
                  title="Open in new tab"
                >
                  <FaExternalLinkAlt />
                  <span>Open Tab</span>
                </a>
                <a
                  href={resolveFileUrl(previewDoc.file_url)}
                  download={previewDoc.file_name || previewDoc.title || 'document'}
                  className="preview-ext-btn"
                  title="Download"
                  aria-label="Download"
                >
                  <FaDownload />
                </a>
                <button
                  type="button"
                  className="preview-close-btn"
                  onClick={() => setPreviewDoc(null)}
                  aria-label="Close Preview"
                >
                  <FaTimes />
                </button>
              </div>
            </div>

            <div className="preview-modal-body">
              {isImageDoc(previewDoc) ? (
                <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#0f172a', padding: '16px' }}>
                  <img
                    src={resolveFileUrl(previewDoc.file_url)}
                    alt={previewDoc.title}
                    style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain', borderRadius: '8px' }}
                  />
                </div>
              ) : (
                <iframe
                  src={`${resolveFileUrl(previewDoc.file_url)}#toolbar=0`}
                  title={previewDoc.title}
                  className="preview-iframe"
                />
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
