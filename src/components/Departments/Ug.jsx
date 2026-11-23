import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Ug.css";
import Footer from "../HomePage/Footer/Footer";
import Navbar from "../HomePage/navbar/Navbar";
import Spinner from "../Spinner";
import "../../App.css";

const ugProgrammes = [
  {
    sno: 1,
    name: "B.E Civil Engineering",
    duration: "4 Years",
    year: 1984,
    route: "civil",
  },
  {
    sno: 2,
    name: "B.E Mechanical Engineering",
    duration: "4 Years",
    year: 1984,
    route: "mech",
  },
  {
    sno: 3,
    name: "B.E Electronics and Communication Engineering",
    duration: "4 Years",
    year: 1984,
    route: "ece",
  },
  {
    sno: 4,
    name: "B.E Computer Science and Engineering",
    duration: "4 Years",
    year: 1988,
    route: "cse",
  },
  {
    sno: 5,
    name: "B.Tech Chemical Engineering",
    duration: "4 Years",
    year: 1994,
    route: "chem",
  },
  {
    sno: 6,
    name: "B.E Electrical and Electronics Engineering",
    duration: "4 Years",
    year: 1994,
    route: "eee",
  },
  {
    sno: 7,
    name: "B.E Electronics and Instrumentation Engineering",
    duration: "4 Years",
    year: 1998,
    route: "eie",
  },
  {
    sno: 8,
    name: "B.E. Electronics Engineering (VLSI Design and Technology)*",
    duration: "4 Years",
    year: 2027,
    route: "ece",
  },
  {
    sno: 9,
    name: "B.Tech Information Technology",
    duration: "4 Years",
    year: 1998,
    route: "it",
  },
  {
    sno: 10,
    name: "B.E Mechatronics Engineering",
    duration: "4 Years",
    year: 1999,
    route: "mts",
  },
  {
    sno: 11,
    name: "B.Tech Food Technology",
    duration: "4 Years",
    year: 2006,
    route: "foodtech",
  },
  {
    sno: 12,
    name: "B.E Automobile Engineering",
    duration: "4 Years",
    year: 2015,
    route: "auto",
  },
  {
    sno: 13,
    name: "B.E Computer Science and Design",
    duration: "4 Years",
    year: 2021,
    route: "csd",
  },
  {
    sno: 14,
    name: "B.Tech Artificial Intelligence and Machine Learning",
    duration: "4 Years",
    year: 2021,
    route: "aiml",
  },
  {
    sno: 15,
    name: "B.Tech Artificial Intelligence and Data Science",
    duration: "4 Years",
    year: 2021,
    route: "aids",
  },
  {
    sno: 16,
    name: "B.Arch",
    duration: "5 Years",
    year: 2015,
    route: "architecture",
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

const Ug = () => {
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
          const isUgDepartment = (d) => {
            const name = (d.name || "").toLowerCase();
            if (
              name.includes("mba") ||
              name.includes("mca") ||
              name.includes("msc") ||
              name.includes("m.sc") ||
              name.includes("m.e") ||
              name.includes("mtech") ||
              name.includes("physics") ||
              name.includes("chemistry") ||
              name.includes("mathematics") ||
              name.includes("english") ||
              name.includes("bsc")
            ) {
              return false;
            }
            const cat = (d.category || "").trim().toLowerCase();
            if (cat === "ug programmes") return true;
            if (!d.category) {
              return name.includes("b.e") || name.includes("b.tech") || name.includes("be ") || name.includes("btech");
            }
            return false;
          };

          const ugDepts = data.filter(isUgDepartment);
          
          const combined = [...ugProgrammes];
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
              "mathematics", "physics", "chemistry", "english", "vlsi", "electronicsengineering"
            ];
            return existingKeywords.some((kw) => norm.includes(kw));
          };

          let nextSno = combined.length + 1;
          ugDepts.forEach((d) => {
            if (!isRepresented(d.name)) {
              combined.push({
                sno: nextSno++,
                name: d.name,
                duration: "4 Years",
                year: d.created_at ? new Date(d.created_at).getFullYear() : 2026,
                route: `dept/${getSlug(d.name)}`
              });
            }
          });

          setDepartments(combined);
        } else {
          setDepartments(ugProgrammes);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error loading UG programmes:", err);
        setDepartments(ugProgrammes);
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
        <h2 className="page-title">Undergraduate Programmes</h2>
        <div className="ugpage-table-wrapper">
          <table className="ugpage-table">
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
                      className="ugpage-link"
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

export default Ug;
