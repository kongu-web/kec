import React, { useEffect, useState } from 'react';
import Navbar from '../../HomePage/navbar/Navbar';
import Footer from '../../HomePage/Footer/Footer';
import IqacNavbar from '../IqacNavbar';
import { iqacData } from '../iqacData';
import '../IQAC.css';
import './IqacBestPractices.css';

const API_URL = process.env.REACT_APP_API_URL || (typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') ? 'http://localhost:8000' : 'https://kecbackend.navaneeth.space');

const API = process.env.REACT_APP_API_URL || API_URL;

const IqacBestPractices = () => {
    const [uploaded, setUploaded] = useState([]);

    useEffect(() => {
        fetch(`${API}/kec/iqac/best-practices`)
            .then(r => r.json())
            .then(data => {
                if (Array.isArray(data)) {
                    setUploaded(data.filter(d => d.file_path && d.file_path.startsWith('/uploads/')));
                }
            })
            .catch(() => {});
    }, []);

    const getUrl = (fp) => {
        if (!fp) return '#';
        if (fp.startsWith('/uploads/')) return `${API}${fp}`;
        return fp;
    };

    // Newly uploaded files appear first, then static files below
    const allFiles = [
        ...uploaded.map(d => ({ name: d.title, path: d.file_path })),
        ...iqacData.bestPractices
    ];

    return (
        <div className="iqac-wrapper">
            <Navbar />
            <div className="iqac-container container-fluid p-0">
                <IqacNavbar />
                <div className="iqac-content">
                    <h1 className="iqac-section-title">Best Practices</h1>
                    <div className="iqac-card">
                        <h2 className="iqac-card-title">Overview</h2>
                        <div className="iqac-card-body">
                            <p className="alignment-justify iqac-text">
                                In pursuit of academic excellence and fostering a positive learning environment, it is essential for our educational community to adhere to establishing the best practices. These practices are designed to support effective teaching, enhance student learning, and promote a culture of continuous improvement and sustainable development.
                            </p>
                        </div>
                    </div>

                    <div className="iqac-card">
                        <h2 className="iqac-card-title">Best Practice Documents</h2>
                        <div className="iqac-card-body">
                            <div className="file-grid">
                                {allFiles.map((file, idx) => (
                                    <a
                                        key={idx}
                                        href={getUrl(file.path)}
                                        className="file-card"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        <div className="file-icon-wrapper">
                                            <i className="fa-regular fa-file-pdf"></i>
                                        </div>
                                        <span className="file-name">{(file.name || '').replace(/\.pdf$/i, '').replace(/\.doc$/i, '').replace(/\.docx$/i, '').trim()}</span>
                                        <i className="fa-solid fa-download download-icon"></i>
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default IqacBestPractices;
