import React, { useState, useEffect } from "react";
import "./Library.css";
import Spinner from "../../../Spinner";

import Footer from "../../../HomePage/Footer/Footer";
import Section from "../../../HomePage/Section/Section";
import Navbar from "../../../HomePage/navbar/Navbar";

const API_URL = ((typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')) ? 'http://localhost:8000' : (process.env.REACT_APP_API_URL || 'https://api.kongu.edu'));

const defaultBookCollections = [
  { department: "Civil Engineering", title: 2501, volume: 6228 },
  { department: "Mechanical Engineering", title: 2956, volume: 6415 },
  { department: "Automobile Engineering", title: 745, volume: 2656 },
  { department: "Mechatronics Engineering", title: 2092, volume: 4636 },
  { department: "Chemical Engineering", title: 2216, volume: 4812 },
  { department: "Food Technology", title: 1746, volume: 3972 },
  { department: "Electronics and Communication Engineering", title: 2390, volume: 6366 },
  { department: "Electrical and Electronics Engineering", title: 2294, volume: 5521 },
  { department: "Electronics and Instrumentation Engineering", title: 2011, volume: 4707 },
  { department: "Computer Science and Engineering", title: 2615, volume: 5760 },
  { department: "Information Technology", title: 1977, volume: 4768 },
  { department: "Artificial Intelligence and Machine Learning", title: 415, volume: 1685 },
  { department: "Artificial Intelligence and Data Science", title: 397, volume: 1658 },
  { department: "Computer Science and Design", title: 480, volume: 1343 },
  { department: "B.Sc", title: 2811, volume: 6204 },
  { department: "M.Sc", title: 252, volume: 611 },
  { department: "Science and Humanities", title: 4376, volume: 9394 },
  { department: "Master of Computer Applications", title: 4087, volume: 9606 },
  { department: "Master of Business Administration", title: 4415, volume: 9878 },
  { department: "PG Courses in Engineering", title: 763, volume: 1779 },
];

const defaultNationalJournals = [
  { dept: "CIVIL", course: "B.E.CIVIL, ME-SE", no_of_journals: 4 },
  { dept: "MECHANICAL/ MECHATRONICS/ AUTOMOBILE", course: "B.E.MECH, B.E.MTS, B.E.AUTO", no_of_journals: 6 },
  { dept: "CHEMICAL/ FOOD TECH", course: "B.Tech.Chem, B.Tech.FT, M.Tech.FT", no_of_journals: 6 },
  { dept: "ECE / EEE / EIE", course: "B.E.ECE, M.E. VLSI, B.E.EEE, B.E.EIE", no_of_journals: 6 },
  { dept: "CSE / IT/ AI/ CSD/ BSC/ MSC/ MCA", course: "B.E.CSE, M.E.CSE, B.Tech.IT, B.Tech.AIDS, B.Tech. AIML, B.E.CSD, B.Sc.CSD, B.Sc.IS, B.Sc.SS, M.Sc.SS, MCA", no_of_journals: 8 },
  { dept: "MBA", course: "MBA", no_of_journals: 5 },
  { dept: "SCIENCE & HUMANITIES", course: "MATHS, PHYSICS, CHEMISTRY, ENGLISH", no_of_journals: 7 },
];

const defaultDigitalResources = [
  { resource_name: "IEEE ASPP", total_journals: 230 },
  { resource_name: "EBSCO-BSE", total_journals: 7537 },
  { resource_name: "ELSEVIER: Computer Science", total_journals: 139 },
  { resource_name: "ELSEVIER: Engineering", total_journals: 230 },
  { resource_name: "ELSEVIER: Mathematics", total_journals: 95 },
  { resource_name: "ELSEVIER: Chemical Engineering", total_journals: 105 },
  { resource_name: "ELSEVIER: Materials Science", total_journals: 163 },
  { resource_name: "SPRINGER NATURE: Engineering", total_journals: 188 },
  { resource_name: "SPRINGER NATURE-Computer Science", total_journals: 101 },
  { resource_name: "SPRINGER NATURE:Chemistry and Materials Science", total_journals: 190 },
  { resource_name: "SPRINGER NATURE: Mathematics and Statistics", total_journals: 204 },
  { resource_name: "SPRINGER NATURE: Physics and Astronomy", total_journals: 109 },
  { resource_name: "SPRINGER NATURE: Energy, Education, Business, Biomedical,Earth and Environment", total_journals: 10 },
];

const defaultFacilityCategories = [
  {
    category_key: "ebooks",
    title: "E-Books",
    columns: [
      { key: "col1", label: "Publisher" },
      { key: "col2", label: "No. of E-Books" }
    ]
  },
  {
    category_key: "plagiarism_tools",
    title: "Plagiarism Check Tools",
    columns: [
      { key: "col1", label: "Tool" },
      { key: "col2", label: "Count" }
    ]
  },
  {
    category_key: "digimate_nptel",
    title: "Digimate - NPTEL",
    columns: [
      { key: "col1", label: "Platform" },
      { key: "col2", label: "Details" }
    ]
  },
  {
    category_key: "impaired_students",
    title: "Reading Facility for Partially Impaired Students",
    columns: [
      { key: "col1", label: "Facility" },
      { key: "col2", label: "Access" }
    ]
  },
  {
    category_key: "remote_access",
    title: "Remote Access",
    columns: [
      { key: "col1", label: "Platform" },
      { key: "col2", label: "Access Type" }
    ]
  }
];

const defaultFacilityItems = [
  { category_key: "ebooks", data: { col1: "SPRINGER E-BOOKS", col2: "3707" } },
  { category_key: "plagiarism_tools", data: { col1: "Originality Check, Turnitin Originality", col2: "1" } },
  { category_key: "digimate_nptel", data: { col1: "NPTEL PDF Lecturers", col2: "56647" } },
  { category_key: "impaired_students", data: { col1: "Lex Scanner", col2: "1 Access" } },
  { category_key: "remote_access", data: { col1: "INFED – Shibboleth", col2: "Multi Access" } }
];

const defaultStaffIncharge = [
  { id: 1, name: "Dr.P.Karthikeyan", department: "MBA", designation: "Professor In-charge - Library" }
];

const defaultStaffMembers = [
  { id: 1, name: "Dr. S. ARJUNAN", qualification: "MA., M.Lib.I.Sc., M.Phil., Ph.D.", designation: "LIBRARIAN (As.P)" },
  { id: 2, name: "Mr. D. SHANMUGASUNDARAM", qualification: "MA., M.Lib.I.Sc., M.Phil., PGDCA.", designation: "DEPUTY LIBRARIAN" },
  { id: 3, name: "Mr. S. JAGANATHAN", qualification: "BA., M.Lib.I.Sc., PGDCA.", designation: "DEPUTY LIBRARIAN" },
  { id: 4, name: "Mr. C. SWAMINATHAN", qualification: "B.Com., M.Lib.I.Sc., DPCS.", designation: "ASSISTANT LIBRARIAN" },
  { id: 5, name: "Mr. R. THANGARAJ", qualification: "B.Com., M.Lib.I.Sc.", designation: "LIB. ASST. (SL.G)" },
  { id: 6, name: "Mr. S. SURESH", qualification: "C.Lib.I.Sc.", designation: "LIBRARY ASSISTANT (SR.G)" },
  { id: 7, name: "Mr. S. SHANMUGAM", qualification: "C.Lib.I.Sc.", designation: "LIBRARY ASSISTANT" },
  { id: 8, name: "Ms. N. GOMATHIPRIYA", qualification: "M.Sc., B.Lib.I.Sc.", designation: "LIBRARY ASSISTANT (SR.G)" },
  { id: 9, name: "Mr. K. DURAISWAMI", qualification: "T/W BOTH HIGHER/SHORT HAND (English Jr.)", designation: "DATA ENTRY OPERATOR (SR.G)" },
  { id: 10, name: "Mr. V. NANDHAKUMAR", qualification: "B.Com (CS)", designation: "LIBRARY ASSISTANT (L1)" },
  { id: 11, name: "Ms. M. SATHYA", qualification: "B.A", designation: "LIBRARY ASSISTANT (L1)" },
  { id: 12, name: "Mr. J. KARTHIK", qualification: "BBA", designation: "TECHNICAL ASSISTANT" },
];

const defaultAreaCollections = [
  { id: 1, category: "Area", label: "Library Area (Total)", value: "3,286 sqm", sort_order: 1 },
  { id: 2, category: "Books", label: "Volumes", value: "97,999", sort_order: 2 },
  { id: 3, category: "Books", label: "Titles", value: "41,539", sort_order: 3 },
  { id: 4, category: "Periodicals", label: "Journals", value: "42", sort_order: 4 },
  { id: 5, category: "Periodicals", label: "Magazines", value: "20", sort_order: 5 }
];

const defaultResourceValues = [
  { id: 1, resource_name: "Value of Books", value: "Rs. 6.08 Crore", sort_order: 1 },
  { id: 2, resource_name: "Value of Journals", value: "Rs. 2.56 Lakhs", sort_order: 2 },
  { id: 3, resource_name: "Value of Back Volumes (bounded Volumes)", value: "Rs. 4.10 Crore", sort_order: 3 },
  { id: 4, resource_name: "Value of Digital & Other Resources", value: "Rs. 4.25 Lakhs", sort_order: 4 },
  { id: 5, resource_name: "E-Resources", value: "Rs.32.82 Lakhs", sort_order: 5 },
  { id: 6, resource_name: "Plagiarism Check Tools", value: "10.67 Lakhs", sort_order: 6 }
];

const defaultResourceNumbers = [
  { id: 1, resource_name: "Total No. of Newspapers Subscribed", count_value: "10", sub_text: null, sort_order: 1 },
  { id: 2, resource_name: "Total No. of Back Volumes", count_value: "9,212", sub_text: null, sort_order: 2 },
  { id: 3, resource_name: "No. of Book Bank Books", count_value: "7,087", sub_text: null, sort_order: 3 },
  { id: 4, resource_name: "No. of Online Journals Subscription", count_value: "9,301", sub_text: null, sort_order: 4 },
  { id: 5, resource_name: "Other Digital Resources", count_value: "7,850", sub_text: "(Including Book CDs/Audio/Video)", sort_order: 5 },
  { id: 6, resource_name: "Ph.D Thesis", count_value: "501", sub_text: null, sort_order: 6 }
];

const Library = () => {
  const [activeSection, setActiveSection] = useState("Home");

  const handleNavClick = (section) => {
    setActiveSection(section);
  };

  const [loading, setLoading] = useState(true);
  const [bookCollections, setBookCollections] = useState(defaultBookCollections);
  const [nationalJournals, setNationalJournals] = useState(defaultNationalJournals);
  const [digitalResources, setDigitalResources] = useState(defaultDigitalResources);
  const [facilityCategories, setFacilityCategories] = useState(defaultFacilityCategories);
  const [facilityItems, setFacilityItems] = useState(defaultFacilityItems);
  const [staffIncharge, setStaffIncharge] = useState(defaultStaffIncharge);
  const [staffMembers, setStaffMembers] = useState(defaultStaffMembers);
  const [areaCollections, setAreaCollections] = useState(defaultAreaCollections);
  const [resourceValues, setResourceValues] = useState(defaultResourceValues);
  const [resourceNumbers, setResourceNumbers] = useState(defaultResourceNumbers);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1800);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const fetchLibraryData = async () => {
      try {
        const [bRes, jRes, dRes, fCatRes, fItemRes, sIncRes, sMemRes, aColRes, rValRes, rNumRes] = await Promise.allSettled([
          fetch(`${API_URL}/kec/library/book-collections`),
          fetch(`${API_URL}/kec/library/national-journals`),
          fetch(`${API_URL}/kec/library/digital-resources`),
          fetch(`${API_URL}/kec/library/facility-categories`),
          fetch(`${API_URL}/kec/library/facility-items`),
          fetch(`${API_URL}/kec/library/staff-incharge`),
          fetch(`${API_URL}/kec/library/staff-members`),
          fetch(`${API_URL}/kec/library/area-collections`),
          fetch(`${API_URL}/kec/library/resource-values`),
          fetch(`${API_URL}/kec/library/resource-numbers`),
        ]);

        if (bRes.status === "fulfilled" && bRes.value.ok) {
          const bData = await bRes.value.json();
          if (Array.isArray(bData) && bData.length > 0) setBookCollections(bData);
        }

        if (jRes.status === "fulfilled" && jRes.value.ok) {
          const jData = await jRes.value.json();
          if (Array.isArray(jData) && jData.length > 0) setNationalJournals(jData);
        }

        if (dRes.status === "fulfilled" && dRes.value.ok) {
          const dData = await dRes.value.json();
          if (Array.isArray(dData) && dData.length > 0) setDigitalResources(dData);
        }

        if (fCatRes.status === "fulfilled" && fCatRes.value.ok) {
          const catData = await fCatRes.value.json();
          if (Array.isArray(catData) && catData.length > 0) setFacilityCategories(catData);
        }

        if (fItemRes.status === "fulfilled" && fItemRes.value.ok) {
          const itemData = await fItemRes.value.json();
          if (Array.isArray(itemData) && itemData.length > 0) setFacilityItems(itemData);
        }

        if (sIncRes.status === "fulfilled" && sIncRes.value.ok) {
          const incData = await sIncRes.value.json();
          if (Array.isArray(incData) && incData.length > 0) setStaffIncharge(incData);
        }

        if (sMemRes.status === "fulfilled" && sMemRes.value.ok) {
          const memData = await sMemRes.value.json();
          if (Array.isArray(memData) && memData.length > 0) setStaffMembers(memData);
        }

        if (aColRes.status === "fulfilled" && aColRes.value.ok) {
          const aData = await aColRes.value.json();
          if (Array.isArray(aData) && aData.length > 0) setAreaCollections(aData);
        }

        if (rValRes.status === "fulfilled" && rValRes.value.ok) {
          const vData = await rValRes.value.json();
          if (Array.isArray(vData) && vData.length > 0) setResourceValues(vData);
        }

        if (rNumRes.status === "fulfilled" && rNumRes.value.ok) {
          const nData = await rNumRes.value.json();
          if (Array.isArray(nData) && nData.length > 0) setResourceNumbers(nData);
        }
      } catch (err) {
        console.warn("Using default library fallback data:", err);
      }
    };

    fetchLibraryData();
  }, []);

  return loading ? (
    <Spinner />
  ) : (
    <>
      {/* <Section/> */}
      <Navbar />
      <div className="library-wrapper">
        <h1 className="page-title">Central Library</h1>
        <nav className="library-nav">
          {[
            "Home",
            "Sections",
            "Journals & Magazines",
            "Digital Library",
            "Institutional Memberships",
            "Circulation Information",
            "Rules",
            "Staff",
            "Contact Us",
          ].map((item, index) =>
            item === "AUERC" ? (
              <a
                key={index}
                href="https://access.auerc.com/keca"
                target="_blank"
                rel="noopener noreferrer"
                className="nav-button"
              >
                {item}
              </a>
            ) : (
              <button
                key={index}
                onClick={() => handleNavClick(item)}
                className={`nav-button ${
                  activeSection === item ? "active" : ""
                }`}
              >
                {item}
              </button>
            ),
          )}
        </nav>

        {activeSection === "Home" && (
          <section className="library-section">
            <p>
              Welcome to the Central Library which is one of the central support
              services of KEC. The Central Library is well equipped with modern
              facilities and resources in the form of On-line databases,
              e-books, e-journals, theses, back volumes etc. The library
              homepage provides access to various full-text & bibliographic
              databases & e-journals.
            </p>
            <p>
              The Library transactions are carried out using RFID and Bar Code
              Technology. It features KOHA automation software and Web OPAC for
              online search. The catalogue is accessible via intranet and
              internet. 42 CCTV cameras ensure security and discipline in the
              library.
            </p>

            <h3>Vision</h3>
            <p>
              To become one of the pioneer Science and Engineering Libraries in
              the world in the field of information resources, management, and
              technology applications.
            </p>

            <h3>Mission</h3>
            <p>
              To utilize available learning resources effectively and create new
              resources and modernize library operations to create technically
              vibrant and quality professionals.
            </p>

            <h3>Library Area and Collections</h3>
            <ul className="library-bullet-list">
              {areaCollections.filter(i => (i.category || '').toLowerCase() === 'area').length > 0 ? (
                areaCollections.filter(i => (i.category || '').toLowerCase() === 'area').map((item, idx) => (
                  <li key={item.id || idx}>
                    <strong>{item.label}:</strong> {item.value}
                  </li>
                ))
              ) : (
                <li>
                  <strong>Library Area (Total):</strong> 3,286 sqm
                </li>
              )}
            </ul>

            <h4>Collections</h4>
            <ul className="library-bullet-list">
              {(() => {
                const nonAreaItems = areaCollections.filter(i => (i.category || '').toLowerCase() !== 'area');
                if (nonAreaItems.length === 0) {
                  return (
                    <>
                      <li><strong>Books:</strong></li>
                      <ul className="library-bullet-list">
                        <li>Volumes: 97,999</li>
                        <li>Titles: 41,539</li>
                      </ul>
                      <li><strong>Periodicals:</strong></li>
                      <ul className="library-bullet-list">
                        <li>Journals: 42</li>
                        <li>Magazines: 20</li>
                      </ul>
                    </>
                  );
                }

                const groups = nonAreaItems.reduce((acc, item) => {
                  const cat = item.category || 'General';
                  if (!acc[cat]) acc[cat] = [];
                  acc[cat].push(item);
                  return acc;
                }, {});

                return Object.entries(groups).map(([catName, items]) => (
                  <React.Fragment key={catName}>
                    <li>
                      <strong>{catName}:</strong>
                    </li>
                    <ul className="library-bullet-list">
                      {items.map((it, idx) => (
                        <li key={it.id || idx}>
                          {it.label}: {it.value}
                        </li>
                      ))}
                    </ul>
                  </React.Fragment>
                ));
              })()}
            </ul>
            <h3>Details of Library Book</h3>
            <div className="library-table-container">
              <table className="mainlibrary-table">
                <thead className="mainlibrary-table-thead">
                  <tr>
                    <th>Sl.No.</th>
                    <th>Department</th>
                    <th>Title</th>
                    <th>Volume</th>
                  </tr>
                </thead>
                <tbody>
                  {bookCollections.map((row, i) => (
                    <tr key={row.id || i}>
                      <td>{i + 1}</td>
                      <td>{row.department}</td>
                      <td>{Number(row.title).toLocaleString('en-IN')}</td>
                      <td>{Number(row.volume).toLocaleString('en-IN')}</td>
                    </tr>
                  ))}
                  <tr style={{ fontWeight: "bold", backgroundColor: "#f9f9f9" }}>
                    <td></td>
                    <td>Total</td>
                    <td>{bookCollections.reduce((acc, curr) => acc + (Number(curr.title) || 0), 0).toLocaleString('en-IN')}</td>
                    <td>{bookCollections.reduce((acc, curr) => acc + (Number(curr.volume) || 0), 0).toLocaleString('en-IN')}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h3>National Journal Clusterwise</h3>
            <div className="library-table-container">
              <table className="mainlibrary-table library-legacy-table">
                <thead className="mainlibrary-table-thead">
                  <tr>
                    <th>Sl.No</th>
                    <th>Dept</th>
                    <th>Course</th>
                    <th>No.of Journals</th>
                  </tr>
                </thead>
                <tbody>
                  {nationalJournals.map((row, i) => (
                    <tr key={row.id || i}>
                      <td>{i + 1}</td>
                      <td>{row.dept}</td>
                      <td>{row.course}</td>
                      <td>{row.no_of_journals ?? row.noOfJournals}</td>
                    </tr>
                  ))}
                  <tr style={{ fontWeight: "bold", backgroundColor: "#f9f9f9" }}>
                    <td></td>
                    <td>Total</td>
                    <td></td>
                    <td>{nationalJournals.reduce((acc, curr) => acc + (Number(curr.no_of_journals ?? curr.noOfJournals ?? 0)), 0)}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h3>Digital Resources</h3>
            <div className="library-table-container">
              <table className="mainlibrary-table">
                <thead className="mainlibrary-table-thead">
                  <tr>
                    <th>S.No</th>
                    <th>Resources</th>
                    <th>Total No. of Journals</th>
                  </tr>
                </thead>
                <tbody>
                  {digitalResources.map((row, i) => (
                    <tr key={row.id || i}>
                      <td>{i + 1}</td>
                      <td>{row.resource_name || row.resourceName}</td>
                      <td>{Number(row.total_journals ?? row.totalJournals ?? 0).toLocaleString('en-IN')}</td>
                    </tr>
                  ))}
                  <tr style={{ fontWeight: "bold", backgroundColor: "#f9f9f9" }}>
                    <td></td>
                    <td>TOTAL</td>
                    <td>{digitalResources.reduce((acc, curr) => acc + (Number(curr.total_journals ?? curr.totalJournals ?? 0)), 0).toLocaleString('en-IN')}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* <h4>SELF Subscription</h4>
            <div className="library-table-container">
              <table className="mainlibrary-table">
                <thead className="mainlibrary-table-thead">
                  <tr>
                    <th>S.No</th>
                    <th>Publisher's Platform</th>
                    <th>No. of E-Journals</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>5</td>
                    <td>IEEE ASPP </td>
                    <td>230</td>
                  </tr>
                  <tr>
                    <td>6</td>
                    <td>EBSCO - Business Source Elite</td>
                    <td>7537</td>
                  </tr>
                  <tr>
                    <td></td>
                    <td>
                      <strong>Total</strong>
                    </td>
                    <td>
                      <strong>10793</strong>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div> */}

            {facilityCategories.map((cat) => {
              const items = facilityItems.filter((item) => item.category_key === cat.category_key);
              const showSNo = cat.category_key === "ebooks" || cat.columns?.length > 2;
              return (
                <React.Fragment key={cat.category_key || cat.id}>
                  <h4>{cat.title}</h4>
                  <div className="library-table-container">
                    <table className="mainlibrary-table">
                      <thead className="mainlibrary-table-thead">
                        <tr>
                          {showSNo && <th>S.No</th>}
                          {cat.columns && cat.columns.map((col, idx) => (
                            <th key={col.key || idx}>{col.label}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {items.length === 0 ? (
                          <tr>
                            <td colSpan={(cat.columns?.length || 2) + (showSNo ? 1 : 0)} style={{ textAlign: "center", color: "#888" }}>
                              No records currently available.
                            </td>
                          </tr>
                        ) : (
                          items.map((rowItem, rIdx) => (
                            <tr key={rowItem.id || rIdx}>
                              {showSNo && <td>{rIdx + 1}</td>}
                              {cat.columns && cat.columns.map((col, cIdx) => (
                                <td key={col.key || cIdx}>
                                  {rowItem.data ? (rowItem.data[col.key] || "—") : "—"}
                                </td>
                              ))}
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>
                </React.Fragment>
              );
            })}

            <h3>LIBRARY RESOURCES (Values)</h3>
            <ul className="library-bullet-list">
              {resourceValues && resourceValues.length > 0 ? (
                resourceValues.map((item, idx) => (
                  <li key={item.id || idx}>
                    {item.resource_name.includes(":") ? item.resource_name : `${item.resource_name}:`} {item.value}
                  </li>
                ))
              ) : (
                <>
                  <li>Value of Books: Rs. 6.08 Crore</li>
                  <li>Value of Journals: Rs. 2.56 Lakhs</li>
                  <li>Value of Back Volumes (bounded Volumes): Rs. 4.10 Crore</li>
                  <li>Value of Digital & Other Resources: Rs. 4.25 Lakhs</li>
                  <li>E-Resources : Rs.32.82 Lakhs</li>
                  <li>Plagiarism Check Tools : 10.67 Lakhs</li>
                </>
              )}
            </ul>

            <h3>LIBRARY RESOURCES (In Numbers)</h3>
            <ul className="library-bullet-list">
              {resourceNumbers && resourceNumbers.length > 0 ? (
                resourceNumbers.map((item, idx) => (
                  <li key={item.id || idx}>
                    {item.resource_name.includes(":") ? item.resource_name : `${item.resource_name}:`} {item.count_value}
                    {item.sub_text && (
                      <>
                        {" "}<br /> {item.sub_text}
                      </>
                    )}
                  </li>
                ))
              ) : (
                <>
                  <li>Total No. of Newspapers Subscribed: 10</li>
                  <li>Total No. of Back Volumes: 9,212</li>
                  <li>No. of Book Bank Books: 7,087</li>
                  <li>No. of Online Journals Subscription: 9,301</li>
                  <li>
                    Other Digital Resources: 7,850 <br /> (Including Book
                    CDs/Audio/Video)
                  </li>
                  <li>Ph.D Thesis: 501</li>
                </>
              )}
            </ul>
          </section>
        )}

        {activeSection === "Sections" && (
          <div className="library-section-content">
            <h2 className="lsc-h2">STACK ROOM</h2>
            <p>
              There are 516 bookshelves housing the books for lending. The books
              are classified according to the Dewey decimal classification. Bay
              guides are available for easy access. Open access system is
              followed which goes a long way to help the readers in locating
              books and making search easy. Glass doors to prevent the books
              from insects and dust close the bookshelves.
            </p>

            <h2>READING HALL</h2>
            <p>
              It is a spacious and ventilated area for comfortable reading for a
              long time. It has 12 bookshelves exclusively holding the syllabus
              copies. It includes 16 tables with a seating capacity of 96
              chairs. Students are permitted to bring the books from the stacks
              for their reading. Besides that there are 10 stone tables with 80
              chairs in the open air.
            </p>

            <h2>REFERENCE HALL</h2>
            <p>
              There are 6,179 reference books including Encyclopedias,
              Dictionaries and Hand Books (General, Science and Technology,
              Chemical) on all branches of Engineering and Science and
              humanities. The reference hall is equipped with 5 full-size and 15
              half-size wooden, glass-sliding cupboards. It consists of 10
              tables with a seating capacity of 40 chairs exclusively for
              reference purposes with air conditioning facilities.
            </p>

            <h2>PERIODICAL SECTION</h2>
            <p>
              A separate Air-conditioned section is available for Periodicals in
              the First floor of the new building. It has 8 tables with the
              seating capacity of 48 chairs. Additional chairs are available,
              when necessary. This section has both technical and Non-technical
              Journals and Magazines of National and International levels. The
              latest issue of Journal / Magazine will be exhibited outside in
              the respective shelves. Previous issues will be in order for ready
              reference.
            </p>

            <h2>NEW ARRIVALS SECTION</h2>
            <p>
              In this section, latest titles and editions are displayed for the
              attention of the users to update their knowledge.
            </p>

            <h2>NEWS PAPER SECTION</h2>
            <p>
              There is a separate hexagon shaped hall to read Newspapers and
              magazines like Reader’s Digest, Wisdom, Sportstar. This section
              has 4 sets of double sofa and 14 single sofas for pleasure
              readings.
            </p>
            <p>
              <strong>
                The following Newspapers are subscribed for the Library:
              </strong>
            </p>
            <ul>
              <li>The Hindu - English</li>
              <li>The Hindu - Tamil</li>
              <li>The New Indian Express</li>
              <li>Business Line</li>
              <li>Dina Mani</li>
              <li>Dina Malar</li>
              <li>Daily Thanthi</li>
              <li>Dinakaran</li>
              <li>Kaalaikathir</li>
              <li>Maalai Malar</li>
            </ul>

            <h2>BOOK BANK SECTION</h2>
            <p>
              There are 7087 books in the Book Bank section. The books can be
              provided exclusively for Post Matric Scholarship holders of the SC
              & ST students. Each student can take up to 10 books, which can be
              kept for one semester.
            </p>

            <h2>REPROGRAPHY SECTION</h2>
            <p>
              There are three Photocopiers available in the Library. Library
              provides reprographic service to the users at a nominal cost. This
              service is helpful to the students for preparing their paper
              presentations, projects etc.
            </p>
          </div>
        )}

        {activeSection === "Journals & Magazines" && (
          <div className="library-section-content">
            <h2>JOURNALS AND MAGAZINES</h2>
            <p>
              <strong>No. of National & International Subscriptions:</strong>{" "}
              932
            </p>

            <h2>ONLINE JOURNALS & MAGAZINES (E-Resources)</h2>
            <p>
              <strong>No. of Online Journals Subscription:</strong> 9,301
            </p>

            <h2>SUBSCRIPTION - E-Journals</h2>
            <div className="library-table-container">
              <table className="mainlibrary-table library-legacy-table">
                <thead className="mainlibrary-table-thead">
                  <tr>
                    <th>Sl.No</th>
                    <th>I. E-JOURNALS PACKAGE</th>
                    <th>LINK</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>1</td>
                    <td>IEEE ASPP</td>
                    <td rowSpan="14" className="link-cell">
                      <div className="link-content">
                        <strong>INTERNET ACCESS</strong>
                        <br />
                        <a href="https://www.kongu.ac.in/facilities/library" target="_blank" rel="noopener noreferrer">
                          https://www.kongu.ac.in/facilities/library
                        </a>
                        <br />
                        <span>(Click Digital Library)</span>
                        <br />
                        <br />
                        <strong>INTRANET ACCESS</strong>
                        <br />
                        <a href="https://intranet.kongu.edu/library/library/keclibrary.html" target="_blank" rel="noopener noreferrer">
                          https://intranet.kongu.edu/library/library/keclibrary.html
                        </a>
                        <br />
                        <br />
                        <strong>REMOTE ACCESS</strong>
                        <br />
                        <a href="https://idp.kongu.edu" target="_blank" rel="noopener noreferrer">
                          https://idp.kongu.edu
                        </a>
                        <br />
                        <br />
                        <strong>NPTEL PDF LECTURES</strong>
                        <br />
                        <a href="http://digimat.kongu.edu/digimat/index.html" target="_blank" rel="noopener noreferrer">
                          http://digimat.kongu.edu/digimat/index.html
                        </a>
                        <br />
                        <span>(user name & password: user1)</span>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td>2</td>
                    <td>Springer Nature 5 Subject Collection</td>
                  </tr>
                  <tr>
                    <td>3</td>
                    <td>Elsevier- Computer Science</td>
                  </tr>
                  <tr>
                    <td>4</td>
                    <td>Elsevier- Engineering</td>
                  </tr>
                  <tr>
                    <td>5</td>
                    <td>Elsevier-Mathematics</td>
                  </tr>
                  <tr>
                    <td>6</td>
                    <td>Elsevier- Chemical Engineering</td>
                  </tr>
                  <tr>
                    <td>7</td>
                    <td>Elsevier-Materials Science</td>
                  </tr>
                  <tr>
                    <td>8</td>
                    <td>EBSCO Business Source Elite</td>
                  </tr>
                  <tr>
                    <td></td>
                    <td style={{ fontWeight: "bold", textAlign: "center" }}>
                      II .E-BOOKS
                    </td>
                  </tr>
                  <tr>
                    <td>1</td>
                    <td>Springer eBook</td>
                  </tr>
                  <tr>
                    <td></td>
                    <td style={{ fontWeight: "bold", textAlign: "center" }}>
                      III. PLAGIARISM CHECKER
                    </td>
                  </tr>
                  <tr>
                    <td>1</td>
                    <td>Originality Check, Turnitin Originality</td>
                  </tr>
                  <tr>
                    <td></td>
                    <td style={{ fontWeight: "bold", textAlign: "center" }}>
                      IV. DIGIMATE
                    </td>
                  </tr>
                  <tr>
                    <td>1</td>
                    <td>NPTEL PDF Lectures</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* <h2>E-BOOKS</h2>
            <ul>
              <li>Cambridge University Press</li>
              <li>CBS</li>
              <li>Elsevier</li>
              <li>NewAge</li>
              <li>Pearson</li>
              <li>PHI</li>
              <li>SChand</li>
              <li>Springer</li>
              <li>Wiley India</li>
              <li>Wiley Online</li>
            </ul> */}
          </div>
        )}

        {activeSection === "Digital Library" && (
          <div className="library-section-content">
            <h2>Digital Library</h2>
            <p>
              It has the collection of{" "}
              <strong>CDs and Floppy Disks around 7850</strong> of all
              disciplines including sources like{" "}
              <strong>GRE, GMAT, TOEFL, ISI codes etc</strong>. In addition,{" "}
              <strong>529 Audio and Video Cassettes</strong> are available in
              the department libraries. It provides a number of Online
              Electronic Database like{" "}
              <strong>IEEE, ACM, ASME and ASCE online CD-ROM databases</strong>.
              Proquest science online journals are also available in CD-ROMs.
              This section also has well-equipped furniture and computers.
            </p>

            <h3>Online Journals</h3>
            <p>
              The web address and access through Remote Access (Internet) and
              also IP based Access (Intranet) Wireless access points are better
              for businesses because of its broad transmission range, high users
              access, and stronger signal sending and receiving capabilities.
              Wireless APs also have a better safety performance, which is
              essential for any business from 23-Oct-2019.
            </p>

            <h2>E-RESOURCES SELF SUBSCRIPTION</h2>
            <p>
              <strong>1. IEEE ASPP Online:</strong>{" "}
              <a
                href=" https://ieeexplore.ieee.org/Xplore/home.jsp"
                target="_blank"
                rel="noopener noreferrer"
              >
                ieeexplore.ieee.org
              </a>
            </p>
            <p>
              <strong>2. SPRINGER NATURE:</strong>{" "}
              <a
                href=" https://link.springer.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Springer.com
              </a>
            </p>
            <p>
              <strong>3. ELSEVIER-SCIENCE DIRECT:</strong>{" "}
              <a
                href=" https://www.sciencedirect.com//"
                target="_blank"
                rel="noopener noreferrer"
              >
                sciencedirect.com
              </a>
            </p>
            <p>
              <strong>4. EBSCO Business Source Elite:</strong>{" "}
              <a
                href="https://research.ebsco.com/c/ndiofi/search"
                target="_blank"
                rel="noopener noreferrer"
              >
                research.ebsco.com
              </a>
            </p>
            <p>
              <strong>5. DELNET Discovery Portal:</strong>{" "}
              <a
                href="https://discovery1.delnet.in/"
                target="_blank"
                rel="noopener noreferrer"
              >
                discovery1.delnet.in
              </a>
            </p>

            {/* <h2>WEB ACCESS (AUERC Consortium)</h2>
            <p>
              <strong>Link for web access:</strong>{" "}
              <a
                href="https://access.auerc.com/keca"
                target="_blank"
                rel="noopener noreferrer"
              >
                access.auerc.com/keca
              </a>
            </p> */}

            <h2>PLAGIARISM CHECK TOOLS</h2>
            <p>
              <strong>1. Originality Check, Turnitin Originality:</strong>{" "}
              <a
                href="www.turnitin.com/login_page.asp"
                target="_blank"
                rel="noopener noreferrer"
              >
                www.turnitin.com
              </a>
            </p>

            <h3>Free E-Journals</h3>
            <ul>
              <li>
                <a href="https://doaj.org/" target="_blank">
                  Directory of Open Access Journals
                </a>
              </li>
              <li>
                <a href="http://www.freemedicaljournals.com/" target="_blank">
                  Free Medical Journals
                </a>
              </li>
              <li>
                <a href="http://liblicense.crl.edu/" target="_blank">
                  Indian Academy of Sciences
                </a>
              </li>
              <li>
                <a
                  href="http://mf2jx2lg4r.search.serialssolutions.com/"
                  target="_blank"
                >
                  Memorial University Libraries
                </a>
              </li>
              <li>
                <a href="http://www.icast.org.in/" target="_blank">
                  ICAST
                </a>
              </li>
              <li>
                <a href="http://lib.manhattan.edu/" target="_blank">
                  Manhattan College Library
                </a>
              </li>
              <li>
                <a
                  href="http://www.ndu.edu.lb/Library/free_journals.htm"
                  target="_blank"
                >
                  NDU
                </a>
              </li>
              <li>
                <a
                  href="http://www.informationr.net/ir/titlepages.html"
                  target="_blank"
                >
                  InformationR
                </a>
              </li>
              <li>
                <a
                  href="http://library.curtin.edu.au/ebooks/direct_journals.html"
                  target="_blank"
                >
                  Curtin University of Technology
                </a>
              </li>
              <li>
                <a href="http://www.tjprc.org/" target="_blank">
                  Thomson Reuters Indexed Journals
                </a>
              </li>
            </ul>

            <h3>Open Educational Resources</h3>
            <ul>
              <li>
                <a href="https://colcommons.org/" target="_blank">
                  Commonwealth of Learning
                </a>
              </li>
              <li>
                <a href="https://collection.bccampus.ca/" target="_blank">
                  British Columbia Open Text Book Project
                </a>
              </li>
              <li>
                <a href="https://openstax.org/" target="_blank">
                  Rice University Open Stax:
                </a>
              </li>
              <li>
                <a href="https://ecampusontario.ca/" target="_blank">
                  e-Campus Ontario
                </a>
              </li>
              <li>
                <a href="https://partner.skillscommons.org/" target="_blank">
                  Skills Commons
                </a>
              </li>
              <li>
                <a href="https://libretexts.org/" target="_blank">
                  Libre Texts
                </a>
              </li>
              <li>
                <a href="https://www.saylor.org/" target="_blank">
                  Saylor Academy
                </a>
              </li>
            </ul>

            <h3>Free E-Books</h3>
            <ul>
              <li>
                <a href="http://www.ebooklobby.com/" target="_blank">
                  eBooks Lobby
                </a>
              </li>
              <li>
                <a href="http://www.free-ebooks.net/" target="_blank">
                  Free E-Books
                </a>
              </li>
              <li>
                <a href="http://www.sharewarebooks.com/" target="_blank">
                  Shareware eBooks
                </a>
              </li>
              <li>
                <a
                  href="https://www.annauniv.edu/Library/digi_free_ebooks.html"
                  target="_blank"
                >
                  Anna University - Free eBooks
                </a>
              </li>
              <li>
                <a href="http://www.planetpublish.com/" target="_blank">
                  Planet PDF
                </a>
              </li>
              <li>
                <a
                  href="https://nook.barnesandnoble.com/redeem"
                  target="_blank"
                >
                  Fictionwise
                </a>
              </li>
              <li>
                <a
                  href="http://www.etext.lib.virginia.edu/ebooks"
                  target="_blank"
                >
                  Virginia eBooks
                </a>
              </li>
              <li>
                <a href="http://manybooks.net/" target="_blank">
                  Many Books
                </a>
              </li>
              <li>
                <a href="http://www.easymediabroadcast.com/" target="_blank">
                  Easy Media Broadcast
                </a>
              </li>
              <li>
                <a
                  href="http://www.web-source.net/free_ebooks.htm"
                  target="_blank"
                >
                  Web Source
                </a>
              </li>
              <li>
                <a
                  href="http://www.web-books.com/cool/ebooks/library.htm"
                  target="_blank"
                >
                  Web Books
                </a>
              </li>
            </ul>

            <h3>Remote Access (INFED – Shibboleth)</h3>
            <p>
              <a href="https://idp.kongu.edu/" target="_blank">
                https://idp.kongu.edu/
              </a>
            </p>
            <h3>INFLIBNET-(INFED)</h3>

            <p>
              The INDIAN Access Management Federation (INFED) provides remote
              access to scholarly e-resources to our college in India under the
              e-shodhsindhu. It has adopted Shibboleth, standard-based open
              source software, for authenticating authorized users from our
              institute. Shibboleth offers a mechanism for users to access
              multiple resources within a federated single sign-on framework
              from anywhere, anytime. The goal of the INFED is to allow users to
              access internal and external resources seamlessly using a single,
              institutionally controlled identity.
            </p>

            <h3>Lex Instant Reader and Scanner</h3>
            <p>
              Lex is for any visually impaired computer user, who wants near
              instant, easy and accurate access to printed documents. It has
              been specifically designed for the requirements of our students
              with a computer system.
            </p>

            <h3>RFID</h3>
            <p>
              RFID based Library Management System is a unique system
              implemented in our college library to manage the books
              automatically and efficiently. It will use the RFID reader to
              identify and manage the books efficiently. The data can be managed
              using the interface created for the library staffs. The use of
              RFID reduces the amount of time required to perform circulation
              operations. This technology helps librarians eliminate valuable
              staff time spent scanning barcodes while checking out and checking
              in borrowed items. For the students and staffs, RFID speeds up the
              borrowing and return procedures.
            </p>

            <h3>Wi-Fi</h3>
            <p>
              Wireless encryption provides a high level of assurance that only
              authorized users can access the library data through WIFI facility
            </p>
          </div>
        )}

        {activeSection === "Institutional Memberships" && (
          <div className="library-section-content">
            <h2>Institutional Membership</h2>
            <p>
              We have institutional memberships with the following
              organizations:
            </p>
            <ul>
              <li>DELNET (Developing Library Network), New Delhi</li>
              <li>
                CIPET (Central Institute of Plastics Engg & Tech), Chennai
              </li>
              <li>
                INFED (INFLIBNET Access Management Federation), Gandhinagar
              </li>
              <li>NDLI (National Digital Library of India), Kolkata</li>
            </ul>
            <p>
              Additionally, links to various national and international library
              networks are available in the library portal for resource sharing.
            </p>

            <h3>Links to Other Libraries</h3>
            <ul>
              <li>
                <a href="http://www.iitb.ac.in/" target="_blank">
                  IIT Bombay
                </a>
              </li>
              <li>
                <a href="http://www.iitd.ac.in/" target="_blank">
                  IIT Delhi
                </a>
              </li>
              <li>
                <a href="http://www.iitg.ac.in/" target="_blank">
                  IIT Guwahati
                </a>
              </li>
              <li>
                <a href="http://www.iitk.ac.in/" target="_blank">
                  IIT Kanpur
                </a>
              </li>
              <li>
                <a href="http://www.iitkgp.ac.in/" target="_blank">
                  IIT Kharagpur
                </a>
              </li>
              <li>
                <a href="https://www.iitm.ac.in/" target="_blank">
                  IIT Madras
                </a>
              </li>
              <li>
                <a href="http://www.iitr.ac.in/" target="_blank">
                  IIT Roorkee
                </a>
              </li>
              <li>
                <a href="http://www.iisc.ernet.in/" target="_blank">
                  IISc Bangalore
                </a>
              </li>
              <li>
                <a href="http://www.icast.org.in/" target="_blank">
                  ICAST
                </a>
              </li>
              <li>
                <a href="http://ncsinet.org/ncsi" target="_blank">
                  NCSI Bangalore
                </a>
              </li>
              <li>
                <a href="https://www.iimk.ac.in/" target="_blank">
                  IIM Kozhikode
                </a>
              </li>
              <li>
                <a href="https://www.iimcal.ac.in/" target="_blank">
                  IIM Calcutta
                </a>
              </li>
              <li>
                <a href="http://www.iimb.ernet.in/" target="_blank">
                  IIM Bangalore
                </a>
              </li>
              <li>
                <a href="http://www.iimidr.ac.in/" target="_blank">
                  IIM Indore
                </a>
              </li>
              <li>
                <a href="http://www.iimahd.ernet.in/" target="_blank">
                  IIM Ahmedabad
                </a>
              </li>
              <li>
                <a href="http://www.isical.ac.in/" target="_blank">
                  Indian Statistical Institute
                </a>
              </li>
              <li>
                <a href="http://www.nitc.ac.in/" target="_blank">
                  NIT Calicut
                </a>
              </li>
            </ul>

            <h3>National Library Networks</h3>
            <ul>
              <li>
                <a href="http://www.alibnet.org/" target="_blank">
                  Ahmedabad Library Network
                </a>
              </li>
              <li>
                <a
                  href="http://www.webpages.uidaho.edu/~mbolin/jebaraj-networks.htm"
                  target="_blank"
                >
                  Bombay Library Network
                </a>
              </li>
              <li>
                <a href="http://www.calibnet.org/" target="_blank">
                  Calcutta Library Network
                </a>
              </li>
              <li>
                <a href="http://www.delnet.nic.in/" target="_blank">
                  DELNET
                </a>
              </li>
              <li>
                <a href="http://www.inflibnet.ac.in/" target="_blank">
                  INFLIBNET
                </a>
              </li>
              <li>
                <a href="http://www.punenet.ernet.in/" target="_blank">
                  Pune Library Network
                </a>
              </li>
              <li>
                <a href="http://www.mylibnet.org/" target="_blank">
                  Mysore Library Network
                </a>
              </li>
              <li>
                <a href="http://sunsite.berkeley.edu/Libweb/" target="_blank">
                  Library Servers via WWW
                </a>
              </li>
            </ul>

            <h3>International Library Networks</h3>
            <ul>
              <li>
                <a href="http://libraries.mit.edu/" target="_blank">
                  MIT
                </a>
              </li>
              <li>
                <a href="http://www.library.gatech.edu/" target="_blank">
                  Georgia Tech
                </a>
              </li>
              <li>
                <a href="http://library.caltech.edu/" target="_blank">
                  Caltech
                </a>
              </li>
              <li>
                <a href="http://cisti-icist.nrc-cnrc.gc.ca/" target="_blank">
                  CISTI Canada
                </a>
              </li>
              <li>
                <a href="http://library.caltech.edu/" target="_blank">
                  Stanford University
                </a>
              </li>
              <li>
                <a href="http://www.loc.gov/" target="_blank">
                  Library of Congress
                </a>
              </li>
              <li>
                <a href="http://www.bl.uk/" target="_blank">
                  British Library
                </a>
              </li>
              <li>
                <a href="http://www.lib.uts.edu.au/" target="_blank">
                  University of Technology Sydney
                </a>
              </li>
              <li>
                <a href="http://www1.rmit.edu.au/library" target="_blank">
                  RMIT
                </a>
              </li>
              <li>
                <a
                  href="http://cit.edu.au/cit_library_services"
                  target="_blank"
                >
                  Canberra Institute of Technology
                </a>
              </li>
              <li>
                <a
                  href="http://www.theeuropeanlibrary.org/tel4/"
                  target="_blank"
                >
                  European Library
                </a>
              </li>
              <li>
                <a href="http://www.lib.umd.edu/epsl" target="_blank">
                  Virtual Technical Reports Center
                </a>
              </li>
              <li>
                <a href="http://library.ust.hk/" target="_blank">
                  HKUST Library
                </a>
              </li>
              <li>
                <a href="http://www.umist.ac.uk/library" target="_blank">
                  UMIST UK
                </a>
              </li>
              <li>
                <a href="https://vt.libapps.com/libapps" target="_blank">
                  Virginia Tech Library
                </a>
              </li>
            </ul>
          </div>
        )}

        {activeSection === "Circulation Information" && (
          <div className="library-section-content">
            <h2>Circulation Information</h2>

            <h3>Who Can Borrow Library Materials?</h3>
            <ul>
              <li>Current Students, Faculty, Staff, and Alumni</li>
            </ul>

            <h4>Borrowing Privileges:</h4>
            <ul>
              <li>
                <strong>Graduate Students:</strong> Up to 4 items for 14 days
              </li>
              <li>
                <strong>Postgraduate Students:</strong> Up to 6 items for 14
                days
              </li>
              <li>
                <strong>Faculty/Staff:</strong> Up to 6 items for 3 months
              </li>
              <li>
                <strong>Alumni:</strong>
                <ul>
                  <li>May obtain photocopies (Xerox copies)</li>
                  <li>Reference access only, allowed at all times</li>
                </ul>
              </li>
            </ul>

            <h3>How to Borrow Library Materials?</h3>
            <ul>
              <li>Present a valid KEC ID card at checkout</li>
              <li>Items can be renewed in person for another 14 days</li>
              <li>Overdue fine: ₹1 per item per day</li>
            </ul>

            <h4>Items That Can Be Borrowed</h4>
            <ul>
              <li>
                <strong>Circulation Collection</strong>
                <ul>
                  <li>Books available in the Library</li>
                  <li>Checked out at the Circulation Desk on the Main Level</li>
                </ul>
              </li>
              <li>
                <strong>Media Collection</strong>
                <ul>
                  <li>Includes video tapes, audio tapes, CDs, CD-ROMs, DVDs</li>
                  <li>Available in the Library's Digital Section</li>
                  <li>Checked out at the Media Desk</li>
                  <li>Loan duration: 1 day for all users</li>
                </ul>
              </li>
              <li>
                <strong>Interlibrary Loan (ILL):</strong> Books, Articles,
                Digital Resources
              </li>
            </ul>

            <h3>Information & Assistance</h3>
            <p>
              For any queries or support regarding library borrowing or
              resources, please contact the library staff for assistance.
            </p>
          </div>
        )}

        {activeSection === "Rules" && (
          <div className="library-section-content">
            <h2 className="rules-section-title">Rules & Regulations</h2>

            <div className="rules-card-container">
              {/* 1. General Rules */}
              <div className="rules-card">
                <div className="rules-card-header">
                  <span className="rules-card-icon">📖</span>
                  <h3>General Rules</h3>
                </div>
                <ul className="rules-list">
                  <li>
                    <span className="rule-check-icon">✓</span>
                    <span>The library is open to students, faculty members, research scholars, and staff of the institution who possess valid library membership.</span>
                  </li>
                  <li>
                    <span className="rule-check-icon">✓</span>
                    <span>All users must maintain silence and discipline inside the library.</span>
                  </li>
                  <li>
                    <span className="rule-check-icon">✓</span>
                    <span>Bags, personal books, and other belongings must be kept in the designated place at the entrance.</span>
                  </li>
                  <li>
                    <span className="rule-check-icon">✓</span>
                    <span>Users must sign the entry register / use biometric or RFID entry system while entering the library.</span>
                  </li>
                  <li>
                    <span className="rule-check-icon">✓</span>
                    <span>Mobile phones must be kept in silent mode inside the library.</span>
                  </li>
                  <li>
                    <span className="rule-check-icon">✓</span>
                    <span>Eating, drinking, and smoking are strictly prohibited inside the library.</span>
                  </li>
                  <li>
                    <span className="rule-check-icon">✓</span>
                    <span>Users should handle library books, journals, and other materials carefully.</span>
                  </li>
                  <li>
                    <span className="rule-check-icon">✓</span>
                    <span>Any damage, marking, or loss of books will be treated as a serious violation.</span>
                  </li>
                </ul>
              </div>

              {/* 2. Library Membership */}
              <div className="rules-card">
                <div className="rules-card-header">
                  <span className="rules-card-icon">💳</span>
                  <h3>Library Membership</h3>
                </div>
                <ul className="rules-list">
                  <li>
                    <span className="rule-check-icon">✓</span>
                    <span>Library membership is provided to all students based on roll numbers received from the office / departments.</span>
                  </li>
                  <li>
                    <span className="rule-check-icon">✓</span>
                    <span>Teaching and non-teaching staff must obtain approval from the Principal for library membership.</span>
                  </li>
                  <li>
                    <span className="rule-check-icon">✓</span>
                    <span>Library membership is enabled through RFID / Library Management Software.</span>
                  </li>
                </ul>
              </div>

              {/* 3. Borrowing Eligibility */}
              <div className="rules-card">
                <div className="rules-card-header">
                  <span className="rules-card-icon">📊</span>
                  <h3>Borrowing Eligibility</h3>
                </div>
                <p style={{ margin: "0 0 1rem 0", color: "#475569", fontSize: "0.95rem" }}>
                  Users are permitted to borrow books as per the following limits:
                </p>
                <div className="library-table-container" style={{ marginTop: "0.5rem", marginBottom: "0.5rem" }}>
                  <table className="mainlibrary-table" style={{ margin: 0 }}>
                    <thead className="mainlibrary-table-thead">
                      <tr>
                        <th>Category</th>
                        <th>No. of Books</th>
                        <th>Loan Period</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td style={{ fontWeight: 600 }}>UG Students</td>
                        <td>4 Books</td>
                        <td>14 Days</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600 }}>PG Students</td>
                        <td>6 Books</td>
                        <td>14 Days</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600 }}>Research Scholars</td>
                        <td>6 Books</td>
                        <td>14 Days</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600 }}>Teaching Staff</td>
                        <td>6 Books</td>
                        <td>3 Months</td>
                      </tr>
                      <tr>
                        <td style={{ fontWeight: 600 }}>Non-Teaching Staff</td>
                        <td>2 Books</td>
                        <td>3 Months</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* 4. Borrowing Rules */}
              <div className="rules-card">
                <div className="rules-card-header">
                  <span className="rules-card-icon">📚</span>
                  <h3>Borrowing Rules</h3>
                </div>
                <ul className="rules-list">
                  <li>
                    <span className="rule-check-icon">✓</span>
                    <span>The library follows an Open Access System, allowing users to select books directly from shelves.</span>
                  </li>
                  <li>
                    <span className="rule-check-icon">✓</span>
                    <span>Books must be issued through the RFID Kiosk Self-Issue System.</span>
                  </li>
                  <li>
                    <span className="rule-check-icon">✓</span>
                    <span>The due date slip inside the book indicates the return date.</span>
                  </li>
                  <li>
                    <span className="rule-check-icon">✓</span>
                    <span>Reference books, journals, magazines, and rare books will not be issued for borrowing.</span>
                  </li>
                  <li>
                    <span className="rule-check-icon">✓</span>
                    <span>All books must be returned on or before the due date.</span>
                  </li>
                  <li>
                    <span className="rule-check-icon">✓</span>
                    <span>Books must be returned through the RFID Book Drop System or circulation counter.</span>
                  </li>
                </ul>
              </div>

              {/* 5. Renewal of Books */}
              <div className="rules-card">
                <div className="rules-card-header">
                  <span className="rules-card-icon">🔄</span>
                  <h3>Renewal of Books</h3>
                </div>
                <ul className="rules-list">
                  <li>
                    <span className="rule-check-icon">✓</span>
                    <span>One renewal is permitted for UG students, PG students, and research scholars, provided the book is not reserved by another user.</span>
                  </li>
                  <li>
                    <span className="rule-check-icon">✓</span>
                    <span>Renewal must be done before the due date through the library system or circulation desk.</span>
                  </li>
                </ul>
              </div>

              {/* 6. Overdue and Fine */}
              <div className="rules-card">
                <div className="rules-card-header">
                  <span className="rules-card-icon">💰</span>
                  <h3>Overdue and Fine</h3>
                </div>
                <ul className="rules-list">
                  <li>
                    <span className="rule-check-icon">✓</span>
                    <span>A nominal fine per day will be charged from students for overdue books.</span>
                  </li>
                  <li>
                    <span className="rule-check-icon">✓</span>
                    <span>Staff members are exempted from overdue fines.</span>
                  </li>
                  <li>
                    <span className="rule-check-icon">✓</span>
                    <span>Fine collection is recorded in the Fine Collection Register and deposited in the office daily.</span>
                  </li>
                </ul>
              </div>

              {/* 7. Loss or Damage of Books */}
              <div className="rules-card">
                <div className="rules-card-header">
                  <span className="rules-card-icon">⚠️</span>
                  <h3>Loss or Damage of Books</h3>
                </div>
                <p style={{ margin: "0 0 0.75rem 0", color: "#475569", fontSize: "0.95rem", fontWeight: 500 }}>
                  If a book is lost or damaged, the borrower must:
                </p>
                <ul className="rules-list">
                  <li>
                    <span className="rule-check-icon">✓</span>
                    <span>Replace the book with the latest edition, OR</span>
                  </li>
                  <li>
                    <span className="rule-check-icon">✓</span>
                    <span>Pay the cost of the book along with processing charges as decided by the library.</span>
                  </li>
                  <li>
                    <span className="rule-check-icon">✓</span>
                    <span>Borrowing privileges may be temporarily suspended until the issue is resolved.</span>
                  </li>
                </ul>
              </div>

              {/* 8. Periodicals and Reference Section */}
              <div className="rules-card">
                <div className="rules-card-header">
                  <span className="rules-card-icon">📰</span>
                  <h3>Periodicals and Reference Section</h3>
                </div>
                <ul className="rules-list">
                  <li>
                    <span className="rule-check-icon">✓</span>
                    <span>Journals, magazines, newspapers, and reference materials are for library use only.</span>
                  </li>
                  <li>
                    <span className="rule-check-icon">✓</span>
                    <span>These materials must not be taken outside the library.</span>
                  </li>
                </ul>
              </div>

              {/* 9. Digital Library and E-Resources */}
              <div className="rules-card">
                <div className="rules-card-header">
                  <span className="rules-card-icon">💻</span>
                  <h3>Digital Library and E-Resources</h3>
                </div>
                <ul className="rules-list">
                  <li>
                    <span className="rule-check-icon">✓</span>
                    <span>Users must access e-journals, databases, and digital resources only for academic and research purposes.</span>
                  </li>
                  <li>
                    <span className="rule-check-icon">✓</span>
                    <span>Unauthorized downloading, sharing, or misuse of e-resources is strictly prohibited.</span>
                  </li>
                </ul>
              </div>

              {/* 10. Library Discipline */}
              <div className="rules-card">
                <div className="rules-card-header">
                  <span className="rules-card-icon">👥</span>
                  <h3>Library Discipline</h3>
                </div>
                <ul className="rules-list">
                  <li>
                    <span className="rule-check-icon">✓</span>
                    <span>Users must maintain silence and proper conduct in the reading hall.</span>
                  </li>
                  <li>
                    <span className="rule-check-icon">✓</span>
                    <span>Library staff have the authority to suspend library privileges for violation of rules.</span>
                  </li>
                  <li>
                    <span className="rule-check-icon">✓</span>
                    <span>Users must follow all instructions given by library staff.</span>
                  </li>
                </ul>
              </div>

              {/* 11. Clearance Certificate */}
              <div className="rules-card rules-card-green">
                <div className="rules-card-header">
                  <span className="rules-card-icon">📋</span>
                  <h3>Clearance Certificate</h3>
                </div>
                <ul className="rules-list">
                  <li>
                    <span className="rule-check-icon rule-check-icon-green">✓</span>
                    <span>Final year students, staff leaving the institution, or research scholars must obtain a Library No Due Certificate from the library.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {activeSection === "Staff" && (
          <div className="library-section-content">
            <h2>Library Staff</h2>

            <h3>Professor In-charge - Library</h3>
            <div className="incharge-box-grid">
              {staffIncharge.length === 0 ? (
                <div className="incharge-box-card">
                  <div className="incharge-box-avatar">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                      <circle cx="12" cy="7" r="4" />
                    </svg>
                  </div>
                  <div className="incharge-box-info">
                    <h4 className="incharge-box-name">Dr.P.Karthikeyan</h4>
                    <p className="incharge-box-dept">MBA</p>
                  </div>
                </div>
              ) : (
                staffIncharge.map((item, idx) => (
                  <div key={item.id || idx} className="incharge-box-card">
                    <div className="incharge-box-avatar">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                        <circle cx="12" cy="7" r="4" />
                      </svg>
                    </div>
                    <div className="incharge-box-info">
                      <h4 className="incharge-box-name">{item.name}</h4>
                      <p className="incharge-box-dept">{item.department}</p>
                    </div>
                  </div>
                ))
              )}
            </div>

            <h3>Library Staff Members</h3>
            <div className="staff-table-wrapper">
              <table className="staff-table">
                <thead className="mainlibrary-table-thead">
                  <tr>
                    <th>Sl. No.</th>
                    <th>Name</th>
                    <th>Qualification</th>
                    <th>Designation</th>
                  </tr>
                </thead>
                <tbody>
                  {staffMembers.map((item, index) => (
                    <tr key={item.id || index}>
                      <td>{index + 1}</td>
                      <td style={{ fontWeight: 600 }}>{item.name}</td>
                      <td>{item.qualification}</td>
                      <td>{item.designation}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeSection === "Contact Us" && (
          <div className="contact-container">
            <h2 className="contact-title">Contact Us</h2>

            <div className="contact-list">
              <div className="contact-item">
                <p className="contact-name">Dr.P.Karthikeyan</p>
                <p className="contact-role">Professor In-Charge</p>
                <p className="contact-phone">Phone: 04294 226630</p>
              </div>
              <div className="contact-item">
                <p className="contact-name">Dr. S. Arjunan</p>
                <p className="contact-role">Librarian (As.P)</p>
                <p className="contact-phone">Phone: 04294 226842</p>
              </div>
              <div className="contact-item">
                <p className="contact-name">Mr. D. Shanmugasundaram</p>
                <p className="contact-role">
                  Deputy Librarian (Technical)
                </p>
                <p className="contact-phone">Phone: 04294 226631</p>
              </div>
              <div className="contact-item">
                <p className="contact-name">Mr. S. Jaganathan</p>
                <p className="contact-role">
                 Deputy Librarian (User)
                </p>
                <p className="contact-phone">Phone: 04294 226630</p>
              </div>
            </div>

            <div className="contact-email">
              <p>
                For any queries or feedback, email us at:{" "}
                <a href="mailto:keclib@kongu.ac.in" className="email-link">
                  keclib@kongu.ac.in
                </a>
              </p>
            </div>
          </div>
        )}

        {/* Add other sections here using the same pattern */}
      </div>
      <Footer />
    </>
  );
};

export default Library;
