import React, { useState, useEffect } from 'react';
import Navbar from '../../HomePage/navbar/Navbar';
import Footer from '../../HomePage/Footer/Footer';
import IqacNavbar from '../IqacNavbar';
import { iqacData } from '../iqacData';
import '../IQAC.css';
import './IqacGallery.css';
import { Modal } from 'react-bootstrap';

const API_URL = ((typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')) ? 'http://localhost:8000' : (process.env.REACT_APP_API_URL || 'https://api.kongu.edu'));

const API = process.env.REACT_APP_API_URL || API_URL;

const IqacGallery = () => {
    const [showModal, setShowModal] = useState(false);
    const [selectedImage, setSelectedImage] = useState(null);
    const [dbImages, setDbImages] = useState([]);

    useEffect(() => {
        fetch(`${API}/kec/iqac/gallery`)
            .then(r => r.json())
            .then(data => {
                if (Array.isArray(data)) {
                    setDbImages(data);
                }
            })
            .catch(() => {});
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

    const getUrl = (fp) => {
        if (!fp) return '';
        if (fp.startsWith('/uploads/')) return `${API}${fp}`;
        return fp;
    };

    // Only show dynamic admin uploaded images from DB
    const uploadedImages = dbImages
        .filter(img => img.file_path && img.file_path.startsWith('/uploads/'))
        .map(img => ({ src: img.file_path, alt: img.alt }));

    const mergedImages = uploadedImages;

    return (
        <div className="iqac-wrapper">
            <Navbar />
            <div className="iqac-container container-fluid p-0">
                <IqacNavbar />
                <div className="iqac-content">
                    <h1 className="iqac-section-title">Gallery</h1>

                    {/* Single combined images list */}
                    {mergedImages.length > 0 ? (
                        <div className="iqac-gallery-grid">
                            {mergedImages.map((img, idx) => (
                                <div key={idx} className="iqac-gallery-item" onClick={() => openImage(img)}>
                                    <div className="iqac-gallery-image-wrapper">
                                        <img src={getUrl(img.src)} alt={img.alt || 'Gallery Image'} loading="lazy" />
                                    </div>
                                    <div className="iqac-gallery-title-bar">
                                        <p title={img.alt || 'Gallery Image'}>{img.alt || 'Gallery Image'}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="text-muted mt-3">No images available at the moment.</p>
                    )}
                </div>
            </div>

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
                                src={getUrl(selectedImage.src)}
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
