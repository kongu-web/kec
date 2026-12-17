import React, { useEffect, useState } from "react";
import "./Endownments.css";
import Section from "../../HomePage/Section/Section";
import Navbar from "../../HomePage/navbar/Navbar";
import Footer from "../../HomePage/Footer/Footer";
import Spinner from "../../Spinner";
import "../../../App.css";
import { fetchJsonWithFallback } from "../../../config/api";

const Endowments = () => {
  const [students, setStudents] = useState([]);
  const [faculty, setFaculty] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    fetchJsonWithFallback('/kec/endowments')
      .then(({ data }) => {
        if (!mounted) return;
        if (Array.isArray(data) && data.length > 0) {
          // Sort items so newly added records are reflected on the top
          const sortedData = [...data].sort((a, b) => {
            if (a.order_num !== undefined && b.order_num !== undefined && a.order_num !== b.order_num) {
              return a.order_num - b.order_num;
            }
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

          setStudents(studentList);
          setFaculty(facultyList);
        }
      })
      .catch(err => {
        console.error("Could not load endowments from DB:", err);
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
