import React, { useState, useEffect, useMemo } from "react";
import Navbar from '../../HomePage/navbar/Navbar';
import Footer from '../../HomePage/Footer/Footer';
import IqacNavbar from '../IqacNavbar';
import '../IQAC.css';
import './IqacNaac.css';

const API_URL = ((typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')) ? 'http://localhost:8000' : (process.env.REACT_APP_API_URL || 'https://api.kongu.edu'));

const IqacNaac = () => {
    const [dbData, setDbData] = useState([]);

    useEffect(() => {
        fetch(`${API_URL}/kec/naac`)
            .then(res => {
                if (!res.ok) throw new Error("Failed to fetch NAAC documents");
                return res.json();
            })
            .then(data => {
                if (Array.isArray(data)) {
                    setDbData(data);
                }
            })
            .catch(err => {
                console.error("Error fetching NAAC documents", err);
            });
    }, []);

    const certificates = useMemo(() => {
        return dbData.filter(doc => doc.category?.toLowerCase().trim() === 'certificates');
    }, [dbData]);

    const ssr = useMemo(() => {
        return dbData.filter(doc => doc.category?.toLowerCase().trim() === 'ssr');
    }, [dbData]);

    const aqar = useMemo(() => {
        return dbData.filter(doc => doc.category?.toLowerCase().trim() === 'aqar').sort((a, b) => {
            const yearA = (a.title || a.file_path || '').match(/20\d{2}/);
            const yearB = (b.title || b.file_path || '').match(/20\d{2}/);
            const numA = yearA ? parseInt(yearA[0]) : 0;
            const numB = yearB ? parseInt(yearB[0]) : 0;
            return numB - numA;
        });
    }, [dbData]);

    const renderFileCard = (doc, index) => {
        const isDynamic = doc.file_path.startsWith('/uploads/');
        const downloadUrl = isDynamic
            ? `${API_URL}${doc.file_path}`
            : doc.file_path;
        const cleanTitle = (doc.title || '').replace(/\s+AQAR$/i, '');
        return (
            <a
                key={index}
                href={downloadUrl}
                className="file-card"
                target="_blank"
                rel="noopener noreferrer"
            >
                <div className="file-icon-wrapper">
                    <i className="fa-regular fa-file-pdf"></i>
                </div>
                <span className="file-name">{cleanTitle}</span>
                <i className="fa-solid fa-download download-icon"></i>
            </a>
        );
    };

    return (
        <div className="iqac-wrapper">
            <Navbar />
            <div className="iqac-container container-fluid p-0">
                <IqacNavbar />
                <div className="iqac-content">
                    <h1 className="iqac-section-title">National Assessment and Accreditation Council (NAAC)</h1>

                    <div className="iqac-card">
                        <h2 className="iqac-card-title">NAAC @ KEC</h2>
                        <div className="iqac-card-body">
                            <p className="alignment-justify iqac-text">
                                Kongu Engineering College first underwent NAAC assessment in 2016, where it received an ‘A’ grade. With a commitment to continuous improvement, the college achieved the highest grade of ‘A++’ in its second cycle, valid for the years 2023-2028.
                            </p>
                        </div>
                    </div>

                    <div className="iqac-card">
                        <h2 className="iqac-card-title">NAAC Certificate</h2>
                        <div className="iqac-card-body">
                            {certificates.length > 0 ? (
                                <div className="file-grid">
                                    {certificates.map((file, index) => renderFileCard(file, index))}
                                </div>
                            ) : (
                                <p className="iqac-text text-muted">No NAAC certificates uploaded yet.</p>
                            )}
                        </div>
                    </div>

                    <div className="iqac-card">
                        <h2 className="iqac-card-title">SSR</h2>
                        <div className="iqac-card-body">
                            {ssr.length > 0 ? (
                                <div className="file-grid">
                                    {ssr.map((file, index) => renderFileCard(file, index))}
                                </div>
                            ) : (
                                <p className="iqac-text text-muted">No SSR documents uploaded yet.</p>
                            )}
                        </div>
                    </div>

                    <div className="iqac-card">
                        <h2 className="iqac-card-title">AQAR</h2>
                        <div className="iqac-card-body">
                            {aqar.length > 0 ? (
                                <div className="file-grid">
                                    {aqar.map((file, index) => renderFileCard(file, index))}
                                </div>
                            ) : (
                                <p className="iqac-text text-muted">No AQAR documents uploaded yet.</p>
                            )}
                        </div>
                    </div>

                </div>
            </div>
            <Footer />
        </div>
    );
};
export default IqacNaac;
