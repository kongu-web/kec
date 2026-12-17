import React, { useEffect, useState } from 'react';
import Navbar from '../../HomePage/navbar/Navbar';
import Footer from '../../HomePage/Footer/Footer';
import IqacNavbar from '../IqacNavbar';
import { API_URL, fetchJsonWithFallback, resolveBackendFileUrl } from '../../../config/api';
import SectionLoader from '../../Common/SectionLoader/SectionLoader';
import '../IQAC.css';
import './IqacAudit.css';

const cleanTitle = (str) => (str || '').replace(/\.pdf$/i, '').replace(/\.doc$/i, '').replace(/\.docx$/i, '').trim();

const FileCard = ({ file, apiBase }) => {
    return (
        <a
            href={resolveBackendFileUrl(file.file_path || file.path, apiBase)}
            className="file-card"
            target="_blank"
            rel="noopener noreferrer"
        >
            <div className="file-icon-wrapper">
                <i className="fa-regular fa-file-pdf"></i>
            </div>
            <span className="file-name">{cleanTitle(file.title || file.name)}</span>
            <i className="fa-solid fa-download download-icon"></i>
        </a>
    );
};

const IqacAudit = () => {
    const [uploaded, setUploaded] = useState({ audit_details: [], action_taken: [], audit_reports: [] });
    const [apiBase, setApiBase] = useState(API_URL);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let mounted = true;
        fetchJsonWithFallback('/kec/iqac/audit')
            .then(({ data, baseUrl }) => {
                if (!mounted) return;
                if (baseUrl) setApiBase(baseUrl);
                const grouped = { audit_details: [], action_taken: [], audit_reports: [] };
                if (Array.isArray(data)) {
                    data.forEach(doc => {
                        const cat = doc.doc_type || 'audit_details';
                        if (grouped[cat]) {
                            grouped[cat].push(doc);
                        }
                    });
                }
                setUploaded(grouped);
            })
            .catch(() => {})
            .finally(() => {
                if (mounted) setLoading(false);
            });
        return () => {
            mounted = false;
        };
    }, []);

    return (
        <div className="iqac-wrapper">
            <Navbar />
            <div className="iqac-container container-fluid p-0">
                <IqacNavbar />
                <div className="iqac-content">
                    <h1 className="iqac-section-title">Audits</h1>
                    <div className="iqac-card">
                        <h2 className="iqac-card-title">Overview</h2>
                        <div className="iqac-card-body">
                            <p className="alignment-justify iqac-text">
                                Audits are systematic and independent examinations conducted to assess the accuracy, compliance, and efficiency of an organization's operations. The audit process typically includes planning, data collection, testing, and reporting, culminating in an audit report that highlights findings, recommendations, and areas for improvement. By identifying discrepancies, inefficiencies, or non-compliance issues, audits help organizations enhance their internal controls, optimize operations, and build stakeholder trust.
                            </p>
                            <p className="alignment-justify iqac-text">
                                In Kongu Engineering College, the IQAC is responsible for conducting audits at various levels to ensure quality. Every year IQAC and academic audit is conducted at three levels, First is department level once in every Semester. Second is inter department level audit once in every year and third by external member every year.
                            </p>
                        </div>
                    </div>

                    {/* Audit Details */}
                    <div className="iqac-card">
                        <h2 className="iqac-card-title">Audit Details</h2>
                        <div className="iqac-card-body">
                            {loading ? (
                                <SectionLoader label="Loading audit details..." />
                            ) : uploaded.audit_details.length > 0 ? (
                                <div className="file-grid mb-5">
                                    {uploaded.audit_details.map((file, idx) => (
                                        <FileCard key={file.id || idx} file={file} apiBase={apiBase} />
                                    ))}
                                </div>
                            ) : (
                                <p className="iqac-text text-muted" style={{ margin: 0 }}>No documents available.</p>
                            )}
                        </div>
                    </div>

                    <div className="row">
                        <div className="col-md-6">
                            <div className="iqac-card">
                                <h2 className="iqac-card-title">Action Taken Reports</h2>
                                <div className="iqac-card-body">
                                    {loading ? (
                                        <SectionLoader label="Loading action taken reports..." />
                                    ) : uploaded.action_taken.length > 0 ? (
                                        <div className="file-grid" style={{ gridTemplateColumns: '1fr' }}>
                                            {uploaded.action_taken.map((file, idx) => (
                                                <FileCard key={file.id || idx} file={file} apiBase={apiBase} />
                                            ))}
                                        </div>
                                    ) : (
                                        <p className="iqac-text text-muted" style={{ margin: 0 }}>No documents available.</p>
                                    )}
                                </div>
                            </div>
                        </div>
                        <div className="col-md-6">
                            <div className="iqac-card">
                                <h2 className="iqac-card-title">Audit Reports</h2>
                                <div className="iqac-card-body">
                                    {loading ? (
                                        <SectionLoader label="Loading audit reports..." />
                                    ) : uploaded.audit_reports.length > 0 ? (
                                        <div className="file-grid" style={{ gridTemplateColumns: '1fr' }}>
                                            {uploaded.audit_reports.map((file, idx) => (
                                                <FileCard key={file.id || idx} file={file} apiBase={apiBase} />
                                            ))}
                                        </div>
                                    ) : (
                                        <p className="iqac-text text-muted" style={{ margin: 0 }}>No documents available.</p>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default IqacAudit;
