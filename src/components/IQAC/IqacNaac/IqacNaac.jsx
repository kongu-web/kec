import React, { useState, useEffect } from "react";
import Navbar from '../../HomePage/navbar/Navbar';
import Footer from '../../HomePage/Footer/Footer';
import IqacNavbar from '../IqacNavbar';
import '../IQAC.css';
import './IqacNaac.css';

const API_URL = process.env.REACT_APP_API_URL || (typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') ? 'http://localhost:8000' : 'https://kecbackend.navaneeth.space');

const IqacNaac = () => {
    const [dbData, setDbData] = useState([]);

    useEffect(() => {
        const api_url = process.env.REACT_APP_API_URL || '';
        fetch(`${api_url}/kec/naac`)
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

    const staticCertificates = [
        { title: "Certificate-Cycle-2 2022", file_path: "/files/iqac/naac/NAAC Certificate/Certificate-Cycle-2 2022.pdf" },
        { title: "Certificate Cycle-1 2016", file_path: "/files/iqac/naac/NAAC Certificate/Certificate Cycle-1 2016.pdf" }
    ];

    const staticSsr = [
        { title: "Cycle 2", file_path: "/files/iqac/naac/NAAC SSR/Cycle 2.pdf" }
    ];

    const staticAqar = [
        { title: "2023-2024", file_path: "/files/iqac/naac/AQAR/2023-2024.pdf" },
        { title: "2022-2023", file_path: "/files/iqac/naac/AQAR/2022-2023.pdf" },
        { title: "2021-2022", file_path: "/files/iqac/naac/AQAR/2021-2022.pdf" },
        { title: "2020-2021", file_path: "/files/iqac/naac/AQAR/2020-2021.pdf" },
        { title: "2019-2020", file_path: "/files/iqac/naac/AQAR/2019-2020.pdf" },
        { title: "2018-2019", file_path: "/files/iqac/naac/AQAR/2018-2019.pdf" },
        { title: "2017-2018", file_path: "/files/iqac/naac/AQAR/2017-2018.pdf" },
        { title: "2016-2017", file_path: "/files/iqac/naac/AQAR/2016-2017.pdf" },
        { title: "2015-2016", file_path: "/files/iqac/naac/AQAR/2015-2016.pdf" }
    ];

    const getDocSignature = (doc) => {
        if (!doc) return '';
        const title = (doc.title || '').toLowerCase().replace(/aqar/gi, '').replace(/[\s\-_]/g, '');
        const filename = (doc.file_path || '').split('/').pop().toLowerCase().replace(/aqar/gi, '').replace(/[\s\-_]/g, '');
        const combined = title + ' ' + filename;

        const yearMatch = combined.match(/20\d{2}[-_\s]?(?:20)?\d{2}/);
        if (yearMatch) return yearMatch[0].replace(/[\s\-_]/g, '');

        const cycleMatch = combined.match(/cycle\d+/);
        if (cycleMatch) return cycleMatch[0];

        return title || filename.replace(/\.[^/.]+$/, '');
    };

    const deduplicateDocs = (list) => {
        return list.filter((doc, index, self) => {
            const sig = getDocSignature(doc);
            return index === self.findIndex(t => getDocSignature(t) === sig);
        });
    };

    const dbCertificates = dbData.filter(doc => doc.category?.toLowerCase().trim() === 'certificates');
    const rawCertificates = dbCertificates.length > 0 ? dbCertificates : staticCertificates;
    const certificates = deduplicateDocs(rawCertificates);

    const dbSsr = dbData.filter(doc => doc.category?.toLowerCase().trim() === 'ssr');
    const rawSsr = dbSsr.length > 0 ? dbSsr : staticSsr;
    const ssr = deduplicateDocs(rawSsr);

    const dbAqar = dbData.filter(doc => doc.category?.toLowerCase().trim() === 'aqar');
    const rawAqar = dbAqar.length > 0 ? dbAqar : staticAqar;
    const aqar = deduplicateDocs(rawAqar).sort((a, b) => {
        const yearA = (a.title || a.file_path || '').match(/20\d{2}/);
        const yearB = (b.title || b.file_path || '').match(/20\d{2}/);
        const numA = yearA ? parseInt(yearA[0]) : 0;
        const numB = yearB ? parseInt(yearB[0]) : 0;
        return numB - numA;
    });

    const renderFileCard = (doc, index) => {
        const isDynamic = doc.file_path.startsWith('/uploads/');
        const downloadUrl = isDynamic
            ? `${process.env.REACT_APP_API_URL || ''}${doc.file_path}`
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
                            <div className="file-grid">
                                {certificates.map((file, index) => renderFileCard(file, index))}
                            </div>
                        </div>
                    </div>

                    <div className="iqac-card">
                        <h2 className="iqac-card-title">SSR</h2>
                        <div className="iqac-card-body">
                            <div className="file-grid">
                                {ssr.map((file, index) => renderFileCard(file, index))}
                            </div>
                        </div>
                    </div>

                    <div className="iqac-card">
                        <h2 className="iqac-card-title">AQAR</h2>
                        <div className="iqac-card-body">
                            <div className="file-grid">
                                {aqar.map((file, index) => renderFileCard(file, index))}
                            </div>
                        </div>
                    </div>

                </div>
            </div>
            <Footer />
        </div>
    );
};
export default IqacNaac;
