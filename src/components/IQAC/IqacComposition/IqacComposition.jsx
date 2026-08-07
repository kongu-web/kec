import React, { useState, useEffect } from 'react';
import Navbar from '../../HomePage/navbar/Navbar';
import Footer from '../../HomePage/Footer/Footer';
import IqacNavbar from '../IqacNavbar';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFilePdf } from '@fortawesome/free-solid-svg-icons';
import '../IQAC.css';
import './IqacComposition.css';

const API_URL = process.env.REACT_APP_API_URL || (typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') ? 'http://localhost:8000' : 'https://api.kongu.edu');

const teamMembers = [
    {
        id: 'principal',
        name: 'Dr.R.Parameshwaran',
        role: 'Chairman, IQAC',
        image: '/assets/iqac/Team/Dr.R.Parameshwaran.jpg',
        link: 'https://docs.google.com/document/u/2/d/e/2PACX-1vTe3K-ddwT5IklzhB0e-tc5tqOhlwkGBJNWmRPVZDNFcd0-IeEeUkjK83plS6k8nA/pub'
    },
    {
        id: '1',
        name: 'Dr.N.Senthilnathan',
        role: 'Chief Coordinator, IQAC',
        image: '/assets/iqac/Team/senthilnathan.jpg',
        link: '//sites.google.com/a/kongu.edu/eee-dept/'
    },
    {
        id: '2',
        name: 'Dr.P.Nirmala devi',
        role: 'Coordinator, IQAC',
        image: '/assets/iqac/Team/nirmaladevi.jpg',
        link: 'https://sites.google.com/a/kongu.edu/p-nirmala-devi/'
    },
    {
        id: '3',
        name: 'Dr.S J suji prasad',
        role: 'Coordinator, IQAC',
        image: '/assets/iqac/Team/sujiprasad.jpg',
        link: 'https://sites.google.com/a/kongu.edu/sjsujiprasad/'
    },
    // {
    //     id: '4',
    //     name: 'Dr.T.Abirami',
    //     role: 'Coordinator, IQAC',
    //     image: '/assets/iqac/Team/abirami.jpeg',
    //     link: 'https://sites.google.com/kongu.edu/abirami/kec-faculty-profile'
    // },
    {
        id: '6',
        name: 'Dr.V.Surendar',
        role: 'Coordinator, IQAC',
        image: '/assets/iqac/Team/surendar.jpg',
        link: 'https://sites.google.com/a/kongu.edu/surendar-v/'
    },
    {
        id: '5',
        name: 'Dr.B.Venkatesan',
        role: 'Coordinator, IQAC',
        image: '/assets/iqac/Team/venkatesan.jpg',
        link: 'https://sites.google.com/a/kongu.edu/venkatesan-balakrishnan/'
    },
    {
        id: '7',
        name: 'Dr.P.Sundharesalingam',
        role: 'Coordinator, IQAC',
        image: '/assets/iqac/Team/sundharesalingam.jpg',
        link: 'https://sites.google.com/a/kongu.edu/sundaresalingam-mba/'
    },
    {
        id: '8',
        name: 'Mr.A.Ganesh',
        role: 'Coordinator, IQAC',
        image: '/assets/iqac/Team/ganesh.jpg',
        link: 'https://sites.google.com/a/kongu.edu/ganesh-a/'
    },
    {
        id: '9',
        name: 'Ms.N.Dhivya bharathi',
        role: 'Coordinator, IQAC',
        image: '/assets/iqac/Team/diviya.jpg',
        link: 'https://sites.google.com/a/kongu.edu/dhivya-bharathi-food-technology/'
    },
    {
        id: '10',
        name: 'Ms.P.Ananthi',
        role: 'Coordinator, IQAC',
        image: '/assets/iqac/Team/Ms.P.Ananthi.png',
        link: 'https://docs.google.com/document/d/e/2PACX-1vS5FFf7_UfYT4PF1a5ySn647zlbZMaQZ4Z6b-cbx0YmEV1oTjIBtAIJ8xMXR1Vxvg/pub'
    },
     {
        id: '11',
        name: 'E.Sowmiya',
        role: 'Coordinator, IQAC',
        image: '/assets/iqac/Team/Sowmiya.jpeg',
        link: 'https://docs.google.com/document/d/e/2PACX-1vQg5hECooDHuglo3a63pf6YGhu7lyC2T0hNOUQCOKm5x5_zJhdbP_9JjrtX3iqkeA/pub'
    },
     {
        id: '12',
        name: 'J.Charanya',
        role: 'Coordinator, IQAC',
        image: '/assets/iqac/Team/charanya.jpg',
        link: 'https://docs.google.com/document/u/1/d/e/2PACX-1vTPauYocWakPYAuJc3WoAC9oOgTfX3Lmqx54n0L8bLFqg3vKp1uVR-rXIeCd9PYvQ/pub'
    }
];

const staffMembers = [
    {
        name: 'M.Shankar',
        role: 'DataEntry Operator, IQAC',
        image: '/assets/iqac/Team/Shankar.jpeg'
    },
    {
        name: 'K.Hemanath',
        role: 'Office Assistant, IQAC',
        image: '/assets/iqac/Team/Hemanath.jpeg'
    }
];

const IqacComposition = () => {
    const [formationFiles, setFormationFiles] = useState([]);
    const [dynamicMembers, setDynamicMembers] = useState(teamMembers);

    useEffect(() => {
        const api_url = process.env.REACT_APP_API_URL || '';
        fetch(`${api_url}/kec/iqac`)
            .then(res => {
                if (!res.ok) throw new Error("Failed to fetch documents");
                return res.json();
            })
            .then(data => {
                if (Array.isArray(data)) {
                    // Filter by iqac_formation category
                    const filtered = data.filter(doc => doc.category === 'iqac_formation');
                    setFormationFiles(filtered);
                }
            })
            .catch(err => {
                console.error("Error fetching IQAC formation documents", err);
            });

        fetch(`${api_url}/kec/iqac/composition`)
            .then(res => res.json())
            .then(data => {
                if (Array.isArray(data) && data.length > 0) {
                    setDynamicMembers(data);
                }
            })
            .catch(() => {});
    }, []);

    const handleCardClick = (link) => {
        if (link) {
            window.open(link, '_blank');
        }
    };

    return (
        <div className="iqac-wrapper">
            <Navbar />
            <div className="iqac-container container-fluid p-0">
                <IqacNavbar />

                <div className="iqac-content">
                    <h2 className="iqac-section-title">Composition Of IQAC</h2>
                    <p>The composition of the IQAC in KEC is as follows:</p>
                    <div className="iqac-composition-list">
                        <ul className="mb-0">
                            <li><b>Chairperson:</b> Head of the Institution</li>
                            <li>A few senior administrative officers</li>
                            <li>Three to eight teachers</li>
                            <li>One member from the Management</li>
                            <li>One/two nominees from local society, students, and alumni</li>
                            <li>One/two nominees from employers, industrialists, or stakeholders</li>
                            <li>The Chief Coordinator of the IQAC</li>
                        </ul>
                    </div>

                    <h2 className="iqac-section-title text-center">TEAM IQAC @ KEC</h2>

                    {/* Faculty Grid */}
                    <div className="row justify-content-center p-3">
                        {dynamicMembers.map((member) => {
                            const imgSrc = member.image && member.image.startsWith('/uploads')
                                ? `${API_URL}${member.image}`
                                : (member.image || '/assets/iqac/Team/placeholder.jpg');

                            return (
                                <div key={member.id} className="col-lg-3 col-md-4 col-sm-6 mb-4 d-flex justify-content-center">
                                    <div
                                        className="iqac-composition-card"
                                        style={{ cursor: member.link ? 'pointer' : 'default' }}
                                        onClick={() => handleCardClick(member.link)}
                                    >
                                        <div className="iqac-card-accent"></div>
                                        <div className="iqac-profile-container">
                                            <img
                                                src={imgSrc}
                                                alt={member.name}
                                                className="iqac-profile-img"
                                                onError={(e) => {
                                                    e.target.src = 'https://ui-avatars.com/api/?name=' + encodeURIComponent(member.name) + '&background=003d5b&color=fff';
                                                }}
                                            />
                                            <div className="iqac-member-name">{member.name}</div>
                                            <div className="iqac-member-role">{member.role}</div>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* Staff Grid */}
                    <div className="row justify-content-center p-3">
                        {staffMembers.map((member, index) => (
                            <div key={index} className="col-lg-3 col-md-4 col-sm-6 mb-4 d-flex justify-content-center">
                                <div className="iqac-composition-card">
                                    <div className="iqac-card-accent"></div>
                                    <div className="iqac-profile-container">
                                        <img
                                            src={member.image}
                                            alt={member.name}
                                            className="iqac-profile-img"
                                        />
                                        <div className="iqac-member-name">{member.name}</div>
                                        <div className="iqac-member-role">{member.role}</div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>



                    <div className="iqac-card">
                        <h2 className="iqac-card-title">Formation of IQAC</h2>
                        <div className="iqac-card-body">
                            <div className="file-grid">
                                {formationFiles.map((doc, idx) => {
                                    const downloadUrl = doc.file_path.startsWith('http')
                                        ? doc.file_path
                                        : `${process.env.REACT_APP_API_URL || ''}${doc.file_path}`;
                                    return (
                                        <a
                                            key={idx}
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
                                })}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default IqacComposition;
