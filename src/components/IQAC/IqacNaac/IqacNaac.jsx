import React, { useState, useEffect, useMemo } from "react";
import Navbar from '../../HomePage/navbar/Navbar';
import Footer from '../../HomePage/Footer/Footer';
import IqacNavbar from '../IqacNavbar';
import { API_URL, fetchJsonWithFallback, resolveBackendFileUrl } from '../../../config/api';
import SectionLoader from '../../Common/SectionLoader/SectionLoader';
import '../IQAC.css';
import './IqacNaac.css';

const IqacNaac = () => {
    const [dbData, setDbData] = useState([]);
    const [apiBase, setApiBase] = useState(API_URL);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let mounted = true;
        fetchJsonWithFallback('/kec/naac')
            .then(({ data, baseUrl }) => {
                if (!mounted) return;
                if (baseUrl) setApiBase(baseUrl);
                if (Array.isArray(data)) {
                    setDbData(data);
                }
            })
            .catch(err => {
                console.error("Error fetching NAAC documents", err);
            })
            .finally(() => {
                if (mounted) setLoading(false);
            });
        return () => {
            mounted = false;
        };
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
        const downloadUrl = resolveBackendFileUrl(doc.file_path, apiBase);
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
                            {loading ? (
                                <SectionLoader label="Loading NAAC certificate..." />
                            ) : certificates.length > 0 ? (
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
                            {loading ? (
                                <SectionLoader label="Loading SSR documents..." />
                            ) : ssr.length > 0 ? (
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
                            {loading ? (
                                <SectionLoader label="Loading AQAR documents..." />
                            ) : aqar.length > 0 ? (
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
