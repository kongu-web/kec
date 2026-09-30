import React, { useEffect, useState } from 'react';
import Navbar from '../../HomePage/navbar/Navbar';
import Footer from '../../HomePage/Footer/Footer';
import IqacNavbar from '../IqacNavbar';
import '../IQAC.css';
import './IqacMeetings.css';

const API_URL = ((typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')) ? 'http://localhost:8000' : (process.env.REACT_APP_API_URL || 'https://api.kongu.edu'));

const API = process.env.REACT_APP_API_URL || API_URL;

const IqacMeetings = () => {
    const [meetings, setMeetings] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch(`${API}/kec/iqac/mom`)
            .then(r => r.json())
            .then(data => {
                if (Array.isArray(data)) {
                    setMeetings(data.filter(d => d.file_path && d.file_path.startsWith('/uploads/')));
                } else {
                    setMeetings([]);
                }
            })
            .catch(() => setMeetings([]))
            .finally(() => setLoading(false));
    }, []);

    const getFileUrl = (filePath) => {
        if (!filePath) return '#';
        if (filePath.startsWith('/uploads/')) return `${API}${filePath}`;
        return filePath;
    };

    return (
        <div className="iqac-wrapper">
            <Navbar />
            <div className="iqac-container container-fluid p-0">
                <IqacNavbar />
                <div className="iqac-content">
                    <h1 className="iqac-section-title">Meetings &amp; Minutes</h1>
                    <div className="iqac-card">
                        <h2 className="iqac-card-title">About Meetings</h2>
                        <div className="iqac-card-body">
                            <p className="alignment-justify iqac-text">
                                Meetings are essential components of effective administration, serving as platforms for decision-making, coordination, and strategic planning within organizations. Conducting these meetings with clarity and structure is crucial for achieving productive outcomes and ensuring that all participants are aligned with organizational goals. Properly conducted administrative meetings facilitate the efficient exchange of information, foster collaborative problem-solving, and support the implementation of policies and initiatives.
                            </p>
                            <p className="alignment-justify iqac-text">
                                In Kongu Engineering College, the IQAC Core Committee meets at least twice a year. Internal IQAC meetings with the department coordinators occur every six months, and IQAC members meet as and when required.
                            </p>
                        </div>
                    </div>

                    <div className="iqac-card">
                        <h2 className="iqac-card-title">Minutes of Meetings</h2>
                        <div className="iqac-card-body">
                            {loading ? (
                                <div style={{ textAlign: 'center', padding: '2rem', color: '#666' }}>Loading...</div>
                            ) : meetings.length === 0 ? (
                                <div style={{ textAlign: 'center', padding: '2rem', color: '#666' }}>No documents available.</div>
                            ) : (
                                <div className="file-grid">
                                    {meetings.map((file) => (
                                        <a
                                            key={file.id}
                                            href={getFileUrl(file.file_path)}
                                            className="file-card"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            <div className="file-icon-wrapper">
                                                <i className="fa-regular fa-file-pdf"></i>
                                            </div>
                                            <span className="file-name">{(file.title || '').replace(/\.pdf$/i, '').replace(/\.doc$/i, '').replace(/\.docx$/i, '').trim()}</span>
                                            <i className="fa-solid fa-download download-icon"></i>
                                        </a>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default IqacMeetings;
