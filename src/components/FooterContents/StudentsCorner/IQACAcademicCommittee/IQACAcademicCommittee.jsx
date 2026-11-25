import React, { useState, useEffect } from "react";
import "./IQACAcademicCommittee.css";
import "../../../IQAC/IqacComposition/IqacComposition.css";
import Navbar from "../../../HomePage/navbar/Navbar";
import Footer from "../../../HomePage/Footer/Footer";
import "../../../../App.css";
import { fetchAllAdminFaculty, fetchAllLinwaysStaffs } from "../../../../utils/linwaysApi";
import { getFormattedImageUrl } from "../../../../utils/imageHelper";

const API_URL = ((typeof window !== "undefined" && (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1"))
  ? "http://localhost:8000"
  : (process.env.REACT_APP_API_URL || "https://api.kongu.edu"));

const isStrictNameMatch = (rawA, rawB) => {
  if (!rawA || !rawB) return false;
  const clean = (s) => (s || "")
    .toLowerCase()
    .replace(/^(dr|mr|mrs|ms|prof)\.?:?\s*/i, "")
    .replace(/\s*kec\d+\s*$/i, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .trim();

  const strA = clean(rawA);
  const strB = clean(rawB);
  const normA = strA.replace(/\s+/g, "");
  const normB = strB.replace(/\s+/g, "");
  if (!normA || !normB) return false;
  if (normA === normB) return true;

  const tokensA = strA.split(/\s+/).filter(Boolean);
  const tokensB = strB.split(/\s+/).filter(Boolean);
  const mainA = tokensA.filter((t) => t.length >= 2);
  const mainB = tokensB.filter((t) => t.length >= 2);
  const initA = tokensA.filter((t) => t.length === 1);
  const initB = tokensB.filter((t) => t.length === 1);

  if (initA.length > 0 && initB.length > 0) {
    const setA = new Set(initA);
    const setB = new Set(initB);
    for (const i of setA) if (!setB.has(i)) return false;
    for (const i of setB) if (!setA.has(i)) return false;
  }

  const joinedA = mainA.slice().sort().join("");
  const joinedB = mainB.slice().sort().join("");
  if (joinedA && joinedA === joinedB) return true;

  const combinedA = mainA.join("");
  const combinedB = mainB.join("");
  if (combinedA && combinedA === combinedB) return true;

  return false;
};

const DEFAULT_MEMBERS = [
  {
    name: "Dr.R.Parameshwaran",
    role: "Chairman, IQAC",
    image: "/assets/iqac/Team/Dr.R.Parameshwaran.jpg",
    link: "https://docs.google.com/document/u/2/d/e/2PACX-1vTe3K-ddwT5IklzhB0e-tc5tqOhlwkGBJNWmRPVZDNFcd0-IeEeUkjK83plS6k8nA/pub",
  },
  {
    name: "Dr.N.Senthilnathan",
    role: "Dean, IQAC",
    image: "/assets/iqac/Team/senthilnathan.jpg",
    link: "//sites.google.com/a/kongu.edu/eee-dept/",
  },
  {
    name: "Dr.P.Nirmala devi",
    role: "Coordinator, IQAC",
    image: "/assets/iqac/Team/nirmaladevi.jpg",
    link: "https://sites.google.com/a/kongu.edu/p-nirmala-devi/",
  },
  {
    name: "Dr.P.Sundharesalingam",
    role: "Coordinator, IQAC",
    image: "/assets/iqac/Team/sundharesalingam.jpg",
    link: "https://sites.google.com/a/kongu.edu/sundaresalingam-mba/",
  },
  {
    name: "Dr.V.Surendar",
    role: "Coordinator, IQAC",
    image: "/assets/iqac/Team/surendar.jpg",
    link: "https://sites.google.com/a/kongu.edu/surendar-v/",
  },
  {
    name: "Dr.B.Venkatesan",
    role: "Coordinator, IQAC",
    image: "/assets/iqac/Team/venkatesan.jpg",
    link: "https://sites.google.com/a/kongu.edu/venkatesan-balakrishnan/",
  },
  {
    name: "Dr.P.Ravichandran",
    role: "Coordinator, IQAC",
    image: "/assets/images/faculty_images/mts/ravichandran.webp",
  },
  {
    name: "Dr.N.Sasipriyaa",
    role: "Coordinator, IQAC",
    image: "/assets/images/faculty_images/cse/sasipriyaa.webp",
  },
  {
    name: "N.Dhivya bharathi",
    role: "Coordinator, IQAC",
    image: "/assets/iqac/Team/diviya.jpg",
    link: "https://sites.google.com/a/kongu.edu/dhivya-bharathi-food-technology/",
  },
  {
    name: "K.S.Parthasarathi",
    role: "Coordinator, IQAC",
    image: "/assets/iqac/Team/placeholder.jpg",
  },
  {
    name: "E.Sowmiya",
    role: "Coordinator, IQAC",
    image: "/assets/iqac/Team/Sowmiya.jpeg",
    link: "https://docs.google.com/document/d/e/2PACX-1vQg5hECooDHuglo3a63pf6YGhu7lyC2T0hNOUQCOKm5x5_zJhdbP_9JjrtX3iqkeA/pub",
  },
  {
    name: "M.Shankar",
    role: "DataEntry Operator, IQAC",
    image: "/assets/iqac/Team/Shankar.jpeg",
  },
  {
    name: "K.Hemanath",
    role: "Office Assistant, IQAC",
    image: "/assets/iqac/Team/Hemanath.jpeg",
  },
];

const IQACAcademicCommittee = () => {
  const [members, setMembers] = useState([]);
  const [deptFacultyList, setDeptFacultyList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_URL}/kec/iqac-audit`)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        const active = data && Array.isArray(data.members)
          ? data.members.filter((m) => m.is_active !== false)
          : [];
        setMembers(active.length > 0 ? active : DEFAULT_MEMBERS);
      })
      .catch((err) => {
        console.error("Error fetching IQAC Audit Committee members:", err);
        setMembers(DEFAULT_MEMBERS);
      })
      .finally(() => setLoading(false));

    Promise.all([
      fetchAllAdminFaculty().catch(() => []),
      fetchAllLinwaysStaffs().catch(() => []),
    ]).then(([adminFac, linwaysFac]) => {
      const combined = [
        ...(Array.isArray(adminFac) ? adminFac : []),
        ...(Array.isArray(linwaysFac) ? linwaysFac : []),
      ];
      setDeptFacultyList(combined);
    });
  }, []);

  const resolveMemberImage = (member) => {
    if (member.image && member.image.startsWith("/uploads")) {
      return getFormattedImageUrl(member.image);
    }

    if (deptFacultyList.length > 0 && member.name) {
      for (const staff of deptFacultyList) {
        if (isStrictNameMatch(staff.name, member.name)) {
          const deptImg = getFormattedImageUrl(staff.image_url || staff.image);
          if (deptImg) return deptImg;
        }
      }
    }

    return getFormattedImageUrl(member.image) || "/assets/iqac/Team/placeholder.jpg";
  };

  return (
    <>
      <Navbar />
      <div className="iqac-container">
        <h2 className="page-title">IQAC, Accreditation and Academic Audit</h2>
        <div className="container" style={{ maxWidth: "1200px", margin: "1.5rem auto 0" }}>
          {loading ? (
            <div style={{ textAlign: "center", padding: "2rem", color: "#64748b" }}>Loading...</div>
          ) : members.length === 0 ? (
            <div style={{ textAlign: "center", padding: "2rem", color: "#64748b" }}>No members available.</div>
          ) : (
            <div className="row justify-content-center p-3">
              {members.map((member, index) => {
                const imgSrc = resolveMemberImage(member);
                return (
                  <div
                    key={member.id || index}
                    className="col-lg-3 col-md-4 col-sm-6 mb-4 d-flex justify-content-center"
                  >
                    <div
                      className="iqac-composition-card"
                      style={{ cursor: member.link ? "pointer" : "default" }}
                      onClick={() => member.link && window.open(member.link, "_blank")}
                    >
                      <div className="iqac-card-accent"></div>
                      <div className="iqac-profile-container">
                        <img
                          src={imgSrc}
                          alt={member.name}
                          className="iqac-profile-img"
                          onError={(e) => {
                            e.target.src =
                              "https://ui-avatars.com/api/?name=" +
                              encodeURIComponent(member.name || "IQAC") +
                              "&background=003d5b&color=fff";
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
          )}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default IQACAcademicCommittee;
