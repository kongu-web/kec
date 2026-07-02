import React, { useState, useEffect } from "react";
import Navbar from '../../HomePage/navbar/Navbar';
import Footer from '../../HomePage/Footer/Footer';
import IqacNavbar from '../IqacNavbar';
import '../IQAC.css';
import './IqacNaac.css';

const IqacNaac = () => {
    const [naacFiles, setNaacFiles] = useState([]);

    useEffect(() => {
        const api_url = process.env.REACT_APP_API_URL || '';
        fetch(`${api_url}/kec/naac`)
            .then(res => {
                if (!res.ok) throw new Error("Failed to fetch NAAC documents");
                return res.json();
            })
            .then(data => {
                if (Array.isArray(data)) {
                    setNaacFiles(data);
                }
            })
            .catch(err => {
                console.error("Error fetching NAAC documents", err);
            });
    }, []);

    const certificates = naacFiles.filter(doc => doc.category === 'certificates');
    const ssr = naacFiles.filter(doc => doc.category === 'ssr');
    const aqar = naacFiles.filter(doc => doc.category === 'aqar');

    const renderFileCard = (doc, index) => {
        const downloadUrl = doc.file_path.startsWith('http')
            ? doc.file_path
            : `${process.env.REACT_APP_API_URL || ''}${doc.file_path}`;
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
                <span className="file-name">{doc.title}</span>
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
