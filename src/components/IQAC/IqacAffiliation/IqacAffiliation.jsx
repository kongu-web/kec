import React, { useState, useEffect } from 'react';
import Navbar from '../../HomePage/navbar/Navbar';
import Footer from '../../HomePage/Footer/Footer';
import IqacNavbar from '../IqacNavbar';
import '../IQAC.css';
import './IqacAffiliation.css';

const API_URL = ((typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')) ? 'http://localhost:8000' : (process.env.REACT_APP_API_URL || 'https://api.kongu.edu'));

const getFileUrl = (path) => {
    if (!path) return '#';
    if (path.startsWith('http://') || path.startsWith('https://')) return path;
    const cleanPath = path.startsWith('/') ? path : `/${path}`;
    return `${API_URL}${cleanPath}`;
};

const IqacAffiliation = () => {
    const [activeMainTab, setActiveMainTab] = useState('autonomous');
    const [activeSubTab, setActiveSubTab] = useState('ENG');
    const [dbData, setDbData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch(`${API_URL}/kec/affiliation-approvals`)
            .then(res => {
                if (!res.ok) throw new Error("Failed to fetch affiliation documents");
                return res.json();
            })
            .then(data => {
                if (Array.isArray(data)) {
                    setDbData(data);
                }
            })
            .catch(err => {
                console.error("Error fetching affiliation documents", err);
            })
            .finally(() => {
                setLoading(false);
            });
    }, []);

    const renderAicteTable = (categoryKey, subTabLabel) => {
        const rows = dbData.filter(doc => doc.category === categoryKey).sort((a, b) => (a.id || 0) - (b.id || 0));
        let counter = 0;

        return (
            <div className="full_page">
                <h4 className="heading">AICTE Approvals for {subTabLabel}</h4>
                <div className="table-responsive wide-table">
                    <table className="table">
                        <thead>
                            <tr>
                                <th className="text-center">Sl. No.</th>
                                <th className="text-center">Name of the Course</th>
                                <th className="text-center">Sanctioned Intake</th>
                                <th className="text-center">AICTE Approval No. with Date</th>
                                <th className="text-center">Date of AICTE approval</th>
                                <th className="text-center">Period of Approval</th>
                            </tr>
                        </thead>
                        <tbody>
                            {rows.length === 0 ? (
                                <tr>
                                    <td colSpan="6" className="text-center py-4 text-muted" style={{ padding: '2rem 1rem', color: '#6b7280' }}>
                                        No AICTE approval documents uploaded yet.
                                    </td>
                                </tr>
                            ) : (
                                rows.map((row, idx) => {
                                    const courseText = (row.course_name || row.title || '').trim() || '-';
                                    const courses = courseText.split('\n');
                                    const intakeText = (row.intake || '').trim() || '-';
                                    const intakes = intakeText.split('\n');
                                    const approvalNum = (row.approval_number || row.title || '').trim() || 'View Approval';
                                    const approvalDate = (row.approval_date || '').trim() || '-';
                                    const periodText = (row.period || '').trim() || '-';
                                    const rowCount = Math.max(courses.length, intakes.length, 1);

                                    return (
                                        <React.Fragment key={row.id || `row-${idx}`}>
                                            {Array.from({ length: rowCount }).map((_, subIdx) => {
                                                const isFirst = subIdx === 0;
                                                return (
                                                    <tr key={`row-${idx}-${subIdx}`}>
                                                        {isFirst ? (
                                                            <>
                                                                <td className="text-center">{String(++counter).padStart(2, "0")}.</td>
                                                                <td>{courses[subIdx] || ''}</td>
                                                                <td className="text-center">{intakes[subIdx] || ''}</td>
                                                                <td rowSpan={rowCount}>
                                                                    <a
                                                                        href={getFileUrl(row.file_path)}
                                                                        target="_blank"
                                                                        rel="noreferrer"
                                                                    >
                                                                        {approvalNum}
                                                                    </a>
                                                                </td>
                                                                <td className="text-center" rowSpan={rowCount}>{approvalDate}</td>
                                                                <td className="text-center" rowSpan={rowCount}>{periodText}</td>
                                                            </>
                                                        ) : (
                                                            <>
                                                                <td className="text-center"></td>
                                                                <td>{courses[subIdx] || ''}</td>
                                                                <td className="text-center">{intakes[subIdx] || ''}</td>
                                                            </>
                                                        )}
                                                    </tr>
                                                );
                                            })}
                                        </React.Fragment>
                                    );
                                })
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        );
    };

    const renderContent = () => {
        if (loading) {
            return (
                <div className="tab-content outer-tab-content active fade-in" style={{ padding: '3rem 1rem', textAlign: 'center' }}>
                    <p style={{ color: '#6b7280' }}>Loading documents...</p>
                </div>
            );
        }

        if (activeMainTab === 'autonomous') {
            const dbAutonomous = dbData.filter(doc => doc.category === 'autonomous').sort((a, b) => (a.id || 0) - (b.id || 0));
            return (
                <div className="tab-content outer-tab-content active fade-in">
                    <h4 className="heading">Autonomous</h4>
                    {dbAutonomous.length === 0 ? (
                        <div className="p-4 text-center text-muted" style={{ padding: '2rem 1rem', color: '#6b7280' }}>
                            <p>No Autonomous affiliation documents uploaded yet.</p>
                        </div>
                    ) : (
                        <div className="clean-file-list">
                            {dbAutonomous.map((file, idx) => (
                                <div key={file.id || `auto-${idx}`} className="clean-file-item">
                                    <span className="file-name-text">{file.title}</span>
                                    <a
                                        href={getFileUrl(file.file_path)}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="text-download-link"
                                    >
                                        Download
                                    </a>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            );
        } else if (activeMainTab === 'au') {
            const dbAu = dbData.filter(doc => doc.category === 'au').sort((a, b) => (a.id || 0) - (b.id || 0));
            const dbAuPermanent = dbData.filter(doc => doc.category === 'au_permanent').sort((a, b) => (a.id || 0) - (b.id || 0));
            let auCounter = 0;
            let auPermCounter = 0;

            return (
                <div className="tab-content outer-tab-content active fade-in">
                    <h4 className="heading">Anna University Affiliation</h4>
                    <h5> Affiliation Orders: </h5>
                    <div className="table-responsive">
                        <table className="table table-stripped">
                            <thead>
                                <tr>
                                    <th style={{ width: '10%' }} className="text-center">Sl.No.</th>
                                    <th style={{ width: '90%' }} className="text-left">Particulars</th>
                                </tr>
                            </thead>
                            <tbody>
                                {dbAu.length === 0 ? (
                                    <tr>
                                        <td colSpan="2" className="text-center py-3 text-muted" style={{ color: '#6b7280' }}>
                                            No affiliation orders uploaded yet.
                                        </td>
                                    </tr>
                                ) : (
                                    dbAu.map((file, idx) => (
                                        <tr key={file.id || `au-${idx}`}>
                                            <td className="text-center">{++auCounter}</td>
                                            <td className="text-left">
                                                <a
                                                    href={getFileUrl(file.file_path)}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                >
                                                    {file.title}
                                                </a>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>

                    <h5 style={{ marginTop: '2rem' }}> Permanent Affiliation Orders: </h5>
                    <div className="table-responsive">
                        <table className="table table-stripped">
                            <thead>
                                <tr>
                                    <th style={{ width: '10%' }} className="text-center">Sl.No.</th>
                                    <th style={{ width: '90%' }} className="text-left">Particulars</th>
                                </tr>
                            </thead>
                            <tbody>
                                {dbAuPermanent.length === 0 ? (
                                    <tr>
                                        <td colSpan="2" className="text-center py-3 text-muted" style={{ color: '#6b7280' }}>
                                            No permanent affiliation orders uploaded yet.
                                        </td>
                                    </tr>
                                ) : (
                                    dbAuPermanent.map((file, idx) => (
                                        <tr key={file.id || `au-perm-${idx}`}>
                                            <td className="text-center">{++auPermCounter}</td>
                                            <td className="text-left">
                                                <a
                                                    href={getFileUrl(file.file_path)}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                >
                                                    {file.title}
                                                </a>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            );
        } else if (activeMainTab === 'aicte') {
            return (
                <div className="tab-content outer-tab-content active fade-in">
                    <h3 className="iqac-tab-heading">AICTE Approvals</h3>

                    {/* Inner Tabs for AICTE */}
                    <div className="tab-nav inner-tab-nav">
                        <button
                            className={`tab-link ${activeSubTab === 'ENG' ? 'active' : ''}`}
                            onClick={() => setActiveSubTab('ENG')}
                        >
                            E&T
                        </button>
                        <button
                            className={`tab-link ${activeSubTab === 'MBA' ? 'active' : ''}`}
                            onClick={() => setActiveSubTab('MBA')}
                        >
                            MBA
                        </button>
                        <button
                            className={`tab-link ${activeSubTab === 'MCA' ? 'active' : ''}`}
                            onClick={() => setActiveSubTab('MCA')}
                        >
                            MCA
                        </button>
                    </div>

                    {/* Inner Content */}
                    <div className="fade-in">
                        {activeSubTab === 'ENG' && renderAicteTable('aicte_eng', 'Engineering and Technology')}
                        {activeSubTab === 'MBA' && renderAicteTable('aicte_mba', 'MBA')}
                        {activeSubTab === 'MCA' && renderAicteTable('aicte_mca', 'MCA')}
                    </div>
                </div>
            );
        }
        return null;
    };

    return (
        <div className="iqac-wrapper">
            <Navbar />
            <div className="iqac-container container-fluid p-0">
                <IqacNavbar />
                <div className="iqac-content fade-in-up">
                    <h1 className="iqac-section-title text-center">Affiliation and Approvals</h1>
                    <div className="iqac-title-divider"></div>

                    <div className="iqac-card overview-card no-border shadow-none">
                        <div className="iqac-card-body p-0">
                            <p className="alignment-justify iqac-text">
                                Affiliation under a university is a formal process through which academic institutions gain recognition and accreditation to offer programs and confer degrees that are officially validated by the university. This affiliation ensures that the educational standards and quality of the affiliated institutions align with the university's guidelines and regulations. Kongu Engineering College was established in the year 1984, approved by AICTE, New Delhi, and affiliated with Anna University, Chennai. Initially, it was affiliated with Bharathiar University up to 2000. Subsequently, it was affiliated with Anna University from 2001. The college was granted autonomous status from 2007 by UGC.
                            </p>
                        </div>
                    </div>

                    <div className="iqac-card affiliation-tabs-card">
                        <div className="iqac-card-body p-4">
                            {/* Main Tabs Navigation */}
                            <div className="tab-nav outer-tab-nav">
                                <button
                                    className={`tab-link ${activeMainTab === 'autonomous' ? 'active' : ''}`}
                                    onClick={() => setActiveMainTab('autonomous')}
                                >
                                    Autonomous
                                </button>
                                <button
                                    className={`tab-link ${activeMainTab === 'au' ? 'active' : ''}`}
                                    onClick={() => setActiveMainTab('au')}
                                >
                                    AU Affiliation
                                </button>
                                <button
                                    className={`tab-link ${activeMainTab === 'aicte' ? 'active' : ''}`}
                                    onClick={() => setActiveMainTab('aicte')}
                                >
                                    AICTE
                                </button>
                            </div>

                            {/* Main Tabs Content */}
                            <div className="tab-render-area">
                                {renderContent()}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default IqacAffiliation;
