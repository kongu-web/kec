import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./AppliedScience.css";
import Navbar from "../HomePage/navbar/Navbar";
import Footer from "../HomePage/Footer/Footer";
import Spinner from "../Spinner";
import "../../App.css";

const ugPrograms = [
  {
    sno: 1,
    name: "B.Sc Computer Systems and Design",
    duration: "3 Years",
    year: 1996,
    route: "ctug",
  },
  {
    sno: 2,
    name: "B.Sc Information Systems",
    duration: "3 Years",
    year: 2000,
    route: "ctug",
  },
  {
    sno: 3,
    name: "B.Sc Software Systems",
    duration: "3 Years",
    year: 2007,
    route: "ctug",
  },
];

const pgPrograms = [
  {
    sno: 1,
    name: "M.Sc Software Systems",
    duration: "5 Years",
    year: 1998,
    route: "ctpg",
  },
];

const API_URL = process.env.REACT_APP_API_URL || (typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') ? 'http://localhost:8000' : 'https://admin-backend-5wj7.onrender.com');

const getSlug = (name) => {
  if (!name) return "";
  return name
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
};

const AppliedScience = () => {
  const navigate = useNavigate();

  const handleNavigate = (route) => {
    navigate(`/${route}`);
  };

  const [ugDepts, setUgDepts] = useState([]);
  const [pgDepts, setPgDepts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_URL}/kec/departments`)
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          const appliedDepts = data.filter((d) => {
            const cat = (d.category || "").trim().toLowerCase();
            if (cat === "applied science") return true;
            const name = (d.name || "").toLowerCase();
            return name.includes("bsc") || name.includes("b.sc") || name.includes("msc") || name.includes("m.sc");
          });
          
          const combinedUg = [...ugPrograms];
          const combinedPg = [...pgPrograms];
          
          const isRepresented = (dbName) => {
            if (!dbName) return true;
            const norm = dbName.toLowerCase().replace(/[^a-z0-9]/g, "");
            const existingKeywords = [
              "civil", "mechanical", "electronicsandcommunication", "computerscienceandengineering",
              "chemical", "electricalandelectronics", "electronicsandinstrumentation", "informationtechnology",
              "mechatronics", "foodtechnology", "automobile", "computerscienceanddesign",
              "artificialintelligenceandmachinelearning", "artificialintelligenceanddatascience",
              "architecture", "csdiss", "computersystems", "informationsystems", "softwaresystems",
              "businessadministration", "computerapplications", "scienceandhumanities",
              "mathematics", "physics", "chemistry", "english"
            ];
            return existingKeywords.some((kw) => norm.includes(kw));
          };

          let nextUgSno = combinedUg.length + 1;
          let nextPgSno = combinedPg.length + 1;

          appliedDepts.forEach((d) => {
            const lowerName = d.name.toLowerCase();
            if (lowerName.includes("msc") || lowerName.includes("m.sc") || lowerName.includes("me ") || lowerName.includes("m.e") || lowerName.includes("pg")) {
              if (!isRepresented(d.name, combinedPg)) {
                combinedPg.push({
                  sno: nextPgSno++,
                  name: d.name,
                  duration: "2 Years",
                  year: d.created_at ? new Date(d.created_at).getFullYear() : 2026,
                  route: `dept/${getSlug(d.name)}`
                });
              }
            } else {
              if (!isRepresented(d.name, combinedUg)) {
                combinedUg.push({
                  sno: nextUgSno++,
                  name: d.name,
                  duration: "3 Years",
                  year: d.created_at ? new Date(d.created_at).getFullYear() : 2026,
                  route: `dept/${getSlug(d.name)}`
                });
              }
            }
          });

          setUgDepts(combinedUg);
          setPgDepts(combinedPg);
        } else {
          setUgDepts(ugPrograms);
          setPgDepts(pgPrograms);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error loading Applied Science programmes:", err);
        setUgDepts(ugPrograms);
        setPgDepts(pgPrograms);
        setLoading(false);
      });
  }, []);

  return loading ? (
    <Spinner />
  ) : (
    <>
      {/* <Section/> */}
      <Navbar />
      <div className="ug-container">
        <h2 className="page-title">UG Programmes</h2>
        <div className="aps-table-wrapper">
          <table className="aps-table">
            <thead>
              <tr>
                <th>S.No</th>
                <th>Name of the Programme</th>
                <th>Duration</th>
                <th>Year of Starting</th>
              </tr>
            </thead>
            <tbody>
              {ugDepts.map((prog) => (
                <tr key={prog.sno}>
                  <td>{prog.sno}</td>
                  <td>
                    <span
                      className="aps-link"
                      onClick={() => handleNavigate(prog.route)}
                    >
                      {prog.name}
                    </span>
                  </td>
                  <td>{prog.duration}</td>
                  <td>{prog.year}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <h2 className="page-title">PG Programme</h2>
        <div className="aps-table-wrapper">
          <table className="aps-table">
            <thead>
              <tr>
                <th>S.No</th>
                <th>Name of the Programme</th>
                <th>Duration</th>
                <th>Year of Starting</th>
              </tr>
            </thead>
            <tbody>
              {pgDepts.map((prog) => (
                <tr key={prog.sno}>
                  <td>{prog.sno}</td>
                  <td>
                    <span
                      className="aps-link"
                      onClick={() => handleNavigate(prog.route)}
                    >
                      {prog.name}
                    </span>
                  </td>
                  <td>{prog.duration}</td>
                  <td>{prog.year}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <Footer />
    </>
  );
};
export default AppliedScience;
