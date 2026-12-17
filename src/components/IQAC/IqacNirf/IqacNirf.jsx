import React, { useState, useEffect } from "react";
import Navbar from '../../HomePage/navbar/Navbar';
import Footer from '../../HomePage/Footer/Footer';
import IqacNavbar from '../IqacNavbar';
import { API_URL, fetchJsonWithFallback, resolveBackendFileUrl } from '../../../config/api';
import SectionLoader from '../../Common/SectionLoader/SectionLoader';
import '../IQAC.css';
import './IqacNirf.css';

const IqacNirf = () => {
    const [dbData, setDbData] = useState([]);
    const [apiBase, setApiBase] = useState(API_URL);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let mounted = true;
        fetchJsonWithFallback('/kec/nirf')
            .then(({ data, baseUrl }) => {
                if (!mounted) return;
                if (baseUrl) setApiBase(baseUrl);
                if (Array.isArray(data)) {
                    setDbData(data);
                }
            })
            .catch(err => {
                console.error("Error fetching NIRF documents", err);
            })
            .finally(() => {
                if (mounted) setLoading(false);
            });
        return () => {
            mounted = false;
        };
    }, []);

    const getFileUrl = (path) => resolveBackendFileUrl(path, apiBase);

    const certificates = React.useMemo(() => {
        return dbData
            .filter(doc => (doc.category || '').toLowerCase().trim() === 'certificates')
            .map(doc => ({
                displayName: doc.title,
                file: getFileUrl(doc.file_path)
            }));
    }, [dbData, apiBase]);

    const reports = React.useMemo(() => {
        return dbData
            .filter(doc => (doc.category || '').toLowerCase().trim() === 'reports')
            .map(doc => ({
                displayName: doc.title,
                file: getFileUrl(doc.file_path)
            }));
    }, [dbData, apiBase]);

    return (
        <div className="iqac-wrapper">
            <Navbar />
            <div className="iqac-container container-fluid p-0">
                <IqacNavbar />
                <div className="iqac-content">
                    <h1 className="iqac-section-title">National Institutional Ranking Framework (NIRF)</h1>

                    {/* Ranking @ KEC */}
                    <div className="iqac-card">
                        <h2 className="iqac-card-title">Ranking @ KEC</h2>
                        <div className="iqac-card-body">
                            <p className="alignment-justify iqac-text">
                                National Institutional Ranking Framework (NIRF) is an initiative by the Government of India, introduced in 2015, to evaluate and rank higher education institutions across the country. Developed by the Ministry of Education, NIRF aims to provide a transparent and comprehensive assessment of institutions based on standardized criteria.
                            </p>
                            <p className="alignment-justify iqac-text mt-3">
                                Kongu Engineering College is continuously participating in NIRF ranking from its inception in the year 2015, for the year 2023 Kongu Engineering is ranked in the Band of 101 to 150 in the Engineering Category and in the Band of 51 to 100 in the Innovation Category. Additionally, KEC has secured top positions in several rankings conducted by various organizations and magazines like, Careers 360, Business world etc.
                            </p>
                        </div>
                    </div>

                    {/* NIRF Certificates - PDF Downloads */}
                    <div className="iqac-card">
                        <h2 className="iqac-card-title">NIRF Certificates</h2>
                        <div className="iqac-card-body">
                            {loading ? (
                                <SectionLoader label="Loading NIRF certificates..." />
                            ) : certificates.length > 0 ? (
                                <div className="file-grid">
                                    {certificates.map((pdf, index) => (
                                        <a
                                            key={index}
                                            href={pdf.file}
                                            className="file-card"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            <div className="file-icon-wrapper">
                                                <i className="fa-regular fa-file-pdf"></i>
                                            </div>
                                            <span className="file-name">{pdf.displayName}</span>
                                            <i className="fa-solid fa-download download-icon"></i>
                                        </a>
                                    ))}
                                </div>
                            ) : (
                                <p className="iqac-text text-muted">No NIRF certificates uploaded yet.</p>
                            )}
                        </div>
                    </div>

                    {/* NIRF Reports - PDF Downloads */}
                    <div className="iqac-card">
                        <h2 className="iqac-card-title">NIRF Reports</h2>
                        <div className="iqac-card-body">
                            {loading ? (
                                <SectionLoader label="Loading NIRF reports..." />
                            ) : reports.length > 0 ? (
                                <div className="file-grid">
                                    {reports.map((pdf, index) => (
                                        <a
                                            key={index}
                                            href={pdf.file}
                                            className="file-card"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            <div className="file-icon-wrapper">
                                                <i className="fa-regular fa-file-pdf"></i>
                                            </div>
                                            <span className="file-name">{pdf.displayName}</span>
                                            <i className="fa-solid fa-download download-icon"></i>
                                        </a>
                                    ))}
                                </div>
                            ) : (
                                <p className="iqac-text text-muted">No NIRF reports uploaded yet.</p>
                            )}
                        </div>
                    </div>

                </div>
            </div>
            <Footer />
        </div>
    );
};
export default IqacNirf;
