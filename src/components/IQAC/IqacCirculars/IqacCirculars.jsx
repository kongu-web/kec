import React, { useState, useEffect, useMemo } from 'react';
import Navbar from '../../HomePage/navbar/Navbar';
import Footer from '../../HomePage/Footer/Footer';
import IqacNavbar from '../IqacNavbar';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronDown, faChevronUp } from '@fortawesome/free-solid-svg-icons';
import { API_URL, fetchJsonWithFallback, resolveBackendFileUrl } from '../../../config/api';
import SectionLoader from '../../Common/SectionLoader/SectionLoader';
import '../IQAC.css';
import './IqacCirculars.css';

function inferAcademicYear(dateStr) {
    if (!dateStr) return '2026-2027';
    const m = dateStr.match(/(\d{4})[-/](\d{1,2})/);
    if (m) {
        const y = parseInt(m[1], 10);
        const mth = parseInt(m[2], 10);
        return mth >= 6 ? `${y}-${y + 1}` : `${y - 1}-${y}`;
    }
    const m2 = dateStr.match(/(\d{4})/);
    if (m2) {
        const y = parseInt(m2[1], 10);
        return `${y - 1}-${y}`;
    }
    return '2026-2027';
}

const IqacCirculars = () => {
    const [isArchiveOpen, setIsArchiveOpen] = useState(false);
    const [uploaded, setUploaded] = useState([]);
    const [apiBase, setApiBase] = useState(API_URL);
    const [selectedYear, setSelectedYear] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let mounted = true;
        fetchJsonWithFallback('/kec/iqac/circulars')
            .then(({ data, baseUrl }) => {
                if (!mounted) return;
                if (baseUrl) setApiBase(baseUrl);
                if (Array.isArray(data)) {
                    // Only show files uploaded by admin (/uploads/...)
                    setUploaded(data.filter(d => d.file_path && d.file_path.startsWith('/uploads/')));
                }
            })
            .catch(() => {})
            .finally(() => {
                if (mounted) setLoading(false);
            });
        return () => {
            mounted = false;
        };
    }, []);

    // Extract ONLY the academic years from admin-uploaded files
    const availableYears = useMemo(() => {
        const years = uploaded
            .map(d => d.academic_year || inferAcademicYear(d.date))
            .filter(Boolean);
        return Array.from(new Set(years)).sort().reverse();
    }, [uploaded]);

    // Automatically set selectedYear to the latest available year
    useEffect(() => {
        if (availableYears.length > 0) {
            if (!selectedYear || !availableYears.includes(selectedYear)) {
                setSelectedYear(availableYears[0]);
            }
        } else {
            setSelectedYear('');
        }
    }, [availableYears, selectedYear]);

    const toggleArchive = () => {
        setIsArchiveOpen(!isArchiveOpen);
    };

    const getUrl = (fp) => resolveBackendFileUrl(fp, apiBase);

    // Filter recent circulars for the selected academic year
    const recentFiles = useMemo(() => {
        return uploaded.filter(d => {
            const yr = d.academic_year || inferAcademicYear(d.date);
            const isRecent = (d.category || 'recent') === 'recent';
            return isRecent && (!selectedYear || yr === selectedYear);
        });
    }, [uploaded, selectedYear]);

    // Filter archived circulars for the selected academic year
    const archivedFiles = useMemo(() => {
        return uploaded.filter(d => {
            const yr = d.academic_year || inferAcademicYear(d.date);
            const isArchived = d.category === 'archived';
            return isArchived && (!selectedYear || yr === selectedYear);
        });
    }, [uploaded, selectedYear]);

    return (
        <div className="iqac-wrapper">
            <Navbar />
            <div className="iqac-container container-fluid p-0">
                <IqacNavbar />

                <div className="iqac-content">
                    <div className="iqac-circulars-header-bar">
                        <h1 className="iqac-section-title">Circulars</h1>

                        {/* Academic Year Dropdown */}
                        {availableYears.length > 0 && (
                            <div className="iqac-circulars-year-control">
                                <label className="iqac-filter-label" htmlFor="iqac-year-select">Academic Year:</label>
                                <select
                                    id="iqac-year-select"
                                    value={selectedYear}
                                    onChange={(e) => setSelectedYear(e.target.value)}
                                    className="iqac-year-select"
                                >
                                    {availableYears.map(yr => (
                                        <option key={yr} value={yr}>{yr}</option>
                                    ))}
                                </select>
                            </div>
                        )}
                    </div>

                    {/* Recent Circulars */}
                    <div className="iqac-card">
                        <h2 className="iqac-card-title">Recent Circulars</h2>
                        <div className="iqac-card-body">
                            {loading ? (
                                <SectionLoader label="Loading circulars..." />
                            ) : recentFiles.length > 0 ? (
                                <div className="file-grid">
                                    {recentFiles.map((file, idx) => (
                                        <a
                                            key={file.id || idx}
                                            href={getUrl(file.file_path)}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="file-card"
                                        >
                                            <div className="file-icon-wrapper">
                                                <i className="fa-regular fa-file-pdf"></i>
                                            </div>
                                            <div className="file-info" style={{ flexGrow: 1, minWidth: 0 }}>
                                                <div className="file-name" style={{ marginBottom: '2px' }}>{file.title}</div>
                                                {file.date && <div className="text-muted small">{file.date}</div>}
                                            </div>
                                            <i className="fa-solid fa-download download-icon"></i>
                                        </a>
                                    ))}
                                </div>
                            ) : (
                                <p className="iqac-text text-muted">
                                    {selectedYear
                                        ? `No recent circulars for Academic Year ${selectedYear}.`
                                        : 'No recent circulars uploaded yet.'}
                                </p>
                            )}
                        </div>
                    </div>

                    {/* Archived Circulars */}
                    <div className="iqac-card">
                        <div
                            className="iqac-card-title d-flex justify-content-between align-items-center"
                            style={{ cursor: 'pointer' }}
                            onClick={toggleArchive}
                        >
                            <span>
                                Archived Circulars
                                {archivedFiles.length > 0 && (
                                    <span className="iqac-year-count ms-2">({archivedFiles.length})</span>
                                )}
                            </span>
                            <FontAwesomeIcon icon={isArchiveOpen ? faChevronUp : faChevronDown} />
                        </div>
                        {isArchiveOpen && (
                            <div className="iqac-card-body">
                                {loading ? (
                                    <SectionLoader label="Loading archived circulars..." />
                                ) : archivedFiles.length > 0 ? (
                                    <div className="file-grid">
                                        {archivedFiles.map((file, idx) => (
                                            <a
                                                key={file.id || idx}
                                                href={getUrl(file.file_path)}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="file-card"
                                            >
                                                <div className="file-icon-wrapper">
                                                    <i className="fa-regular fa-file-pdf"></i>
                                                </div>
                                                <div className="file-info" style={{ flexGrow: 1, minWidth: 0 }}>
                                                    <div className="file-name" style={{ marginBottom: '2px' }}>{file.title}</div>
                                                    {file.date && <div className="text-muted small">{file.date}</div>}
                                                </div>
                                                <i className="fa-solid fa-download download-icon"></i>
                                            </a>
                                        ))}
                                    </div>
                                ) : (
                                    <p className="iqac-text text-muted">
                                        {selectedYear
                                            ? `No archived circulars for Academic Year ${selectedYear}.`
                                            : 'No archived circulars uploaded yet.'}
                                    </p>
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
