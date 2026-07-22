import React, { useEffect, useState } from 'react';
import Navbar from '../../HomePage/navbar/Navbar';
import Footer from '../../HomePage/Footer/Footer';
import IqacNavbar from '../IqacNavbar';
import { iqacData } from '../iqacData';
import '../IQAC.css';
import './IqacAudit.css';

const API_URL = process.env.REACT_APP_API_URL || (typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') ? 'http://localhost:8000' : 'https://admin-backend-5wj7.onrender.com');

const API = process.env.REACT_APP_API_URL || API_URL;

const FileCard = ({ file }) => {
    const getUrl = (fp) => {
        if (!fp) return '#';
        if (fp.startsWith('/uploads/')) return `${API}${fp}`;
        return fp;
    };
    return (
        <a
            href={getUrl(file.file_path || file.path)}
            className="file-card"
            target="_blank"
            rel="noopener noreferrer"
        >
            <div className="file-icon-wrapper">
                <i className="fa-regular fa-file-pdf"></i>
            </div>
            <span className="file-name">{file.title || file.name}</span>
            <i className="fa-solid fa-download download-icon"></i>
        </a>
    );
};

const IqacAudit = () => {
    const [uploaded, setUploaded] = useState({ audit_details: [], action_taken: [], audit_reports: [] });

    useEffect(() => {
        fetch(`${API}/kec/iqac/audit`)
            .then(r => r.json())
            .then(data => {
                const grouped = { audit_details: [], action_taken: [], audit_reports: [] };
                if (Array.isArray(data)) {
                    data.forEach(doc => {
                        if (doc.file_path && doc.file_path.startsWith('/uploads/') && grouped[doc.doc_type]) {
                            grouped[doc.doc_type].push(doc);
                        }
                    });
                }
                setUploaded(grouped);
            })
            .catch(() => {});
    }, []);

    // Always show static files + newly uploaded files combined (uploaded first)
    const auditDetails = [
        ...uploaded.audit_details,
        ...iqacData.audit.files.map(f => ({ title: f.name, file_path: f.path }))
    ];

    const actionTaken = [
        ...uploaded.action_taken,
        ...iqacData.audit.actionTaken.map(f => ({ title: f.name, file_path: f.path }))
    ];

    const auditReports = [
        ...uploaded.audit_reports,
        ...iqacData.audit.reports.map(f => ({ title: f.name, file_path: f.path }))
    ];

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

                    <div className="iqac-card">
                        <h2 className="iqac-card-title">Audit Details</h2>
                        <div className="iqac-card-body">
                            <div className="file-grid mb-5">
                                {auditDetails.map((file, idx) => (
                                    <FileCard key={file.id || idx} file={file} />
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="row">
                        <div className="col-md-6">
                            <div className="iqac-card">
                                <h2 className="iqac-card-title">Action Taken Reports</h2>
                                <div className="iqac-card-body">
                                    <div className="file-grid" style={{ gridTemplateColumns: '1fr' }}>
                                        {actionTaken.map((file, idx) => (
                                            <FileCard key={file.id || idx} file={file} />
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-6">
                            <div className="iqac-card">
                                <h2 className="iqac-card-title">Audit Reports</h2>
                                <div className="iqac-card-body">
                                    <div className="file-grid" style={{ gridTemplateColumns: '1fr' }}>
                                        {auditReports.map((file, idx) => (
                                            <FileCard key={file.id || idx} file={file} />
                                        ))}
                                    </div>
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
