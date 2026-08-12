import React, { useState, useEffect, useMemo } from 'react';
import Navbar from '../../HomePage/navbar/Navbar';
import Footer from '../../HomePage/Footer/Footer';
import IqacNavbar from '../IqacNavbar';
import '../IQAC.css';
import './IqacISO.css';

const API_URL = process.env.REACT_APP_API_URL || (typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') ? 'http://localhost:8000' : 'https://kecbackend.navaneeth.space');

const staticCertificates = [
    { title: "Cycle 3 Certificate 30.05.2026.pdf", file_path: "/files/iqac/ISO/Cycle 3 Certificate 30.05.2026.pdf", created_date: "30.05.2026" },
    { title: "Cycle 2 Certificate 10.03.2023.pdf", file_path: "/files/iqac/ISO/Cycle 2 Certificate 10.03.2023.pdf", created_date: "10.03.2023" },
    { title: "Cycle 1 Certificate 05.03.2020.pdf", file_path: "/files/iqac/ISO/Cycle 1 Certificate 05.03.2020.pdf", created_date: "05.03.2020" }
];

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

    // Filter active documents, excluding ISO 9001 downloads categories
    const visibleDocs = useMemo(() => {
        const iso9001Cats = ['quality_plans', 'roles_responsibilities', 'copo_attainment', 'download_pdf', 'download_doc', 'download_files'];
        return dbData
            .filter(doc => doc.is_active !== false)
            .filter(doc => !iso9001Cats.includes((doc.category || '').toLowerCase().trim()))
            .sort((a, b) => {
                const timeA = a.updated_at ? new Date(a.updated_at).getTime() : 0;
                const timeB = b.updated_at ? new Date(b.updated_at).getTime() : 0;
                if (timeA !== timeB) return timeB - timeA;
                return (b.id || 0) - (a.id || 0);
            });
    }, [dbData]);

    // Combine DB certificates with static default certificates
    const certificates = useMemo(() => {
        const dbTitles = new Set(visibleDocs.map(d => (d.title || '').toLowerCase().trim()));
        const remainingStatic = staticCertificates.filter(st => !dbTitles.has(st.title.toLowerCase().trim()));
        return [...visibleDocs, ...remainingStatic];
    }, [visibleDocs]);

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
                <div style={{ display: 'flex', flexDirection: 'column', flex: 1, overflow: 'hidden' }}>
                    <span className="file-name" style={{ margin: 0 }}>
                        {(doc.title || '').replace(/\.pdf$/i, '').replace(/\.doc$/i, '').replace(/\.docx$/i, '').trim()}
                        {doc.is_updated && <span className="iso-updated-badge ms-1">UPDATED</span>}
                        {doc.is_new && <span className="iso-new-badge ms-1">NEW</span>}
                    </span>
                    {doc.uploaded_by && <small style={{ fontSize: '10px', color: '#94a3b8', marginTop: '2px' }}>{doc.is_updated ? 'Updated by ' : 'by '}{doc.uploaded_by}</small>}
                </div>
                <i className="fa-solid fa-download download-icon"></i>
            </a>
        );
    };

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

                    {/* Certificates & Downloads */}
                    <div className="iqac-card">
                        <h2 className="iqac-card-title">Certificates &amp; Downloads</h2>
                        <div className="iqac-card-body">
                            {certificates.length > 0 ? (
                                <div className="file-grid">
                                    {certificates.map((file, index) => renderFileCard(file, index))}
                                </div>
                            ) : (
                                <p className="iqac-text text-muted">No ISO certificates uploaded yet.</p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default IqacISO;
