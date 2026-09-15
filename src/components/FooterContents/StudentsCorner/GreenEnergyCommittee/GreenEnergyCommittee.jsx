import React, { useState, useEffect } from "react";
import "./GreenEnergyCommittee.css";
import Section from "../../../HomePage/Section/Section";
import Navbar from "../../../HomePage/navbar/Navbar";
import Footer from "../../../HomePage/Footer/Footer";

const defaultCommitteeData = [
  {
    policy_name: "Green Campus Policy",
    members: [
      { member_name: "Dr.V.Sangeetha (Chemical)" },
      { member_name: "Dr.A.R.Krishnaraja (Civil)" },
      { member_name: "Mr.A.Mohan Kumar (Mechanical)" },
    ],
  },
  {
    policy_name: "Environment and Energy usage Policy",
    members: [
      { member_name: "Dr.T.Logeswaran (EEE)" },
      { member_name: "Dr.T.Pradeep (Civil)" },
    ],
  },
  {
    policy_name: "Divyangan Friendliness Information Policy",
    members: [
      { member_name: "Dr.R.Rajasekar (Mechanical)" },
      { member_name: "Dr.P.Ravichandran (Mechatronics)" },
    ],
  },
  {
    policy_name: "Information Technology Policy Committee",
    members: [
      { member_name: "Dr.R.Thangarajan (CSD)" },
      { member_name: "Dr.C.S.Kanimozhiselvi (CSE)" },
    ],
  },
  {
    policy_name: "Quality Audit Committee on Energy and Environment",
    members: [
      { member_name: "Dr.P.Selvakumar (Mechanical) - Energy Audit Member" },
      { member_name: "Dr.C.Gomadurai (Chemical) - Green Audit Member" },
      { member_name: "Dr.T.Logeswaran (EEE) - Energy Audit Member" },
      { member_name: "Dr.T.Pradeep (Civil) - Environment Audit Member" },
    ],
  },
];

const GreenEnergyCommittee = () => {
  const [data, setData] = useState([]);
  const API_URL = ((typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')) ? 'http://localhost:8000' : (process.env.REACT_APP_API_URL || 'https://api.kongu.edu'));

  useEffect(() => {
    fetch(`${API_URL}/kec/green-energy-audit`)
      .then((res) => res.json())
      .then((resData) => {
        if (resData && Array.isArray(resData.policies)) {
          setData(resData.policies);
        }
      })
      .catch((err) =>
        console.error("Error fetching green energy audit committee data:", err)
      );
  }, [API_URL]);

  return (
    <>
      <Navbar />
      {/* <Section/> */}
      <div className="green-container">
        <h2>
          Institution Policy Document & Green, Energy and Environment Audit
          Committee
        </h2>
        <div className="table-wrapper">
          <table className="green-table">
            <thead>
              <tr>
                <th>Policy / Committee</th>
                <th>Members</th>
              </tr>
            </thead>
            <tbody>
              {data.map((item, index) => (
                <tr key={index}>
                  <td>{item.policy_name || item.policy}</td>
                  <td>
                    <ul>
                      {(item.members || []).map((member, i) => (
                        <li key={i}>
                          {typeof member === "string"
                            ? member
                            : member.member_name}
                        </li>
                      ))}
                    </ul>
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

export default GreenEnergyCommittee;
