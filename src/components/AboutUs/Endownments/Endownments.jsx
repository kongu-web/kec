import React, { useEffect, useState } from "react";
import "./Endownments.css";
import Section from "../../HomePage/Section/Section";
import Navbar from "../../HomePage/navbar/Navbar";
import Footer from "../../HomePage/Footer/Footer";
import Spinner from "../../Spinner";
import "../../../App.css";

const API_URL = ((typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')) ? 'http://localhost:8000' : (process.env.REACT_APP_API_URL || 'https://api.kongu.edu'));

const studentAwards = [
  [
    "CEEDEE's Award",
    "Venbro Polymers",
    "Best Overall Outgoing Student BE (Boy)",
  ],
  [
    "T.M. Periyathambi Gounder Award",
    "KVITT",
    "Best Overall Outgoing Student BE (Girl)",
  ],
  ["R. Pongianna Gounder Award", "R. Pongianna Gounder", "Best Student CSE"],
  [
    "P.C. Palanisamy Award",
    "P.C. Palanisamy, Patron Member, KVITT",
    "Best Student MBA",
  ],
  [
    "Vishal Bharath M. Murugesan Award",
    "Vishal Bharath M. Murugesan, Patron Member, KVITT",
    "Best Student MCA",
  ],
  [
    "C.R. Nallasamy Gounder Award",
    "KVITT",
    "Best Overall Student in BSc Programme",
  ],
  [
    "Masimalai Rangasamy Gounder Award",
    "V.R. Sivasubramamian, Patron Member, KVITT",
    "Differently Abled Student",
  ],
  [
    "E.R. Rangasamy Gounder Award",
    "E.R. Kaarthikeyan, Patron Member, KVITT",
    "Differently Abled Student",
  ],
  [
    "Dr. K.Kaliannan Memorial Award",
    "Dr. K.Senkottuvelan, Patron Member, KVITT",
    "Differently Abled Student",
  ],
  [
    "Dr. A.M. Natarajan Award",
    "A.M. Natarajan, Former Principal/KEC",
    "Scholarship for Physically Challenged",
  ],
  [
    "Jeya Visvesvaran Award",
    "V. Hariharan, Engineering Consultant, Chennai",
    "Best BE Final Year Project Civil",
  ],
  [
    "Dr. H. Visvesvaran Award",
    "V. Hariharan, Engineering Consultant, Chennai",
    "Best BE Final year Project in Mechatronics",
  ],
  [
    "Chancellor Viswanathan Gold Medal Award",
    "G.Viswanathan, Chancellor, VIT University",
    "Best Outgoing Student",
  ],
  [
    "Late Dr. G.M. Shanmugam D.Ortho Award",
    "Dr.Shanmugam",
    "Best Overall Student in Extra-Curricular Activities",
  ],
  [
    "NSIT M. Murugesan Award",
    "Dr. M. Murugesan, Former Patron Member, KVITT",
    "Best Co-ordinated Placement Team",
  ],
  [
    "Dr. A.M. Natarajan Award",
    "A.M. Natarajan, Former Principal-KEC",
    "Best Overall Sports Person (Boy and Girl)",
  ],
  [
    "Late V.K. Muthusamy Special Award",
    "Late V.K. Muthusamy, Patron Member, KVITT",
    "Best Creative Writing in English and Tamil",
  ],
];

const facultyAwards = [
  [
    "U.R. Chinnusamy Gounder Award",
    "U.R. Chinnusamy Gounder",
    "Best Faculty in Civil",
  ],
  [
    "SKM. Maeilanandhan Award",
    "SKM. Maeilanandhan, Patron Member, KVITT",
    "Best Faculty in Mechanical",
  ],
  ["V.S. Kittusamy Award", "KVITT", "Best Faculty in Mechatronics"],
  ["M.N. Palanisamy Gounder Award", "P. Shanmugam", "Best Faculty in EEE"],
  ["M.N. Palanisamy Gounder Award", "P. Shanmugam", "Best Faculty in EIE"],
  ["V.S. Kittusamy Award", "KVITT", "Best Faculty in ECE"],
  [
    "Dr. M. Shanmuga Vadivu Award",
    "Dr. M. Shanmuga Vadivu",
    "Best Faculty in CSE",
  ],
  ["V.S. Kittusamy Award", "KVITT", "Best Faculty in IT"],
  ["T.C. Palanisamy Award", "KVITT", "Best Faculty in Chemical"],
  ["T.C. Palanisamy Award", "KVITT", "Best Faculty in Food Technology"],
  ["T.C. Palanisamy Award", "KVITT", "Best Faculty in S&H"],
  ["V.S. Kittusamy Award", "KVITT", "Best Faculty in MBA"],
  [
    "KEC Old Students and KVB Award",
    "KEC Old Students A/c , Karur Vysya Bank",
    "Best Faculty in MCA",
  ],
  [
    "Dr. A.M. Natarajan Award",
    "A.M. Natarajan, Former Principal-KEC",
    "Best Researcher Award",
  ],
  ["T.C. Palanisamy Award", "KVITT", "Best Faculty in CT - UG"],
  ["T.C. Palanisamy Award", "KVITT", "Best Faculty in CT - PG"],
];

const Endowments = () => {
  const [students, setStudents] = useState(studentAwards);
  const [faculty, setFaculty] = useState(facultyAwards);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const api_url = process.env.REACT_APP_API_URL || '';

    fetch(`${api_url}/kec/endowments`)
      .then(res => {
        if (!res.ok) throw new Error("Failed to fetch endowments");
        return res.json();
      })
      .then(data => {
        if (Array.isArray(data) && data.length > 0) {
          // Sort items so newly added records are reflected on the top
          const sortedData = [...data].sort((a, b) => {
            // 1. If order_num is defined and distinct, respect order_num ASC
            if (a.order_num !== undefined && b.order_num !== undefined && a.order_num !== b.order_num) {
              return a.order_num - b.order_num;
            }
            // 2. Newly added items (e.g. id 38 or id > 33) appear on top
            const aIsNew = (a.id === 38 || a.id > 33) ? 1 : 0;
            const bIsNew = (b.id === 38 || b.id > 33) ? 1 : 0;
            if (aIsNew !== bIsNew) return bIsNew - aIsNew;
            return (a.id || 0) - (b.id || 0);
          });

          const studentList = sortedData
            .filter(item => item.category === "student")
            .map(item => [item.award_name, item.instituted_by, item.granted_for]);
          const facultyList = sortedData
            .filter(item => item.category === "faculty")
            .map(item => [item.award_name, item.instituted_by, item.granted_for]);
          
          if (studentList.length > 0) setStudents(studentList);
          if (facultyList.length > 0) setFaculty(facultyList);
        }
      })
      .catch(err => {
        console.log("Could not load endowments from DB, displaying static only", err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return loading ? (
    <Spinner />
  ) : (
    <>
      {/* <Section/> */}
      <Navbar />
      <div className="endowments-container">
        <h1 className="page-title">Endowments</h1>

        <h2 className="sub-heading">For Students</h2>
        <table className="endowments-table">
          <thead>
            <tr>
              <th>S.No</th>
              <th>Name of the Award</th>
              <th>Instituted by</th>
              <th>Granted for</th>
            </tr>
          </thead>
          <tbody>
            {students.map((row, index) => (
              <tr key={index}>
                <td>{index + 1}</td>
                <td>{row[0]}</td>
                <td>{row[1]}</td>
                <td>{row[2]}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <h2 className="sub-heading">For Faculty</h2>
        <table className="endowments-table">
          <thead>
            <tr>
              <th>S.No</th>
              <th>Name of the Award</th>
              <th>Instituted by</th>
              <th>Granted for</th>
            </tr>
          </thead>
          <tbody>
            {faculty.map((row, index) => (
              <tr key={index}>
                <td>{index + 1}</td>
                <td>{row[0]}</td>
                <td>{row[1]}</td>
                <td>{row[2]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Footer />
    </>
  );
};

export default Endowments;
