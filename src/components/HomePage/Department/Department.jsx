
import React, { useState, useEffect, useRef } from 'react';
import './Department.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faCar, faPenRuler, faBriefcase, faLaptopCode, faCity, faWrench,
  faHardDrive, faMicrochip, faPlug, faTowerCell, faComputer, faCode,
  faBrain, faRobot, faVrCardboard, faAtom, faSeedling,
  faBookOpen,
  faCalculator,faArrowRightToCity,
  faFlask
} from '@fortawesome/free-solid-svg-icons';
import { useNavigate } from 'react-router-dom';

const API_URL = ((typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')) ? 'http://localhost:8000' : (process.env.REACT_APP_API_URL || 'https://api.kongu.edu'));

const ugCourses = [
  { name: "Automobile Engineering", abbrev: "AUTO", icon: <FontAwesomeIcon icon={faCar} /> },
  { name: "Civil Engineering", abbrev: "CIVIL", icon: <FontAwesomeIcon icon={faCity} /> },
  { name: "Mechanical Engineering", abbrev: "MECH", icon: <FontAwesomeIcon icon={faWrench} /> },
  { name: "Mechatronics Engineering", abbrev: "MTS", icon: <FontAwesomeIcon icon={faHardDrive} /> },
  { name: "Electronics and Instrumentation Engineering", abbrev: "EIE", icon: <FontAwesomeIcon icon={faMicrochip} /> },
  { name: "Electrical and Electronics Engineering", abbrev: "EEE", icon: <FontAwesomeIcon icon={faPlug} /> },
  { name: "Electronics and Communication Engineering", abbrev: "ECE", icon: <FontAwesomeIcon icon={faTowerCell} /> },
  { name: "Computer Science Engineering", abbrev: "CSE", icon: <FontAwesomeIcon icon={faComputer} /> },
  { name: "Information Technology", abbrev: "IT", icon: <FontAwesomeIcon icon={faCode} /> },
  { name: "Artificial Intelligence and Data Science", abbrev: "aids", icon: <FontAwesomeIcon icon={faBrain} /> },
  { name: "Artificial Intelligence and Machine Learning", abbrev: "AIML", icon: <FontAwesomeIcon icon={faRobot} /> },
  { name: "Computer Science and Design", abbrev: "CSD", icon: <FontAwesomeIcon icon={faVrCardboard} /> },
  { name: "Chemical Engineering", abbrev: "CHEM", icon: <FontAwesomeIcon icon={faAtom} /> },
  { name: "Food Technology", abbrev: "FOODTECH", icon: <FontAwesomeIcon icon={faSeedling} /> },
   { name: "B.E. Electronics Engineering (VLSI Design and Technology)*", abbrev: "ECE", icon: <FontAwesomeIcon icon={faMicrochip} /> },
  { name: "Architecture", abbrev: "Architecture", icon: <FontAwesomeIcon icon={faArrowRightToCity} /> }
];

const pgCourses = [
  { name: "M.E Computer Science and Engineering", abbrev: "cse", icon: <FontAwesomeIcon icon={faComputer} /> },
  { name: "M.E VLSI Design", abbrev: "ece", icon: <FontAwesomeIcon icon={faMicrochip} /> },
  { name: "M.E Structural Engineering", abbrev: "civil", icon: <FontAwesomeIcon icon={faPenRuler} /> },
  { name: "M.E. Robotics and Artificial Intelligence*", abbrev: "mts", icon: <FontAwesomeIcon icon={faRobot} /> },
  { name: "M.E. Power and Energy Engineering*", abbrev: "eee", icon: <FontAwesomeIcon icon={faPlug} /> },
  { name: "M.E. Materials Science and Engineering*", abbrev: "mech", icon: <FontAwesomeIcon icon={faWrench} /> },
  { name: "M.Tech Food Technology", abbrev: "foodtech", icon: <FontAwesomeIcon icon={faSeedling} /> },
  { name: "M.Tech Cyber Security*", abbrev: "it", icon: <FontAwesomeIcon icon={faCode} /> },
  { name: "Master of Business Administration (MBA)", abbrev: "mba", icon: <FontAwesomeIcon icon={faBriefcase} /> },
  { name: "Master of Computer Applications (MCA)", abbrev: "mca", icon: <FontAwesomeIcon icon={faLaptopCode} /> }
];

const ctCourses = [
  { name: "CT-UG", abbrev: "ctug", icon: <FontAwesomeIcon icon={faComputer} /> },
  { name: "CT-PG", abbrev: "ctpg", icon: <FontAwesomeIcon icon={faLaptopCode} /> },
];

const shCourses = [
  { name: "Maths", abbrev: "maths", icon: <FontAwesomeIcon icon={faCalculator} /> },
  { name: "English", abbrev: "english", icon: <FontAwesomeIcon icon={faBookOpen} /> },
  { name: "Physics", abbrev: "physics", icon: <FontAwesomeIcon icon={faAtom} /> },
  { name: "Chemistry", abbrev: "chemistry", icon: <FontAwesomeIcon icon={faFlask} /> },

];

const Department = () => {
  const [selectedCategory, setSelectedCategory] = useState('UG');
  const [dbDepartments, setDbDepartments] = useState([]);
  const containerRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`${API_URL}/kec/departments`)
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setDbDepartments(data);
        }
      })
      .catch(err => console.error("Error fetching departments:", err));
  }, []);

  const getCategory = (name) => {
    if (!name) return 'CT';
    const lowerName = name.toLowerCase();
    if (lowerName.includes('m.e') || lowerName.startsWith('me') || lowerName.includes('mtech') || lowerName.includes('m.tech') || lowerName.includes('mba') || lowerName.includes('mca') || lowerName.includes('master')) return 'PG';
    if (lowerName.includes('science and humanities')) return 'S&H';
    if (lowerName.includes('b.e') || lowerName.startsWith('be') || lowerName.includes('btech') || lowerName.includes('b.tech') || lowerName.includes('b.arch') || lowerName.includes('maths') || lowerName.includes('mathematics') || lowerName.includes('english') || lowerName.includes('physics') || lowerName.includes('chemistry')) return 'UG';
    return 'CT';
  };

  const mapDbToCard = (dept) => {
    const allHardcoded = [...ugCourses, ...pgCourses, ...ctCourses, ...shCourses];
    const cleanName = dept.name.replace(/^(B\.E|B\.Tech|M\.E|M\.Tech|BE|ME|BSc|MSc|Master of Business Administration \(MBA\)|Master of Computer Applications \(MCA\))\s*-?\s*/i, '').trim();
    const matched = allHardcoded.find(c => c.name.toLowerCase().includes(cleanName.toLowerCase()) || cleanName.toLowerCase().includes(c.name.toLowerCase()));
    
    if (matched) {
      return { name: dept.name, route: `/${matched.abbrev.toLowerCase()}`, icon: matched.icon };
    }
    const slug = dept.name.toLowerCase().replace(/[^a-z0-9]/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '');
    return { name: dept.name, route: `/department/${slug}`, icon: <FontAwesomeIcon icon={faBookOpen} /> };
  };

  const handleCourseClick = (route) => {
    if (route) {
      navigate(route.startsWith('/') ? route : `/${route}`);
    }
  };

  const getCourses = () => {
    if (dbDepartments.length > 0) {
       return dbDepartments
         .filter(d => getCategory(d.name) === selectedCategory)
         .map(mapDbToCard);
    }
    
    switch (selectedCategory) {
      case 'UG': return ugCourses;
      case 'PG': return pgCourses;
      case 'CT': return ctCourses;
      case 'S&H': return shCourses;
      default: return [];
    }
  };

  return (
    <div className="dep-details-container" ref={containerRef}>
      <div className="dep-button-container">
        <button onClick={() => setSelectedCategory('UG')}>UG Programmes</button>
        <button onClick={() => setSelectedCategory('PG')}>PG Programmes</button>
        <button onClick={() => setSelectedCategory('CT')}>Applied Science</button>
        <button onClick={() => setSelectedCategory('S&H')}>Science & Humanities</button>

      </div>

      <div className="dep-courses-container">
        <div className="dep-courses-row">
          {getCourses().map((course, index) => (
            <div
              key={index}
              className="dep-course-box"
              onClick={() => handleCourseClick(course.route || course.abbrev)}
            >
              <div className="dep-icon">{course.icon}</div>
              <div className="dep-abbrev">{course.name}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Department;
