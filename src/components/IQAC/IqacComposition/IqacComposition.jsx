import React, { useState, useEffect } from 'react';
import Navbar from '../../HomePage/navbar/Navbar';
import Footer from '../../HomePage/Footer/Footer';
import IqacNavbar from '../IqacNavbar';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFilePdf } from '@fortawesome/free-solid-svg-icons';
import '../IQAC.css';
import './IqacComposition.css';
import { fetchAllAdminFaculty, fetchAllLinwaysStaffs } from '../../../utils/linwaysApi';
import { getFormattedImageUrl } from '../../../utils/imageHelper';

const API_URL = ((typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')) ? 'http://localhost:8000' : (process.env.REACT_APP_API_URL || 'https://api.kongu.edu'));

const isStrictNameMatch = (rawA, rawB) => {
    if (!rawA || !rawB) return false;
    const clean = (s) => (s || '')
        .toLowerCase()
        .replace(/^(dr|mr|mrs|ms|prof)\.?:?\s*/i, '')
        .replace(/\s*kec\d+\s*$/i, '')
        .replace(/[^a-z0-9\s]/g, ' ')
        .trim();

    const strA = clean(rawA);
    const strB = clean(rawB);
    const normA = strA.replace(/\s+/g, '');
    const normB = strB.replace(/\s+/g, '');
    if (!normA || !normB) return false;
    if (normA === normB) return true;

    const tokensA = strA.split(/\s+/).filter(Boolean);
    const tokensB = strB.split(/\s+/).filter(Boolean);
    const mainA = tokensA.filter(t => t.length >= 2);
    const mainB = tokensB.filter(t => t.length >= 2);
    const initA = tokensA.filter(t => t.length === 1);
    const initB = tokensB.filter(t => t.length === 1);

    if (initA.length > 0 && initB.length > 0) {
        const setA = new Set(initA);
        const setB = new Set(initB);
        for (const i of setA) if (!setB.has(i)) return false;
        for (const i of setB) if (!setA.has(i)) return false;
    }

    const joinedA = mainA.slice().sort().join('');
    const joinedB = mainB.slice().sort().join('');
    if (joinedA && joinedA === joinedB) return true;

    const combinedA = mainA.join('');
    const combinedB = mainB.join('');
    if (combinedA && combinedA === combinedB) return true;

    return false;
};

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
    const [dynamicMembers, setDynamicMembers] = useState([]);
    const [deptFacultyList, setDeptFacultyList] = useState([]);

    useEffect(() => {
        fetch(`${API_URL}/kec/iqac`)
            .then(res => {
                if (!res.ok) throw new Error("Failed to fetch documents");
                return res.json();
            })
            .then(data => {
                if (Array.isArray(data)) {
                    setFormationFiles(data);
                }
            })
            .catch(err => {
                console.error("Error fetching IQAC formation documents", err);
                setFormationFiles([]);
            });

        fetch(`${API_URL}/kec/iqac/composition`)
            .then(res => res.json())
            .then(data => {
                if (Array.isArray(data) && data.length > 0) {
                    setDynamicMembers(data);
                }
            })
            .catch(() => {});

        Promise.all([
            fetchAllAdminFaculty().catch(() => []),
            fetchAllLinwaysStaffs().catch(() => [])
        ]).then(([adminFac, linwaysFac]) => {
            const combined = [
                ...(Array.isArray(adminFac) ? adminFac : []),
                ...(Array.isArray(linwaysFac) ? linwaysFac : [])
            ];
            setDeptFacultyList(combined);
        });
    }, []);

    const handleCardClick = (link) => {
        if (link) {
            window.open(link, '_blank');
        }
    };

    const isStaffRole = (member) => {
        if (member.category === 'Staff') return true;
        const roleLower = (member.role || '').toLowerCase();
        return roleLower.includes('operator') || roleLower.includes('assistant');
    };

    const facultyList = dynamicMembers.length > 0
        ? dynamicMembers.filter(m => !isStaffRole(m))
        : teamMembers;

    const staffList = dynamicMembers.length > 0
        ? dynamicMembers.filter(m => isStaffRole(m))
        : staffMembers;

    const resolveMemberImage = (member) => {
        if (member.image && member.image.startsWith('/uploads')) {
            return getFormattedImageUrl(member.image);
        }

        if (deptFacultyList.length > 0 && member.name) {
            for (const staff of deptFacultyList) {
                if (isStrictNameMatch(staff.name, member.name)) {
                    const deptImg = getFormattedImageUrl(staff.image_url || staff.image);
                    if (deptImg) return deptImg;
                }
            }
        }

        return getFormattedImageUrl(member.image) || '/assets/iqac/Team/placeholder.jpg';
    };

    const renderMemberList = (members) => (
        <div className="row justify-content-center p-3">
            {members.map((member, index) => {
                const imgSrc = resolveMemberImage(member);

                return (
                    <div key={member.id || index} className="col-lg-3 col-md-4 col-sm-6 mb-4 d-flex justify-content-center">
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
    );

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
                    {renderMemberList(facultyList)}

                    {/* Staff Grid */}
                    {renderMemberList(staffList)}



                    <div className="iqac-card">
                        <h2 className="iqac-card-title">Formation of IQAC</h2>
                        <div className="iqac-card-body">
                            {formationFiles.length > 0 ? (
                                <div className="file-grid">
                                    {[...formationFiles]
                                        .sort((a, b) => {
                                            const yearA = parseInt(a.title) || 0;
                                            const yearB = parseInt(b.title) || 0;
                                            if (yearA && yearB) return yearB - yearA;
                                            return (b.title || '').localeCompare(a.title || '');
                                        })
                                        .map((doc, idx) => {
                                        const downloadUrl = doc.file_path.startsWith('http')
                                            ? doc.file_path
                                            : `${API_URL}${doc.file_path}`;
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
                            ) : (
                                <p className="iqac-text text-muted">No formation documents uploaded yet.</p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default IqacComposition;
