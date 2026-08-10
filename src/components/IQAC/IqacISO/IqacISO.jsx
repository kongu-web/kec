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
    const [logPage, setLogPage] = useState(1);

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

    // Filter only visible/active documents uploaded from admin panel (Newest first)
    const visibleDocs = useMemo(() => {
        return dbData.filter(doc => doc.is_active !== false).sort((a, b) => {
            const timeA = a.updated_at ? new Date(a.updated_at).getTime() : 0;
            const timeB = b.updated_at ? new Date(b.updated_at).getTime() : 0;
            if (timeA !== timeB) return timeB - timeA;
            return (b.id || 0) - (a.id || 0);
        });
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
                <div style={{ display: 'flex', flexDirection: 'column', flex: 1, overflow: 'hidden' }}>
                    <span className="file-name" style={{ margin: 0 }}>
                        {doc.title}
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

                    {/* Quality Plans */}
                    <div className="iqac-card">
                        <h2 className="iqac-card-title">Quality Plans</h2>
                        <div className="iqac-card-body">
                            {qualityPlans.length > 0 ? (
                                <div className="file-grid">
                                    {qualityPlans.map((file, index) => renderFileCard(file, index))}
                                </div>
                            ) : (
                                <p className="iqac-text text-muted">No Quality Plans uploaded yet.</p>
                            )}
                        </div>
                    </div>

                    {/* Roles & Responsibilities */}
                    <div className="iqac-card">
                        <h2 className="iqac-card-title">Roles & Responsibilities</h2>
                        <div className="iqac-card-body">
                            {rolesResponsibilities.length > 0 ? (
                                <div className="file-grid">
                                    {rolesResponsibilities.map((file, index) => renderFileCard(file, index))}
                                </div>
                            ) : (
                                <p className="iqac-text text-muted">No Roles & Responsibilities uploaded yet.</p>
                            )}
                        </div>
                    </div>

                    {/* CO-PO Attainment Sheet */}
                    <div className="iqac-card">
                        <h2 className="iqac-card-title">CO-PO Attainment Sheet</h2>
                        <div className="iqac-card-body">
                            {copoAttainment.length > 0 ? (
                                <div className="file-grid">
                                    {copoAttainment.map((file, index) => renderFileCard(file, index))}
                                </div>
                            ) : (
                                <p className="iqac-text text-muted">No CO-PO Attainment files uploaded yet.</p>
                            )}
                        </div>
                    </div>

                    {/* Download PDF Files */}
                    <div className="iqac-card">
                        <h2 className="iqac-card-title">Download PDF Files</h2>
                        <div className="iqac-card-body">
                            {downloadPdf.length > 0 ? (
                                <div className="file-grid">
                                    {downloadPdf.map((file, index) => renderFileCard(file, index))}
                                </div>
                            ) : (
                                <p className="iqac-text text-muted">No PDF files uploaded yet.</p>
                            )}
                        </div>
                    </div>

                    {/* Download DOC Files */}
                    <div className="iqac-card">
                        <h2 className="iqac-card-title">Download DOC Files</h2>
                        <div className="iqac-card-body">
                            {downloadDoc.length > 0 ? (
                                <div className="file-grid">
                                    {downloadDoc.map((file, index) => renderFileCard(file, index))}
                                </div>
                            ) : (
                                <p className="iqac-text text-muted">No DOC files uploaded yet.</p>
                            )}
                        </div>
                    </div>

                    {/* 6th CARD: Uploaded & Replaced Files Log (One By One, 10 per page, Pagination & Date) */}
                    <div className="iqac-card">
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                            <h2 className="iqac-card-title" style={{ display: 'flex', alignItems: 'center', gap: '8px', margin: 0 }}>
                                <i className="fa-solid fa-folder-open" style={{ color: '#2563eb' }}></i>
                                Uploaded & Replaced Files Log
                            </h2>
                            <span style={{ fontSize: '11px', fontWeight: '600', color: '#64748b', background: '#f1f5f9', padding: '4px 10px', borderRadius: '20px' }}>
                                Total: {visibleDocs.length} Files
                            </span>
                        </div>
                        <div className="iqac-card-body">
                            {visibleDocs.length > 0 ? (
                                <>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                        {visibleDocs.slice((logPage - 1) * 10, logPage * 10).map((file, idx) => {
                                            const isDynamic = file.file_path && file.file_path.startsWith('/uploads/');
                                            const url = isDynamic ? `${process.env.REACT_APP_API_URL || ''}${file.file_path}` : file.file_path;
                                            const categoryLabel = file.category === 'quality_plans' ? 'Quality Plan'
                                                : file.category === 'roles_responsibilities' ? 'Roles & Responsibilities'
                                                : file.category === 'copo_attainment' ? 'CO-PO Attainment'
                                                : file.category === 'download_doc' ? 'DOC File' : 'PDF File';
                                            const isPdf = (file.file_path || '').toLowerCase().endsWith('.pdf');

                                            return (
                                                <a key={idx} href={url} target="_blank" rel="noopener noreferrer" className="iqac-log-row-item">
                                                    <div className="iqac-log-row-left">
                                                        <div style={{ width: '36px', height: '36px', borderRadius: '8px', background: isPdf ? '#fef2f2' : '#eff6ff', color: isPdf ? '#ef4444' : '#2563eb', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                                            <i className={isPdf ? "fa-regular fa-file-pdf" : "fa-regular fa-file-word"}></i>
                                                        </div>
                                                        <div style={{ display: 'flex', flexDirection: 'column', minWidth: 0, flex: 1, alignItems: 'flex-start', textAlign: 'left' }}>
                                                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
                                                                <span className="iqac-log-title">{file.title}</span>
                                                                {file.is_new && <span className="iso-new-badge">NEW</span>}
                                                            </div>
                                                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap', marginTop: '3px' }}>
                                                                <span style={{ background: '#e2e8f0', color: '#334155', padding: '1px 6px', borderRadius: '4px', fontWeight: '600', fontSize: '11px' }}>{categoryLabel}</span>
                                                                <span style={{ fontSize: '11px', color: '#64748b' }}>
                                                                    {file.uploaded_by ? `Uploaded by ${file.uploaded_by}` : 'Uploaded by Admin'}
                                                                </span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="iqac-log-row-right">
                                                        <span style={{ fontSize: '11px', fontWeight: '600', color: '#64748b', background: '#ffffff', border: '1px solid #cbd5e1', padding: '4px 10px', borderRadius: '8px' }}>
                                                            <i className="fa-regular fa-calendar-days me-1" style={{ color: '#2563eb' }}></i>
                                                            {file.created_date || '10 Aug 2026'}
                                                        </span>
                                                        <i className="fa-solid fa-download download-icon" style={{ color: '#94a3b8', fontSize: '14px' }}></i>
                                                    </div>
                                                </a>
                                            );
                                        })}
                                    </div>

                                    {/* Always Visible Pagination Controls */}
                                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', marginTop: '1.25rem', paddingTop: '1rem', borderTop: '1px solid #f1f5f9' }}>
                                        <button
                                            onClick={() => setLogPage(p => Math.max(p - 1, 1))}
                                            disabled={logPage === 1}
                                            style={{ padding: '6px 14px', borderRadius: '8px', border: '1px solid #cbd5e1', background: logPage === 1 ? '#f1f5f9' : '#ffffff', color: logPage === 1 ? '#94a3b8' : '#1e293b', fontWeight: '600', fontSize: '12px', cursor: logPage === 1 ? 'not-allowed' : 'pointer' }}
                                        >
                                            Previous
                                        </button>
                                        <span style={{ fontSize: '12px', fontWeight: '700', color: '#475569' }}>
                                            Page {logPage} of {Math.ceil(visibleDocs.length / 10) || 1}
                                        </span>
                                        <button
                                            onClick={() => setLogPage(p => Math.min(p + 1, Math.ceil(visibleDocs.length / 10) || 1))}
                                            disabled={logPage >= (Math.ceil(visibleDocs.length / 10) || 1)}
                                            style={{ padding: '6px 14px', borderRadius: '8px', border: '1px solid #cbd5e1', background: logPage >= (Math.ceil(visibleDocs.length / 10) || 1) ? '#f1f5f9' : '#ffffff', color: logPage >= (Math.ceil(visibleDocs.length / 10) || 1) ? '#94a3b8' : '#1e293b', fontWeight: '600', fontSize: '12px', cursor: logPage >= (Math.ceil(visibleDocs.length / 10) || 1) ? 'not-allowed' : 'pointer' }}
                                        >
                                            Next
                                        </button>
                                    </div>
                                </>
                            ) : (
                                <p className="iqac-text text-muted">No uploaded or replaced files logged yet.</p>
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
