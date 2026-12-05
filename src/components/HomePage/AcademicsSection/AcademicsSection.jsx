import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./AcademicsSection.css";
import card1 from "../../../assets/images/HomePage/ACADEMICS_card1.webp";
import card2 from "../../../assets/images/HomePage/ACADEMICS_card2.webp";
import card3 from "../../../assets/images/HomePage/ACADEMICS_card3.webp";
import card4 from "../../../assets/images/HomePage/ACADEMICS_card4.webp";


import {
    FaBuilding,
    FaCogs,
    FaBroadcastTower,
    FaLaptopCode,
    FaFlask,
    FaBolt,
    FaMicrochip,
    FaGlobe,
    FaRobot,
    FaAppleAlt,
    FaCar,
    FaPalette,
    FaBrain,
    FaChartBar,
    FaUniversity,
    FaCalculator,
    FaAtom,
    FaVial,
    FaBookOpen,
    FaGraduationCap,
    FaShieldAlt,
} from "react-icons/fa";



const ugProgrammes = [
    {
        sno: 1,
        name: "B.E Civil Engineering",
        icon: <FaBuilding />,
        duration: "4 Years",
        route: "civil",
    },
    {
        sno: 2,
        name: "B.E Mechanical Engineering",
        icon: <FaCogs />,
        duration: "4 Years",
        route: "mech",
    },
    {
        sno: 3,
        name: "B.E Electronics and Communication Engineering",
        icon: <FaBroadcastTower />,
        duration: "4 Years",
        route: "ece",
    },
    {
        sno: 4,
        name: "B.E Computer Science and Engineering",
        icon: <FaLaptopCode />,
        duration: "4 Years",
        route: "cse",
    },
    {
        sno: 5,
        name: "B.Tech Chemical Engineering",
        icon: <FaFlask />,
        duration: "4 Years",
        route: "chem",
    },
    {
        sno: 6,
        name: "B.E Electrical and Electronics Engineering",
        icon: <FaBolt />,
        duration: "4 Years",
        route: "eee",
    },
    {
        sno: 7,
        name: "B.E Electronics and Instrumentation Engineering",
        icon: <FaMicrochip />,
        duration: "4 Years",
        route: "eie",
    },
   
    {
        sno: 9,
        name: "B.Tech Information Technology",
        icon: <FaGlobe />,
        duration: "4 Years",
        route: "it",
    },
    {
        sno: 10,
        name: "B.E Mechatronics Engineering",
        icon: <FaRobot />,
        duration: "4 Years",
        route: "mts",
    },
    {
        sno: 11,
        name: "B.Tech Food Technology",
        icon: <FaAppleAlt />,
        duration: "4 Years",
        route: "foodtech",
    },
    {
        sno: 12,
        name: "B.E Automobile Engineering",
        icon: <FaCar />,
        duration: "4 Years",
        route: "auto",
    },
    {
        sno: 13,
        name: "B.E Computer Science and Design",
        icon: <FaPalette />,
        duration: "4 Years",
        route: "csd",
    },
    {
        sno: 14,
        name: "B.Tech Artificial Intelligence and Machine Learning",
        icon: <FaBrain />,
        duration: "4 Years",
        route: "aiml",
    },
    {
        sno: 15,
        name: "B.Tech Artificial Intelligence and Data Science",
        icon: <FaChartBar />,
        duration: "4 Years",
        route: "aids",
    },
     {
        sno: 8,
        name: "B.E. Electronics Engineering (VLSI Design and Technology)*",
        icon: <FaMicrochip />,
        duration: "4 Years",
        route: "ece",
    },
    {
        sno: 16,
        name: "B.Arch",
        icon: <FaUniversity />,
        duration: "5 Years",
        route: "architecture",
    },
];



const pgPrograms = [
    {
        sno: 1,
        name: "M.E Computer Science and Engineering",
        icon: <FaLaptopCode />,
        duration: "2 Years",
        year: 1999,
        route: "cse",
    },
    {
        sno: 2,
        name: "M.E. VLSI Design",
        icon: <FaMicrochip />,
        duration: "2 Years",
        year: 2003,
        route: "ece",
    },
    {
        sno: 3,
        name: "M.E Structural Engineering",
        icon: <FaBuilding />,
        duration: "2 Years",
        year: 2012,
        route: "civil",
    },
    {
        sno: 4,
        name: "M.E. Robotics and Artificial Intelligence*",
        icon: <FaRobot />,
        duration: "2 Years",
        year: 2027,
        route: "mts",
    },
    {
        sno: 5,
        name: "M.E. Power and Energy Engineering*",
        icon: <FaBolt />,
        duration: "2 Years",
        year: 2027,
        route: "eee",
    },
    {
        sno: 6,
        name: "M.E. Material Science and Engineering*",
        icon: <FaCogs />,
        duration: "2 Years",
        year: 2027,
        route: "mech",
    },
    {
        sno: 7,
        name: "M.Tech Food Technology",
        icon: <FaAppleAlt />,
        duration: "2 Years",
        year: 2013,
        route: "foodtech",
    },
    {
        sno: 8,
        name: "M.Tech Cyber Security*",
        icon: <FaShieldAlt />,
        duration: "2 Years",
        year: 2027,
        route: "it",
    },
    {
        sno: 9,
        name: "Master of Business Administration (MBA)",
        icon: <FaUniversity />,
        duration: "2 Years",
        year: 1994,
        route: "mba",
    },
    {
        sno: 10,
        name: "Master of Computer Applications (MCA)",
        icon: <FaGraduationCap />,
        duration: "2 Years",
        year: 1993,
        route: "mca",
    },
];


const phDProgrammes = [
    { sno: 1, name: "Computer Science and Engineering", icon: <FaLaptopCode />, route: "cse" },
    { sno: 2, name: "Information Technology", icon: <FaGlobe />, route: "it" },
    { sno: 3, name: "Artificial Intelligence and Data Science", icon: <FaChartBar />, route: "aids" },
    { sno: 4, name: "Artificial Intelligence and Machine Learning", icon: <FaBrain />, route: "aiml" },
    { sno: 5, name: "Computer Science and Design", icon: <FaPalette />, route: "csd" },
    { sno: 6, name: "Electronics and Communication Engineering", icon: <FaBroadcastTower />, route: "ece" },
    { sno: 7, name: "Electrical and Electronics Engineering", icon: <FaBolt />, route: "eee" },
    { sno: 8, name: "Electronics and Instrumentation Engineering", icon: <FaMicrochip />, route: "eie" },
    { sno: 9, name: "Chemical Engineering", icon: <FaFlask />, route: "chem" },
    { sno: 10, name: "Food Technology", icon: <FaAppleAlt />, route: "foodtech" },
    { sno: 11, name: "Mechanical Engineering", icon: <FaCogs />, route: "mech" },
    { sno: 12, name: "Mechatronics Engineering", icon: <FaRobot />, route: "mts" },
    { sno: 13, name: "Automobile Engineering", icon: <FaCar />, route: "auto" },
    { sno: 14, name: "Civil Engineering", icon: <FaBuilding />, route: "civil" },
    { sno: 15, name: "Computer Technology", icon: <FaLaptopCode />, route: "ctug" },
    { sno: 16, name: "Master of Computer Applications", icon: <FaGraduationCap />, route: "mca" },
    { sno: 17, name: "Master of Business Administration", icon: <FaUniversity />, route: "mba" },
    { sno: 18, name: "Mathematics", icon: <FaCalculator />, route: "maths" },
    { sno: 19, name: "Physics", icon: <FaAtom />, route: "physics" },
    { sno: 20, name: "Chemistry", icon: <FaVial />, route: "chemistry" },
    { sno: 21, name: "English", icon: <FaBookOpen />, route: "english" },
];



const ApsPrograms = [
    {
        sno: 1,
        name: "B.Sc Computer Systems and Design",
        icon: <FaLaptopCode />,
        duration: "3 Years",
        year: 1996,
        route: "ctug",
    },
    {
        sno: 2,
        name: "B.Sc Information Systems",
        icon: <FaLaptopCode />,
        duration: "3 Years",
        year: 2000,
        route: "ctug",
    },
    {
        sno: 3,
        name: "B.Sc Software Systems",
        icon: <FaLaptopCode />,
        duration: "3 Years",
        year: 2007,
        route: "ctug",
    }
];

const ApsPgPrograms = [
    {
        sno: 1,
        name: "M.Sc Software Systems",
        icon: <FaLaptopCode />,
        duration: "5 Years",
        year: 2007,
        route: "ctpg",
    },
];


const API_URL = ((typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')) ? 'http://localhost:8000' : (process.env.REACT_APP_API_URL || 'https://api.kongu.edu'));

const getSlug = (name) => {
    if (!name) return "";
    return name
        .toLowerCase()
        .replace(/[^a-z0-9\s-]/g, "")
        .trim()
        .replace(/\s+/g, "-")
        .replace(/-+/g, "-");
};

const getRelevantIcon = (name = "") => {
    const lower = name.toLowerCase();
    if (lower.includes("civil") || lower.includes("building") || lower.includes("structure")) return <FaBuilding />;
    if (lower.includes("mech") || lower.includes("cogs")) return <FaCogs />;
    if (lower.includes("ece") || lower.includes("communication") || lower.includes("telecom") || lower.includes("broadcast")) return <FaBroadcastTower />;
    if (lower.includes("cse") || lower.includes("computer science") || lower.includes("software") || lower.includes("programming") || lower.includes("code")) return <FaLaptopCode />;
    if (lower.includes("chem") && !lower.includes("scheme")) return <FaFlask />;
    if (lower.includes("eee") || lower.includes("electrical") || lower.includes("power") || lower.includes("bolt")) return <FaBolt />;
    if (lower.includes("eie") || lower.includes("instrument") || lower.includes("vlsi") || lower.includes("micro")) return <FaMicrochip />;
    if (lower.includes("it") || lower.includes("information") || lower.includes("globe") || lower.includes("web")) return <FaGlobe />;
    if (lower.includes("robot") || lower.includes("mts") || lower.includes("mechatronics")) return <FaRobot />;
    if (lower.includes("food") || lower.includes("apple")) return <FaAppleAlt />;
    if (lower.includes("auto") || lower.includes("car") || lower.includes("vehicle")) return <FaCar />;
    if (lower.includes("csd") || lower.includes("design") || lower.includes("palette")) return <FaPalette />;
    if (lower.includes("ai") || lower.includes("aiml") || lower.includes("intelligence") || lower.includes("brain") || lower.includes("machine learning")) return <FaBrain />;
    if (lower.includes("aids") || lower.includes("data") || lower.includes("chart") || lower.includes("analytics")) return <FaChartBar />;
    if (lower.includes("arch") || lower.includes("university")) return <FaUniversity />;
    if (lower.includes("math") || lower.includes("calc")) return <FaCalculator />;
    if (lower.includes("physics") || lower.includes("atom")) return <FaAtom />;
    if (lower.includes("vial") || lower.includes("chemistry")) return <FaVial />;
    if (lower.includes("english") || lower.includes("book")) return <FaBookOpen />;
    return <FaGraduationCap />;
};

const programTitles = {
    ug: "Undergraduate Programmes",
    pg: "Postgraduate Programmes",
    as: "Computer Technology (UG)",
    sh: "Doctorate Programmes",
};

function AcademicsSection() {
    const [active, setActive] = useState("ug");

    const [allUg, setAllUg] = useState(ugProgrammes);
    const [allPg, setAllPg] = useState(pgPrograms);
    const [allAsUg, setAllAsUg] = useState(ApsPrograms);
    const [allAsPg, setAllAsPg] = useState(ApsPgPrograms);
    const [allSh, setAllSh] = useState(phDProgrammes);

    useEffect(() => {
        fetch(`${API_URL}/kec/departments`)
            .then((res) => res.json())
            .then((data) => {
                if (!Array.isArray(data)) return;

                const existsIn = (list, deptName) => {
                    if (!deptName) return true;
                    const norm = (s) => (s || "").toLowerCase().replace(/[^a-z0-9]/g, "");
                    const target = norm(deptName);
                    return list.some((item) => {
                        const n = norm(item.name);
                        if (n === target) return true;
                        if (n.includes(target) || target.includes(n)) return true;
                        
                        const targetWords = (deptName || "").toLowerCase().split(/[^a-z0-9]+/);
                        const itemWords = (item.name || "").toLowerCase().split(/[^a-z0-9]+/);
                        
                        if (targetWords.includes("mba") && itemWords.includes("mba")) return true;
                        if (targetWords.includes("mca") && itemWords.includes("mca")) return true;
                        
                        const matchCount = targetWords.filter(w => w.length > 2 && itemWords.includes(w)).length;
                        return matchCount >= 2;
                    });
                };

                const newUg = [...ugProgrammes];
                const newPg = [...pgPrograms];
                const newAsUg = [...ApsPrograms];
                const newAsPg = [...ApsPgPrograms];
                const newSh = [...phDProgrammes];

                data.forEach((dept) => {
                    const dName = dept.name || "";
                    if (!dName) return;
                    const lowerName = dName.toLowerCase();
                    const slug = getSlug(dName);
                    const route = `dept/${slug}`;

                    const isUmbrellaCtug = (name) => {
                        const norm = (name || "").toLowerCase().replace(/[^a-z0-9]/g, "");
                        return norm.includes("csdiss") || norm === "ctug" || norm === "computertechnologyug" || norm === "computertechnology";
                    };

                    const isScienceOrHumanities = ["chemistry", "physics", "math", "english", "humanities", "science"].some(s => lowerName.includes(s));

                    // Check Computer Technology (B.Sc / M.Sc / CT)
                    if (!isUmbrellaCtug(dName) && (lowerName.includes("bsc") || lowerName.includes("b.sc") || lowerName.includes("computer technology") || lowerName.includes("software systems"))) {
                        if (lowerName.includes("msc") || lowerName.includes("m.sc") || lowerName.includes("5 years")) {
                            if (!existsIn(newAsPg, dName)) {
                                newAsPg.push({
                                    sno: `dyn-aspg-${dept.id || dName}`,
                                    name: dName,
                                    icon: getRelevantIcon(dName),
                                    duration: "5 Years",
                                    route: route,
                                });
                            }
                        } else {
                            if (!existsIn(newAsUg, dName)) {
                                newAsUg.push({
                                    sno: `dyn-asug-${dept.id || dName}`,
                                    name: dName,
                                    icon: getRelevantIcon(dName),
                                    duration: "3 Years",
                                    route: route,
                                });
                            }
                        }
                    }
                    // Check PG
                    else if (lowerName.startsWith("m.e") || lowerName.startsWith("m.tech") || lowerName.startsWith("me") || lowerName.startsWith("mtech") || lowerName.includes("master of") || dept.category === "PG") {
                        if (!existsIn(newPg, dName)) {
                            newPg.push({
                                sno: `dyn-pg-${dept.id || dName}`,
                                name: dName,
                                icon: getRelevantIcon(dName),
                                duration: "2 Years",
                                route: route,
                            });
                        }
                    }
                    // Check Doctorate / PhD / Science & Humanities
                    else if (isScienceOrHumanities || lowerName.includes("ph.d") || lowerName.includes("phd") || lowerName.includes("doctor")) {
                        if (!existsIn(newSh, dName)) {
                            newSh.push({
                                sno: `dyn-sh-${dept.id || dName}`,
                                name: dName,
                                icon: getRelevantIcon(dName),
                                route: route,
                            });
                        }
                    }
                    // Check explicit UG (B.E / B.Tech / B.Arch)
                    else if (lowerName.startsWith("b.e") || lowerName.startsWith("be ") || lowerName.startsWith("b.tech") || lowerName.startsWith("btech") || lowerName.startsWith("b.arch") || lowerName.startsWith("barch") || dept.category === "UG") {
                        if (!existsIn(newUg, dName)) {
                            newUg.push({
                                sno: `dyn-ug-${dept.id || dName}`,
                                name: dName,
                                icon: getRelevantIcon(dName),
                                duration: "4 Years",
                                route: route,
                            });
                        }
                    }
                });

                setAllUg(newUg);
                setAllPg(newPg);
                setAllAsUg(newAsUg);
                setAllAsPg(newAsPg);
                setAllSh(newSh);
            })
            .catch((err) => console.error("Error loading dynamic departments for Home Page:", err));
    }, []);

    const programMap = {
        ug: allUg,
        pg: allPg,
        as: allAsUg,
        sh: allSh,
    };

    return (
        <section className="academics-section">
            <span className="section-pill">Academics @ KEC</span>
            <h2>Programmes Offered</h2>
            <p className="subtitle">
                Choose from our diverse range of programmes designed to meet industry
                demands and foster innovation
            </p>

            <div className="academics-layout">
                <div className="program-types">
                    <div
                        className={`program-card ${active === "ug" && "active"}`}
                        onClick={() => setActive("ug")}
                    >
                        <div className="program-card-icon">
                            <img src={card1} alt="Undergraduate" />
                        </div>
                        <div className="program-card-text">
                            <h4>Undergraduate</h4>
                            <p>B.E. / B.Tech / B.Arch</p>
                        </div>
                    </div>

                    <div
                        className={`program-card ${active === "pg" && "active"}`}
                        onClick={() => setActive("pg")}
                    >
                        <div className="program-card-icon">
                            <img src={card2} alt="Postgraduate" />
                        </div>
                        <div className="program-card-text">
                            <h4>Postgraduate</h4>
                            <p>M.E. / M.Tech / MBA / MCA</p>
                        </div>
                    </div>

                    <div
                        className={`program-card ${active === "as" && "active"}`}
                        onClick={() => setActive("as")}
                    >
                        <div className="program-card-icon">
                            <img src={card3} alt="Computer Technology" />
                        </div>
                        <div className="program-card-text">
                            <h4>Computer Technology</h4>
                            <p>B.Sc. / M.Sc.</p>
                        </div>
                    </div>

                    <div
                        className={`program-card ${active === "sh" && "active"}`}
                        onClick={() => setActive("sh")}
                    >
                        <div className="program-card-icon">
                            <img src={card4} alt="Doctorate Programmes" />
                        </div>
                        <div className="program-card-text">
                            <h4>Doctorate Programmes</h4>
                            <p>Ph.D.</p>
                        </div>
                    </div>
                </div>

                <div className="program-list">
                    <h3>{programTitles[active]}</h3>

                    <div className="program-grid">
                        {programMap[active].map((item) => (
                            <Link
                                key={item.sno}
                                to={`/${item.route}`}
                                className="program-item"
                            >
                                <span className="program-icon">{item.icon}</span>
                                <span>{item.name}</span>
                            </Link>
                        ))}
                    </div>

                    {active === "as" && (
                        <>
                            <h3 style={{ marginTop: "30px" }}>Computer Technology (PG)</h3>
                            <div className="program-grid">
                                {allAsPg.map((item) => (
                                    <Link
                                        key={item.sno}
                                        to={`/${item.route}`}
                                        className="program-item"
                                    >
                                        <span className="program-icon">{item.icon}</span>
                                        <span>{item.name}</span>
                                    </Link>
                                ))}
                            </div>
                        </>
                    )}

                    {(active === "ug" || active === "pg") && (
                        <div style={{ textAlign: "right", fontStyle: "italic", fontSize: "13px", color: "#64748b", marginTop: "14px" }}>
                            * - Subject to approval
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}

export default AcademicsSection;
