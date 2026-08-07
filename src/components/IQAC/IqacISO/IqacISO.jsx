import React, { useState, useEffect } from 'react';
import Navbar from '../../HomePage/navbar/Navbar';
import Footer from '../../HomePage/Footer/Footer';
import IqacNavbar from '../IqacNavbar';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFilePdf } from '@fortawesome/free-solid-svg-icons';
import { iqacData } from '../iqacData';
import '../IQAC.css';
import './IqacISO.css';

const API_URL = process.env.REACT_APP_API_URL || (typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') ? 'http://localhost:8000' : 'https://api.kongu.edu');

const IqacISO = () => {
    const [dbData, setDbData] = useState([]);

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
            });
    }, []);

    const files = React.useMemo(() => {
        const dynamicFiles = dbData.map(doc => ({
            name: doc.title,
            path: doc.file_path.startsWith('/uploads/')
                ? `${process.env.REACT_APP_API_URL || ''}${doc.file_path}`
                : doc.file_path
        }));
        return dynamicFiles.length > 0 ? dynamicFiles : iqacData.iso;
    }, [dbData]);

    return (
        <div className="iqac-wrapper">
            <Navbar />
            <div className="iqac-container container-fluid p-0">
                <IqacNavbar />
                <div className="iqac-content fade-in-up">
                    <h1 className="iqac-section-title">International Organization for Standardization (ISO)</h1>

                    <div className="iqac-card">
                        <h2 className="iqac-card-title">ISO @ KEC</h2>
                        <div className="iqac-card-body">
                            <p className="alignment-justify iqac-text">
                                Kongu Engineering College is certified by ISO in accordance with ISO 9001:1993 from 1999, subsequently by ISO 9001:2000, and currently by ISO 9001:2015 in 2020, and recertified in 2023 for the scope of Curriculum Development and Conducting Undergraduate, Post Graduate, and Research Programmes in Engineering, Applied Sciences, and Management.
                            </p>
                        </div>
                    </div>

                    <div className="iqac-card">
                        <h2 className="iqac-card-title">Certificates & Downloads</h2>
                        <div className="iqac-card-body">
                            <div className="file-grid">
                                {files.map((file, index) => (
                                    <a
                                        key={index}
                                        href={file.path}
                                        className="file-card"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        <div className="file-icon-wrapper">
                                            <i className="fa-regular fa-file-pdf"></i>
                                        </div>
                                        <span className="file-name">{file.name}</span>
                                        <i className="fa-solid fa-download download-icon"></i>
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
};
export default IqacISO;
