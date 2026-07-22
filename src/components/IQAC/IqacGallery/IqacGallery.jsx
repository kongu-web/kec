import React, { useState, useEffect } from 'react';
import Navbar from '../../HomePage/navbar/Navbar';
import Footer from '../../HomePage/Footer/Footer';
import IqacNavbar from '../IqacNavbar';
import { iqacData } from '../iqacData';
import '../IQAC.css';
import './IqacGallery.css';
import { Modal } from 'react-bootstrap';

const API_URL = process.env.REACT_APP_API_URL || (typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') ? 'http://localhost:8000' : 'https://admin-backend-5wj7.onrender.com');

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

    const openImage = (src) => {
        setSelectedImage(src);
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

    // Filter uploaded db images (categories are ignored, so merge all of them)
    const uploadedImages = dbImages
        .filter(img => img.file_path && img.file_path.startsWith('/uploads/'))
        .map(img => ({ src: img.file_path, alt: img.alt }));

    // Safely retrieve and combine all static gallery images (current + archived)
    const staticCurrent = iqacData.gallery?.current || [];
    const staticArchived = iqacData.gallery?.archived || [];
    const staticImages = [...staticCurrent, ...staticArchived];

    // Merge: Newly uploaded images first, then static ones below
    const mergedImages = [...uploadedImages, ...staticImages];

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
                                <div key={idx} className="iqac-gallery-item" onClick={() => openImage(getUrl(img.src))}>
                                    <img src={getUrl(img.src)} alt={img.alt || 'Gallery Image'} loading="lazy" />
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="text-muted mt-3">No images available at the moment.</p>
                    )}
                </div>
            </div>

            <Modal show={showModal} onHide={handleClose} size="lg" centered contentClassName="bg-transparent border-0">
                <div style={{ position: 'relative' }}>
                    <button
                        onClick={handleClose}
                        style={{
                            position: 'absolute',
                            right: '15px',
                            top: '15px',
                            background: 'rgba(0,0,0,0.6)',
                            color: '#fff',
                            border: 'none',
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
                            boxShadow: '0 2px 10px rgba(0,0,0,0.2)',
                            transition: 'all 0.2s'
                        }}
                        aria-label="Close"
                    >
                        &times;
                    </button>
                    {selectedImage && (
                        <img
                            src={selectedImage}
                            alt="Full View"
                            style={{
                                width: '100%',
                                display: 'block',
                                borderRadius: '12px',
                                boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
                                maxHeight: '85vh',
                                objectFit: 'contain',
                                background: '#000'
                            }}
                        />
                    )}
                </div>
            </Modal>

            <Footer />
        </div>
    );
};

export default IqacGallery;
