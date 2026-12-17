import React, { useState, useEffect, useMemo } from 'react';
import Navbar from '../../HomePage/navbar/Navbar';
import Footer from '../../HomePage/Footer/Footer';
import IqacNavbar from '../IqacNavbar';
import '../IQAC.css';
import './IqacGallery.css';
import { Modal } from 'react-bootstrap';
import { API_URL, fetchJsonWithFallback, resolveBackendFileUrl } from '../../../config/api';
import SectionLoader from '../../Common/SectionLoader/SectionLoader';

const CATEGORY_ORDER = [
    'Internal Audit',
    'External Audit',
    'OBE Activity',
    'Induction Programme',
    'IQAC Meetings'
];

const IqacGallery = () => {
    const [showModal, setShowModal] = useState(false);
    const [selectedImage, setSelectedImage] = useState(null);
    const [dbImages, setDbImages] = useState([]);
    const [apiBase, setApiBase] = useState(API_URL);
    const [selectedYear, setSelectedYear] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let mounted = true;
        fetchJsonWithFallback('/kec/iqac/gallery?visible_only=true')
            .then(({ data, baseUrl }) => {
                if (!mounted) return;
                if (baseUrl) setApiBase(baseUrl);
                if (Array.isArray(data)) {
                    setDbImages(data);
                }
            })
            .catch(() => {})
            .finally(() => {
                if (mounted) setLoading(false);
            });
        return () => {
            mounted = false;
        };
    }, []);

    // Lock background scroll when lightbox modal is open
    useEffect(() => {
        if (showModal && selectedImage) {
            const originalBodyOverflow = document.body.style.overflow;
            const originalHtmlOverflow = document.documentElement.style.overflow;
            const originalTouchAction = document.body.style.touchAction;

            document.body.style.overflow = 'hidden';
            document.documentElement.style.overflow = 'hidden';
            document.body.style.touchAction = 'none';

            const handleKeyDown = (e) => {
                if (e.key === 'Escape') handleClose();
            };
            window.addEventListener('keydown', handleKeyDown);

            return () => {
                document.body.style.overflow = originalBodyOverflow || '';
                document.documentElement.style.overflow = originalHtmlOverflow || '';
                document.body.style.touchAction = originalTouchAction || '';
                window.removeEventListener('keydown', handleKeyDown);
            };
        }
    }, [showModal, selectedImage]);

    const openImage = (img) => {
        setSelectedImage(img);
        setShowModal(true);
    };

    const handleClose = () => {
        setShowModal(false);
        setSelectedImage(null);
    };

    const getUrl = (fp) => resolveBackendFileUrl(fp, apiBase);

    // Extract ONLY the academic years that admin has selected and posted (visible only)
    const availableYears = useMemo(() => {
        const fromDb = dbImages
            .filter(img => img.file_path && img.file_path.startsWith('/uploads/') && img.is_visible !== false)
            .map(img => img.year)
            .filter(Boolean);
        return Array.from(new Set(fromDb)).sort().reverse();
    }, [dbImages]);

    // Automatically set selectedYear to the year admin selected/posted
    useEffect(() => {
        if (availableYears.length > 0) {
            if (!selectedYear || !availableYears.includes(selectedYear)) {
                setSelectedYear(availableYears[0]);
            }
        }
    }, [availableYears, selectedYear]);

    // Extract ONLY the categories that admin has selected and posted for the chosen year (visible only)
    const availableCategories = useMemo(() => {
        const yearImages = dbImages
            .filter(img => img.file_path && img.file_path.startsWith('/uploads/') && img.is_visible !== false)
            .filter(img => !selectedYear || img.year === selectedYear);
        const cats = yearImages
            .map(img => (!img.category || img.category.toLowerCase() === 'current') ? 'Internal Audit' : img.category)
            .filter(Boolean);
        const unique = Array.from(new Set(cats));
        unique.sort((a, b) => {
            const idxA = CATEGORY_ORDER.indexOf(a);
            const idxB = CATEGORY_ORDER.indexOf(b);
            if (idxA !== -1 && idxB !== -1) return idxA - idxB;
            if (idxA !== -1) return -1;
            if (idxB !== -1) return 1;
            return a.localeCompare(b);
        });
        return unique;
    }, [dbImages, selectedYear]);

    // Automatically set selectedCategory to the first available category
    useEffect(() => {
        if (availableCategories.length > 0) {
            if (!selectedCategory || !availableCategories.includes(selectedCategory)) {
                setSelectedCategory(availableCategories[0]);
            }
        }
    }, [availableCategories, selectedCategory]);

    // Filter uploaded images strictly by the selected year and category (visible only)
    const filteredImages = useMemo(() => {
        return dbImages
            .filter(img => img.file_path && img.file_path.startsWith('/uploads/') && img.is_visible !== false)
            .map(img => ({
                ...img,
                category: (!img.category || img.category.toLowerCase() === 'current') ? 'Internal Audit' : img.category
            }))
            .filter(img => {
                const matchYear = !selectedYear || img.year === selectedYear;
                const matchCat = !selectedCategory || (img.category || '').toLowerCase() === selectedCategory.toLowerCase();
                return matchYear && matchCat;
            });
    }, [dbImages, selectedYear, selectedCategory]);

    return (
        <div className="iqac-wrapper">
            <Navbar />
            <div className="iqac-container container-fluid p-0">
                <IqacNavbar />
                <div className="iqac-content">
                    <h1 className="iqac-section-title">IQAC Gallery</h1>

                    {/* Filter Bar: Academic Year and Category */}
                    <div className="iqac-gallery-filter-bar">
                        {/* Year Selector - only shows year(s) that admin selected and posted */}
                        {availableYears.length > 0 && (
                            <div className="iqac-gallery-year-control">
                                <label className="iqac-filter-label" htmlFor="iqac-year-select">Academic Year:</label>
                                <select
                                    id="iqac-year-select"
                                    value={selectedYear}
                                    onChange={(e) => setSelectedYear(e.target.value)}
                                    className="iqac-year-select"
                                >
                                    {availableYears.map(yr => (
                                        <option key={yr} value={yr}>{yr}</option>
                                    ))}
                                </select>
                            </div>
                        )}

                        {/* Category Tabs - only shows categories posted by admin; no 'All Categories' */}
                        <div className="iqac-gallery-category-tabs">
                            {availableCategories.map(cat => (
                                <button
                                    key={cat}
                                    type="button"
                                    onClick={() => setSelectedCategory(cat)}
                                    className={`iqac-cat-tab ${selectedCategory === cat ? 'active' : ''}`}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Gallery Grid */}
                    {loading ? (
                        <SectionLoader label="Loading gallery photos..." minHeight="220px" />
                    ) : filteredImages.length > 0 ? (
                        <div className="iqac-gallery-grid">
                            {filteredImages.map((img, idx) => (
                                <div key={img.id || idx} className="iqac-gallery-item" onClick={() => openImage(img)}>
                                    <div className="iqac-gallery-image-wrapper">
                                        <img src={getUrl(img.file_path)} alt={img.alt || 'Gallery Image'} loading="lazy" />
                                    </div>
                                    <div className="iqac-gallery-title-bar">
                                        <p title={img.alt || 'Gallery Image'}>{img.alt || 'Gallery Image'}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="iqac-gallery-empty">
                            <p className="text-muted">No images available for the selected Academic Year and Category.</p>
                        </div>
                    )}
                </div>
            </div>

            {/* Lightbox Modal */}
            <Modal show={showModal} onHide={handleClose} size="lg" centered contentClassName="bg-transparent border-0">
                <div style={{ position: 'relative', background: '#0f172a', borderRadius: '20px', overflow: 'hidden', padding: '12px', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.7)' }}>
                    <button
                        onClick={handleClose}
                        style={{
                            position: 'absolute',
                            right: '20px',
                            top: '20px',
                            background: 'rgba(0,0,0,0.7)',
                            color: '#fff',
                            border: '1px solid rgba(255,255,255,0.2)',
                            borderRadius: '50%',
                            width: '36px',
                            height: '36px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                            zIndex: 10000,
                            fontSize: '20px',
                            lineHeight: '1',
                            fontWeight: 'bold',
                            boxShadow: '0 4px 12px rgba(0,0,0,0.4)',
                            transition: 'all 0.2s'
                        }}
                        aria-label="Close"
                    >
                        &times;
                    </button>
                    {selectedImage && (
                        <>
                            <img
                                src={getUrl(selectedImage.file_path || selectedImage.src)}
                                alt={selectedImage.alt || "Full View"}
                                style={{
                                    width: '100%',
                                    display: 'block',
                                    borderRadius: '14px',
                                    maxHeight: '75vh',
                                    objectFit: 'contain',
                                    background: '#000000'
                                }}
                            />
                            <div style={{ padding: '14px 20px 8px 20px', textAlign: 'center', background: '#0f172a' }}>
                                <h5 style={{ margin: 0, fontSize: '0.95rem', fontWeight: '700', color: '#f8fafc', letterSpacing: '0.2px' }}>
                                    {selectedImage.alt || 'Gallery Image'}
                                </h5>
                                {selectedImage.year && (
                                    <div style={{ marginTop: '6px', display: 'flex', justifyContent: 'center' }}>
                                        <span style={{ fontSize: '11px', padding: '3px 10px', background: 'rgba(255,255,255,0.1)', color: '#cbd5e1', borderRadius: '999px', fontWeight: 600 }}>
                                            {selectedImage.year}
                                        </span>
                                    </div>
                                )}
                            </div>
                        </>
                    )}
                </div>
            </Modal>

            <Footer />
        </div>
    );
};

export default IqacGallery;
