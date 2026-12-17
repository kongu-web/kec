import React, { useState, useEffect } from "react";
import Navbar from '../../HomePage/navbar/Navbar';
import Footer from '../../HomePage/Footer/Footer';
import IqacNavbar from '../IqacNavbar';
import { API_URL, fetchJsonWithFallback, resolveBackendFileUrl } from '../../../config/api';
import SectionLoader from '../../Common/SectionLoader/SectionLoader';
import '../IQAC.css';
import './IqacNba.css';

const IqacNba = () => {
    const [dbData, setDbData] = useState([]);
    const [dcsData, setDcsData] = useState([]);
    const [apiBase, setApiBase] = useState(API_URL);
    const [loadingNba, setLoadingNba] = useState(true);
    const [loadingDcs, setLoadingDcs] = useState(true);

    useEffect(() => {
        let mounted = true;
        fetchJsonWithFallback('/kec/nba')
            .then(({ data, baseUrl }) => {
                if (!mounted) return;
                if (baseUrl) setApiBase(baseUrl);
                if (Array.isArray(data)) {
                    setDbData(data.filter(item => item && item.file_path && item.file_path.startsWith('/uploads/')));
                }
            })
            .catch(err => {
                console.error("Error fetching NBA records", err);
            })
            .finally(() => {
                if (mounted) setLoadingNba(false);
            });

        fetchJsonWithFallback('/kec/nba/dcs')
            .then(({ data, baseUrl }) => {
                if (!mounted) return;
                if (baseUrl) setApiBase(baseUrl);
                if (Array.isArray(data)) {
                    setDcsData(data.filter(item => item && item.file_path && item.file_path.startsWith('/uploads/')));
                }
            })
            .catch(err => {
                console.error("Error fetching NBA DCS documents", err);
            })
            .finally(() => {
                if (mounted) setLoadingDcs(false);
            });
        return () => {
            mounted = false;
        };
    }, []);

    const accreditationData = React.useMemo(() => {
        // Program Order list for consistent sorting
        const programOrder = [
            "B.E. Mechanical Engineering",
            "B.E. Electronics and Communication Engineering",
            "B.E. Electronics and Instrumentation Engineering",
            "B.Tech. Chemical Engineering",
            "B.E. Mechatronics Engineering",
            "B.E. Computer Science and Engineering",
            "B.Tech. Information Technology",
            "B.E. Electrical and Electronics Engineering",
            "B.Tech. Food Technology",
            "B.E. Civil Engineering",
            "B.E. Automobile Engineering",
            "MBA"
        ];

        const groups = {};

        

        // Append dynamic dbData to groups
        dbData.forEach(item => {
            if (!item.programme) return;
            if (!groups[item.programme]) {
                groups[item.programme] = [];
            }
            groups[item.programme].push({
                id: item.id,
                letter: item.letter,
                period: item.period,
                pdf: item.file_path
            });
        });

        const getLetterYear = (item) => {
            const periodMatches = (item.period || "").match(/\b(19\d{2}|20\d{2})\b/g);
            if (periodMatches && periodMatches.length > 0) {
                return parseInt(periodMatches[0], 10);
            }
            const letterMatches = (item.letter || "").match(/\b(19\d{2}|20\d{2})\b/g);
            if (letterMatches && letterMatches.length > 0) {
                return parseInt(letterMatches[letterMatches.length - 1], 10);
            }
            return 0;
        };

        const sortLetters = (letters) => {
            return [...letters].sort((a, b) => {
                const yearA = getLetterYear(a);
                const yearB = getLetterYear(b);
                if (yearB !== yearA) {
                    return yearB - yearA; // Latest accreditation year on top
                }
                return (b.id || 0) - (a.id || 0); // Newly added file on top
            });
        };

        const ordered = [];
        let slNo = 1;

        programOrder.forEach(prog => {
            if (groups[prog]) {
                ordered.push({
                    slNo: slNo++,
                    programme: prog,
                    letters: sortLetters(groups[prog])
                });
                delete groups[prog];
            }
        });

        Object.keys(groups).forEach(prog => {
            ordered.push({
                slNo: slNo++,
                programme: prog,
                letters: sortLetters(groups[prog])
            });
        });

        return ordered;
    }, [dbData]);

    return (
        <div className="iqac-wrapper">
            <Navbar />
            <div className="iqac-container container-fluid p-0">
                <IqacNavbar />
                <div className="iqac-content">
                    <h1 className="iqac-section-title">The National Board of Accreditation (NBA)</h1>

                    <div className="iqac-card">
                        <h2 className="iqac-card-title">NBA @ KEC</h2>
                        <div className="iqac-card-body">
                            <p className="mb-0">
                                KEC association with NBA dated back to 2001. Since 2001 all eligible programs have been accredited time to time. When NBA came under Washington accord, Kongu Engineering College was one among the few institutions accredited by the new framework. Presently Kongu Engineering College offers 14 undergraduate (UG) programs and 8 postgraduate (PG) programs in Engineering and Technology. Out of these, 11 UG programs and MBA program were accredited under Tier I.
                            </p>
                        </div>
                    </div>

                    <div className="iqac-card">
                        <h2 className="iqac-card-title">NBA - DCS</h2>
                        <div className="iqac-card-body">
                            {loadingDcs ? (
                                <SectionLoader label="Loading DCS documents..." />
                            ) : dcsData.length === 0 ? (
                                <p className="text-muted mb-0">No DCS documents available.</p>
                            ) : (
                                <div className="row">
                                    {dcsData.map((doc, idx) => {
                                        const downloadUrl = resolveBackendFileUrl(doc.file_path, apiBase);
                                        return (
                                            <div key={idx} className="col-md-4 col-sm-6 mb-3">
                                                <a
                                                    href={downloadUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="file-card h-100"
                                                >
                                                    <div className="file-icon-wrapper">
                                                        <i className="fa-regular fa-file-pdf"></i>
                                                    </div>
                                                    <span className="file-name">{doc.title}</span>
                                                    <i className="fa-solid fa-download download-icon"></i>
                                                </a>
                                            </div>
                                        );
                                    })}
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="iqac-card">
                        <h2 className="iqac-card-title">Programs Accredited by NBA</h2>
                        <div className="iqac-card-body p-0">
                            {loadingNba ? (
                                <SectionLoader label="Loading NBA accreditation records..." />
                            ) : accreditationData.length === 0 ? (
                                <p className="text-muted p-4 mb-0">No NBA accreditation records uploaded yet.</p>
                            ) : (
                                <div className="nba-table-wrapper">
                                    <table className="nba-table" cellSpacing="0" cellPadding="0">
                                    <thead>
                                        <tr>
                                            <th>S.No</th>
                                            <th>Name of the Programme</th>
                                            <th>NBA Letter No. and Date</th>
                                            <th>Accreditation Period</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {accreditationData.map((item, index) => (
                                            <React.Fragment key={index}>
                                                {item.letters.map((letterItem, lIndex) => {
                                                    const downloadUrl = resolveBackendFileUrl(letterItem.pdf, apiBase);
                                                    return (
                                                        <tr key={`${index}-${lIndex}`}>
                                                            {lIndex === 0 && (
                                                                <>
                                                                    <td rowSpan={item.letters.length} className="text-center font-weight-bold sn-col">
                                                                        {item.slNo}
                                                                    </td>
                                                                    <td rowSpan={item.letters.length} className="prog-col">
                                                                        {item.programme}
                                                                    </td>
                                                                </>
                                                            )}
                                                            <td className="letter-col">
                                                                <a href={downloadUrl} target="_blank" rel="noopener noreferrer" className="nba-link">
                                                                    <i className="fa-solid fa-file-pdf mr-2"></i>
                                                                    {letterItem.letter}
                                                                </a>
                                                            </td>
                                                            <td className="period-col">{letterItem.period}</td>
                                                        </tr>
                                                    );
                                                })}
                                            </React.Fragment>
                                        ))}
                                    </tbody>
                                </table>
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
export default IqacNba;
