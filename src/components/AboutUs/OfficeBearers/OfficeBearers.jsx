import React, { useState, useEffect } from 'react';
import './OfficeBearers.css';
import Navbar from '../../HomePage/navbar/Navbar';
import Footer from '../../HomePage/Footer/Footer';
import Kvit from '../../../assets/images/kvitbuilding.webp';
import Spinner from '../../Spinner';

const API_BASE = (typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'))
  ? 'http://localhost:8000'
  : (process.env.REACT_APP_API_URL || 'https://kongu.ac.in');

const defaultTrustInfo = {
  title: "KVIT TRUST",
  description: 'The Kongu Vellalar Institute of Technology Trust" (KVITT), came into being on account of the continuous and magnanimous efforts of a group of illustrious people from all walks of life during 1983. The origin of the term " K O N G U " dates back to putative race called " C H E R A " who ruled the south in those days. Thus, the word "Kongu Vellalar" refers to a community called Kongu Vellalar Gounders, mainly concentrated in and around Erode District. The Community "KONGU" as it is called, was pushed to the background, owing to the privatisation of facilities in the field of education, especially, Technical Education. Hence, this Trust was created by a group of philanthropists from Kongu Vellalar Gounders to promote technical education and cultural activities and to encourage literary and scientific knowledge.',
  image: Kvit
};

const defaultOfficeBearers = [
  { name: "THIRU. C. DEVARAJAN, B.E.", designation: "PRESIDENT" },
  { name: "Dr. M. MANICKAM, M.Sc., M.B.A.", designation: "VICE PRESIDENT" },
  { name: "THIRU. A. VENKATACHALAM, B.Sc.", designation: "VICE PRESIDENT" },
  { name: "THIRU. A. K. ILANGO, B.Com., M.B.A., LLB.", designation: "VICE PRESIDENT" },
  { name: "Dr. R. KUMARASWAMY, M.B.B.S.", designation: "VICE PRESIDENT" },
  { name: "THIRU. KAARTHIK M MURUGESAN, B.E., M.B.A.(UK)", designation: "VICE PRESIDENT" },
  { name: "THIRU. R. R. SATHIYAMURTHI, B.Arch., M.S.", designation: "SECRETARY" },
  { name: "THIRU. P. D. THANGAVEL, B.B.M.", designation: "JOINT SECRETARY" },
  { name: "THIRU. R. BALAKRISHNAN, D.M.E.", designation: "JOINT SECRETARY" },
  { name: "THIRU. E.R.KAARTHIKEYAN, M.A.", designation: "TREASURER" },
  { name: "THIRU. E. R. K. KRISHNAN, M.Com.", designation: "CORRESPONDENT / KEC" },
  { name: "THIRU. K. KARTHIKEYAN, B.Sc.,MOM(Aus).", designation: "CORRESPONDENT / KPC, KPITI & KNYMCH" },
  { name: "THIRU. P. SACHITHANANDAN", designation: "CORRESPONDENT / KASC" },
  { name: "Dr. K. SENGOTTUVELAN, M.B.B.S., D.C.H.", designation: "CORRESPONDENT / KNMHSS" },
  { name: "THIRU. A. K. C. THIYAGARAJAN", designation: "LIFE MEMBER" },
];

const defaultPatronMembers = [
  "THIRU. V. S. ARUN GANESH, B.A., B.L.",
  "THIRU. P. BALASUBRAMANIAM, M.L.",
  "THIRU. P. DHARANIDHARAN, B.B.A(Aus)",
  "TMT. HARITHA KUMARASAMY, B.E.",
  "THIRU. C. KANAGASABAPATHY, B.A.",
  "THIRU. S. MUTHUSAMY, M.A.",
  "DR. G. I. NAMBI, M.S., M.Ch., F.I.C.S.",
  "THIRU. L. NARESH CHANDRAN, M.A.",
  "THIRU. K. PALANISAMY, B.E., M.B.A.,M.S.",
  "THIRU. S. PALANISWAMY RAJA, M.B.A.",
  "THIRU. M. RAJA",
  "THIRU. K. V. RAVISHANKAR, B.A.",
  "THIRU. L. SARAVANAN, B.A.",
  "THIRU. P. SATHIYAMOORTHY, B.E., M.B.A., M.S.",
  "THIRU. T. SENTHILKUMAR B.E.",
  "THIRU. D. SHANMUGASUNDARAM, B.E., M.B.A.",
  "THIRU. SKM. SHREE SHIVKUMAR, B.E.",
  "THIRU. SIVAKUMAR MURUGESAN, B.Tech., M.B.A.",
  "THIRU. D. SRIDHAR, B.Com., LLB",
  "THIRU. M. M. SUNDRESH, B.A., B.L.",
  "THIRU. V. K. SWAMINATHAN, B.Com.",
  "THIRU. D. VENKATESHWARAN, B.E., M.S. (U.S.A)"
];

const OfficeBearers = () => {
  const [loading, setLoading] = useState(true);
  const [trustInfo, setTrustInfo] = useState(defaultTrustInfo);
  const [officeBearers, setOfficeBearers] = useState(defaultOfficeBearers);
  const [patronMembers, setPatronMembers] = useState(defaultPatronMembers);

  useEffect(() => {
    let isMounted = true;

    const fetchTrustData = async () => {
      try {
        const [infoRes, membersRes] = await Promise.all([
          fetch(`${API_BASE}/kec/trust/info`),
          fetch(`${API_BASE}/kec/trust/members`)
        ]);

        if (infoRes.ok) {
          const infoData = await infoRes.json();
          if (isMounted && infoData) {
            let imgSrc = Kvit;
            if (infoData.image_path) {
              if (infoData.image_path.startsWith('/uploads')) {
                imgSrc = `${API_BASE}${infoData.image_path}`;
              } else if (infoData.image_path.startsWith('http')) {
                imgSrc = infoData.image_path;
              }
            }
            setTrustInfo({
              title: infoData.title || defaultTrustInfo.title,
              description: infoData.description || defaultTrustInfo.description,
              image: imgSrc
            });
          }
        }

        if (membersRes.ok) {
          const membersData = await membersRes.json();
          if (isMounted && Array.isArray(membersData) && membersData.length > 0) {
            // Deduplicate by name to prevent duplicate entries
            const uniqueData = [];
            const seenNames = new Set();
            for (const item of membersData) {
              const cleanName = (item.name || '').trim().toLowerCase();
              if (cleanName && !seenNames.has(cleanName)) {
                seenNames.add(cleanName);
                uniqueData.push(item);
              }
            }

            const obs = uniqueData
              .filter(m => m.category === 'office_bearer')
              .map(m => ({ name: m.name, designation: m.designation }));
            const patrons = uniqueData
              .filter(m => m.category === 'patron_member')
              .map(m => m.name);

            if (obs.length > 0) setOfficeBearers(obs);
            if (patrons.length > 0) setPatronMembers(patrons);
          }
        }
      } catch (err) {
        // Fallback to static values
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchTrustData();
    return () => {
      isMounted = false;
    };
  }, []);

  return loading ? <Spinner /> : (
    <>
      <Navbar />
      <div className="office-container">
        <div className="office-intro">
          <div className="office-text">
            <h2 className="office-heading">{trustInfo.title}</h2>
            <p className="office-description">
              {trustInfo.description}
            </p>
          </div>
          <div className="office-image">
            <img 
              src={trustInfo.image} 
              alt="KVIT Building" 
              onError={(e) => { e.target.src = Kvit; }}
            />
          </div>
        </div>

        <h2 className="office-heading">Management</h2>
        <div className="office-grid">
          {officeBearers.map((ob, idx) => (
            <div className="office-card" key={`ob-${idx}`}>
              <strong>{ob.name}</strong>
              <br />
              {ob.designation}
            </div>
          ))}
          
          {patronMembers.map((name, index) => (
            <div className="office-card" key={`patron-${index}`}>
              <strong>{name}</strong>
              <br />
              PATRON MEMBER
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default OfficeBearers;
