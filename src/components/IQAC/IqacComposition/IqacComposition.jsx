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
import { API_URL, fetchJsonWithFallback, resolveBackendFileUrl } from '../../../config/api';
import SectionLoader from '../../Common/SectionLoader/SectionLoader';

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

const IqacComposition = () => {
    const [formationFiles, setFormationFiles] = useState([]);
    const [dynamicMembers, setDynamicMembers] = useState([]);
    const [deptFacultyList, setDeptFacultyList] = useState([]);
    const [apiBase, setApiBase] = useState(API_URL);
    const [loadingMembers, setLoadingMembers] = useState(true);
    const [loadingFormation, setLoadingFormation] = useState(true);

    useEffect(() => {
        let mounted = true;
        fetchJsonWithFallback('/kec/iqac')
            .then(({ data, baseUrl }) => {
                if (!mounted) return;
                if (baseUrl) setApiBase(baseUrl);
                if (Array.isArray(data)) {
                    setFormationFiles(data);
                }
            })
            .catch(err => {
                console.error("Error fetching IQAC formation documents", err);
                if (mounted) setFormationFiles([]);
            })
            .finally(() => {
                if (mounted) setLoadingFormation(false);
            });

        fetchJsonWithFallback('/kec/iqac/composition')
            .then(({ data, baseUrl }) => {
                if (!mounted) return;
                if (baseUrl) setApiBase(baseUrl);
                if (Array.isArray(data)) {
                    setDynamicMembers(data);
                }
            })
            .catch(err => {
                console.error("Error fetching IQAC composition members", err);
                if (mounted) setDynamicMembers([]);
            })
            .finally(() => {
                if (mounted) setLoadingMembers(false);
            });

        Promise.all([
            fetchAllAdminFaculty().catch(() => []),
            fetchAllLinwaysStaffs().catch(() => [])
        ]).then(([adminFac, linwaysFac]) => {
            if (!mounted) return;
            const combined = [
                ...(Array.isArray(adminFac) ? adminFac : []),
                ...(Array.isArray(linwaysFac) ? linwaysFac : [])
            ];
            setDeptFacultyList(combined);
        });

        return () => {
            mounted = false;
        };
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

    const facultyList = dynamicMembers.filter(m => !isStaffRole(m));
    const staffList = dynamicMembers.filter(m => isStaffRole(m));

    const resolveMemberImage = (member) => {
        if (member.image && member.image.startsWith('/uploads')) {
            return resolveBackendFileUrl(member.image, apiBase);
        }

        if (deptFacultyList.length > 0 && member.name) {
            for (const staff of deptFacultyList) {
                if (isStrictNameMatch(staff.name, member.name)) {
                    const deptImg = getFormattedImageUrl(staff.image_url || staff.image);
                    if (deptImg) return deptImg;
                }
            }
        }

        return member.image ? resolveBackendFileUrl(member.image, apiBase) : '/assets/iqac/Team/placeholder.jpg';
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
                    {loadingMembers ? (
                        <SectionLoader label="Loading IQAC team members..." />
                    ) : dynamicMembers.length === 0 ? (
                        <p className="iqac-text text-center text-muted">No IQAC team members uploaded yet.</p>
                    ) : (
                        <>
                            {facultyList.length > 0 && renderMemberList(facultyList)}
                            {staffList.length > 0 && renderMemberList(staffList)}
                        </>
                    )}



                    <div className="iqac-card">
                        <h2 className="iqac-card-title">Formation of IQAC</h2>
                        <div className="iqac-card-body">
                            {loadingFormation ? (
                                <SectionLoader label="Loading formation documents..." />
                            ) : formationFiles.length > 0 ? (
                                <div className="file-grid">
                                    {[...formationFiles]
                                        .sort((a, b) => {
                                            const yearA = parseInt(a.title) || 0;
                                            const yearB = parseInt(b.title) || 0;
                                            if (yearA && yearB) return yearB - yearA;
                                            return (b.title || '').localeCompare(a.title || '');
                                        })
                                        .map((doc, idx) => {
                                        const downloadUrl = resolveBackendFileUrl(doc.file_path, apiBase);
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
