import React, { useState, useEffect, useMemo } from 'react';
import Navbar from '../../HomePage/navbar/Navbar';
import Footer from '../../HomePage/Footer/Footer';
import IqacNavbar from '../IqacNavbar';
import '../IQAC.css';
import './IqacISO.css';

const API_URL = process.env.REACT_APP_API_URL || (typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') ? 'http://localhost:8000' : 'https://api.kongu.edu');

const IqacISO = () => {
    const [dbData, setDbData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const api_url = process.env.REACT_APP_API_URL || '';
        fetch(`${api_url}/kec/iso`)
            .then(res => {
                if (!res.ok) throw new Error("Failed to fetch ISO documents");
                return res.json();
            })
            .then(data => {
                if (Array.isArray(data)) {
                    setDbData(data);
                }
            })
            .catch(err => {
                console.error("Error fetching ISO documents", err);
            })
            .finally(() => {
                setLoading(false);
            });
    }, []);

    // Filter only visible/active documents uploaded from admin panel
    const visibleDocs = useMemo(() => {
        return dbData.filter(doc => doc.is_active !== false);
    }, [dbData]);

    const getCategoryDocs = (categoryKey) => {
        return visibleDocs.filter(doc => {
            const cat = doc.category || 'quality_plans';
            if (categoryKey === 'download_pdf' && cat === 'download_files') return true;
            return cat === categoryKey;
        });
    };

    const qualityPlans = getCategoryDocs('quality_plans');
    const rolesResponsibilities = getCategoryDocs('roles_responsibilities');
    const copoAttainment = getCategoryDocs('copo_attainment');
    const downloadPdf = getCategoryDocs('download_pdf');
    const downloadDoc = getCategoryDocs('download_doc');

    const renderFileCard = (doc, index) => {
        const isDynamic = doc.file_path && doc.file_path.startsWith('/uploads/');
        const downloadUrl = isDynamic ? `${process.env.REACT_APP_API_URL || ''}${doc.file_path}` : doc.file_path;
        const isPdf = (doc.file_path || '').toLowerCase().endsWith('.pdf');

        return (
            <a
                key={doc.id || index}
                href={downloadUrl}
                className="file-card"
                target="_blank"
                rel="noopener noreferrer"
            >
                <div className="file-icon-wrapper">
                    <i className={isPdf ? "fa-regular fa-file-pdf" : "fa-regular fa-file-word"}></i>
                </div>
                <span className="file-name">
                    {doc.title}
                    {doc.is_new && <span className="iso-new-badge">NEW</span>}
                </span>
                <i className="fa-solid fa-download download-icon"></i>
            </a>
        );
    };

    const totalUploadedCount = visibleDocs.length;

    return (
        <div className="iqac-wrapper">
            <Navbar />
            <div className="iqac-container container-fluid p-0">
                <IqacNavbar />
                <div className="iqac-content fade-in-up">
                    <h1 className="iqac-section-title">International Organization for Standardization (ISO 9001)</h1>

                    <div className="iqac-card">
                        <h2 className="iqac-card-title">ISO @ KEC</h2>
                        <div className="iqac-card-body">
                            <p className="alignment-justify iqac-text">
                                Kongu Engineering College is certified by ISO in accordance with ISO 9001:1993 from 1999, subsequently by ISO 9001:2000, and currently by ISO 9001:2015 in 2020, and recertified in 2023 for the scope of Curriculum Development and Conducting Undergraduate, Post Graduate, and Research Programmes in Engineering, Applied Sciences, and Management.
                            </p>
                        </div>
                    </div>

                    {/* Show Admin Uploaded Documents Only */}
                    {totalUploadedCount === 0 && !loading && (
                        <div className="iqac-card text-center py-5">
                            <div className="iqac-card-body">
                                <p className="iqac-text text-muted">No documents have been uploaded from the admin panel yet.</p>
                            </div>
                        </div>
                    )}

                    {/* Quality Plans */}
                    {qualityPlans.length > 0 && (
                        <div className="iqac-card">
                            <h2 className="iqac-card-title">Quality Plans</h2>
                            <div className="iqac-card-body">
                                <div className="file-grid">
                                    {qualityPlans.map((file, index) => renderFileCard(file, index))}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Roles & Responsibilities */}
                    {rolesResponsibilities.length > 0 && (
                        <div className="iqac-card">
                            <h2 className="iqac-card-title">Roles & Responsibilities</h2>
                            <div className="iqac-card-body">
                                <div className="file-grid">
                                    {rolesResponsibilities.map((file, index) => renderFileCard(file, index))}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* CO-PO Attainment Sheet */}
                    {copoAttainment.length > 0 && (
                        <div className="iqac-card">
                            <h2 className="iqac-card-title">CO-PO Attainment Sheet</h2>
                            <div className="iqac-card-body">
                                <div className="file-grid">
                                    {copoAttainment.map((file, index) => renderFileCard(file, index))}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Download PDF Files */}
                    {downloadPdf.length > 0 && (
                        <div className="iqac-card">
                            <h2 className="iqac-card-title">Download PDF Files</h2>
                            <div className="iqac-card-body">
                                <div className="file-grid">
                                    {downloadPdf.map((file, index) => renderFileCard(file, index))}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Download DOC Files */}
                    {downloadDoc.length > 0 && (
                        <div className="iqac-card">
                            <h2 className="iqac-card-title">Download DOC Files</h2>
                            <div className="iqac-card-body">
                                <div className="file-grid">
                                    {downloadDoc.map((file, index) => renderFileCard(file, index))}
                                </div>
                            </div>
                        </div>
                    )}

                </div>
            </div>
            <Footer />
        </div>
    );
};
export default IqacISO;
