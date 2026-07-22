import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Snh.css";
import Navbar from "../HomePage/navbar/Navbar";
import Footer from "../HomePage/Footer/Footer";
import Spinner from "../Spinner";

const pgPrograms = [
  { sno: 1, name: "Mathematics", route: "maths" },
  { sno: 2, name: "Physics", route: "physics" },
  { sno: 3, name: "Chemistry", route: "chemistry" },
  { sno: 4, name: "English", route: "english" },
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

const Snh = () => {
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
          const snhDepts = data.filter((d) => {
            const cat = (d.category || "").trim().toLowerCase();
            if (cat === "science & humanities" || cat.includes("science")) return true;
            const name = (d.name || "").toLowerCase();
            return name.includes("physics") || name.includes("chemistry") || name.includes("mathematics") || name.includes("english");
          });
          
          const combined = [...pgPrograms];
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

          let nextSno = combined.length + 1;
          snhDepts.forEach((d) => {
            if (!isRepresented(d.name)) {
              combined.push({
                sno: nextSno++,
                name: d.name,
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
        console.error("Error loading Science & Humanities programmes:", err);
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
      <div className="snh-container">
        <h2 className="page-title">Undergraduate Programmes</h2>
        <div className="ug-table-wrapper">
          <table className="ug-table">
            <thead>
              <tr>
                <th>S.No</th>
                <th>Name of the Programme</th>
              </tr>
            </thead>
            <tbody>
              {departments.map((prog) => (
                <tr key={prog.sno}>
                  <td>{prog.sno}</td>
                  <td>
                    <span
                      className="ug-link"
                      onClick={() => handleNavigate(prog.route)}
                    >
                      {prog.name}
                    </span>
                  </td>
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
export default Snh;
