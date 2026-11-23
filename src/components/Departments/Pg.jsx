import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Pg.css";
import Navbar from "../HomePage/navbar/Navbar";
import Footer from "../HomePage/Footer/Footer";
import Spinner from "../Spinner";

const pgPrograms = [
  {
    sno: 1,
    name: "M.E Computer Science and Engineering",
    duration: "2 Years",
    year: 1999,
    route: "cse",
  },
  {
    sno: 2,
    name: "M.E. VLSI Design",
    duration: "2 Years",
    year: 2003,
    route: "ece",
  },
  {
    sno: 3,
    name: "M.E Structural Engineering",
    duration: "2 Years",
    year: 2012,
    route: "civil",
  },
  {
    sno: 4,
    name: "M.E. Robotics and Artificial Intelligence*",
    duration: "2 Years",
    year: 2027,
    route: "mts",
  },
  {
    sno: 5,
    name: "M.E. Power and Energy Engineering*",
    duration: "2 Years",
    year: 2027,
    route: "eee",
  },
  {
    sno: 6,
    name: "M.E. Materials Science and Engineering*",
    duration: "2 Years",
    year: 2027,
    route: "mech",
  },
  {
    sno: 7,
    name: "M.Tech Food Technology",
    duration: "2 Years",
    year: 2013,
    route: "foodtech",
  },
  {
    sno: 8,
    name: "M.Tech Cyber Security*",
    duration: "2 Years",
    year: 2027,
    route: "it",
  },
  {
    sno: 9,
    name: "Master of Business Administration (MBA)",
    duration: "2 Years",
    year: 1994,
    route: "mba",
  },
  {
    sno: 10,
    name: "Master of Computer Applications (MCA)",
    duration: "2 Years",
    year: 1993,
    route: "mca",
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

const Pg = () => {
  const navigate = useNavigate();

  const handleNavigate = (route) => {
    navigate(`/${route}`);
  };

  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_URL}/kec/departments`)
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          const isPgDepartment = (d) => {
            const name = (d.name || "").toLowerCase();
            if (
              name.includes("physics") ||
              name.includes("chemistry") ||
              name.includes("mathematics") ||
              name.includes("english")
            ) {
              return false;
            }
            const cat = (d.category || "").trim().toLowerCase();
            if (cat === "pg programmes") return true;
            return (
              name.includes("mba") ||
              name.includes("mca") ||
              name.includes("msc") ||
              name.includes("m.sc") ||
              name.includes("m.e") ||
              name.includes("mtech") ||
              name.includes("m.tech")
            );
          };

          const pgDepts = data.filter(isPgDepartment);
          
          const combined = [...pgPrograms];
          const isRepresented = (dbName) => {
            if (!dbName) return true;
            const norm = dbName.toLowerCase().replace(/&/g, "and").replace(/\+/g, "and").replace(/[^a-z0-9]/g, "");
            const existingKeywords = [
              "civil", "mechanical", "electronicsandcommunication", "computerscienceandengineering",
              "chemical", "electricalandelectronics", "electronicsandinstrumentation", "informationtechnology",
              "mechatronics", "foodtechnology", "automobile", "computerscienceanddesign",
              "artificialintelligenceandmachinelearning", "artificialintelligenceanddatascience",
              "architecture", "csdiss", "computersystems", "informationsystems", "softwaresystems",
              "businessadministration", "computerapplications", "scienceandhumanities",
              "mathematics", "physics", "chemistry", "english",
              "robotics", "powerandenergy", "materialsscience", "cybersecurity"
            ];
            return existingKeywords.some((kw) => norm.includes(kw));
          };

          let nextSno = combined.length + 1;
          pgDepts.forEach((d) => {
            if (!isRepresented(d.name)) {
              combined.push({
                sno: nextSno++,
                name: d.name,
                duration: "2 Years",
                year: d.created_at ? new Date(d.created_at).getFullYear() : 2026,
                route: `dept/${getSlug(d.name)}`
              });
            }
          });

          setDepartments(combined);
        } else {
          setDepartments(pgPrograms);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error loading PG programmes:", err);
        setDepartments(pgPrograms);
        setLoading(false);
      });
  }, []);

  return loading ? (
    <Spinner />
  ) : (
    <>
      {/* <Section/> */}
      <Navbar />
      <div className="pg-container">
        <h2 className="page-title">Postgraduate Programmes</h2>
        <div className="pgpage-table-wrapper">
          <table className="pgpage-table">
            <thead>
              <tr>
                <th>S.No</th>
                <th>Name of the Programme</th>
                <th>Duration</th>
                <th>Year of Starting</th>
              </tr>
            </thead>
            <tbody>
              {departments.map((prog) => (
                <tr key={prog.sno}>
                  <td>{prog.sno}</td>
                  <td>
                    <span
                      className="pg-link"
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
          <div style={{ textAlign: "right", fontStyle: "italic", fontSize: "13px", color: "#64748b", marginTop: "12px" }}>
            * - Subject to approval
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};
export default Pg;
