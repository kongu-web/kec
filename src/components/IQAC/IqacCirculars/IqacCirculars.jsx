import React, { useState, useEffect } from 'react';
import Navbar from '../../HomePage/navbar/Navbar';
import Footer from '../../HomePage/Footer/Footer';
import IqacNavbar from '../IqacNavbar';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronDown, faChevronUp } from '@fortawesome/free-solid-svg-icons';
import '../IQAC.css';
import './IqacCirculars.css';

const API_URL = ((typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')) ? 'http://localhost:8000' : (process.env.REACT_APP_API_URL || 'https://api.kongu.edu'));

const API = process.env.REACT_APP_API_URL || API_URL;

const IqacCirculars = () => {
    const [isArchiveOpen, setIsArchiveOpen] = useState(false);
    const [uploaded, setUploaded] = useState([]);

    useEffect(() => {
        fetch(`${API}/kec/iqac/circulars`)
            .then(r => r.json())
            .then(data => {
                if (Array.isArray(data)) {
                    setUploaded(data.filter(d => d.file_path && d.file_path.startsWith('/uploads/')));
                }
            })
            .catch(() => {});
    }, []);

    const toggleArchive = () => {
        setIsArchiveOpen(!isArchiveOpen);
    };

    const getUrl = (fp) => {
        if (!fp) return '#';
        if (fp.startsWith('/uploads/')) return `${API}${fp}`;
        return fp;
    };

    // Filter uploaded documents by category
    const uploadedRecent = uploaded.filter(d => d.category === 'recent');
    const uploadedArchived = uploaded.filter(d => d.category === 'archived');

    // Only manually uploaded files
    const mergedRecent = uploadedRecent.map(d => ({ name: d.title, path: d.file_path, date: d.date }));
    const mergedArchived = uploadedArchived.map(d => ({ name: d.title, path: d.file_path, date: d.date }));

    return (
        <div className="iqac-wrapper">
            <Navbar />
            <div className="iqac-container container-fluid p-0">
                <IqacNavbar />

                <div className="iqac-content">
                    <h1 className="iqac-section-title">Circulars</h1>

                    <div className="iqac-card">
                        <h2 className="iqac-card-title">Recent Circulars</h2>
                        <div className="iqac-card-body">
                            {mergedRecent.length > 0 ? (
                                <div className="file-grid">
                                    {mergedRecent.map((file, idx) => (
                                        <a
                                            key={idx}
                                            href={getUrl(file.path)}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="file-card"
                                        >
                                            <div className="file-icon-wrapper">
                                                <i className="fa-regular fa-file-pdf"></i>
                                            </div>
                                            <div className="file-info" style={{ flexGrow: 1, minWidth: 0 }}>
                                                <div className="file-name" style={{ marginBottom: '2px' }}>{file.name}</div>
                                                {file.date && <div className="text-muted small">{file.date}</div>}
                                            </div>
                                            <i className="fa-solid fa-download download-icon"></i>
                                        </a>
                                    ))}
                                </div>
                            ) : (
                                <p className="iqac-text text-muted">No recent circulars uploaded yet.</p>
                            )}
                        </div>
                    </div>

                    <div className="iqac-card">
                        <div
                            className="iqac-card-title d-flex justify-content-between align-items-center"
                            style={{ cursor: 'pointer' }}
                            onClick={toggleArchive}
                        >
                            <span>Archived Circulars</span>
                            <FontAwesomeIcon icon={isArchiveOpen ? faChevronUp : faChevronDown} />
                        </div>
                        {isArchiveOpen && (
                            <div className="iqac-card-body">
                                {mergedArchived.length > 0 ? (
                                    <div className="file-grid">
                                        {mergedArchived.map((file, idx) => (
                                            <a
                                                key={idx}
                                                href={getUrl(file.path)}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="file-card"
                                            >
                                                <div className="file-icon-wrapper">
                                                    <i className="fa-regular fa-file-pdf"></i>
                                                </div>
                                                <div className="file-info" style={{ flexGrow: 1, minWidth: 0 }}>
                                                    <div className="file-name" style={{ marginBottom: '2px' }}>{file.name}</div>
                                                    {file.date && <div className="text-muted small">{file.date}</div>}
                                                </div>
                                                <i className="fa-solid fa-download download-icon"></i>
                                            </a>
                                        ))}
                                    </div>
                                ) : (
                                    <p className="iqac-text text-muted">No archived circulars uploaded yet.</p>
                                )}
                            </div>
                        )}
                    </div>

                </div>
            </div>
            <Footer />
        </div>
    );
};

export default IqacCirculars;
