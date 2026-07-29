import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getFacultyByDepartment } from "../../utils/facultyHelper";
import { getFormattedImageUrl } from "../../utils/imageHelper";

const API_BASE = process.env.REACT_APP_API_URL || (typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') ? 'http://localhost:8000' : 'https://api.kongu.edu');

const cleanName = (s) => (s || "").toLowerCase().replace(/^(dr|mr|mrs|ms|prof)\.?:?\s*/i, "").replace(/[^a-z0-9]/g, "").trim();

const findMatchingStaticFaculty = (linwaysName, staticList) => {
  if (!linwaysName || !staticList || !staticList.length) return null;
  const normL = cleanName(linwaysName);
  if (!normL) return null;

  // 1. Exact clean match
  let match = staticList.find(s => cleanName(s.name) === normL);
  if (match) return match;

  // 2. Substring match
  match = staticList.find(s => {
    const normS = cleanName(s.name);
    return normS && normL && (normS.includes(normL) || normL.includes(normS));
  });
  if (match) return match;

  // 3. Word token match (Requires matching significant name tokens like "vijayalakshmi", "senthilkumar")
  const partsL = normL.split(/[^a-z0-9]/).filter(p => p.length >= 3);
  if (partsL.length > 0) {
    match = staticList.find(s => {
      const normS = cleanName(s.name);
      const partsS = normS.split(/[^a-z0-9]/).filter(p => p.length >= 3);
      return partsL.some(pL => partsS.includes(pL));
    });
    if (match) return match;
  }

  return null;
};

/**
 * DbFacultySection
 * Option 1 Auto-Merge Strategy:
 * 1. Fetches Linways staff members + Database static faculty (with photos, designations, and links).
 * 2. Merges them so NO IMAGES OR DESIGNATIONS ARE MISSING.
 * 3. On card click, opens the standalone Faculty Portfolio page internally in the SAME TAB (`/faculty/:id`)!
 */
const DbFacultySection = ({ deptName }) => {
  const [facultyList, setFacultyList] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const cleanSlug = (deptName || '').toLowerCase().replace(/[^a-z0-9]/g, '');

  useEffect(() => {
    if (!deptName) return;

    const fetchAndMergeFaculty = async () => {
      setLoading(true);
      const staticFac = getFacultyByDepartment(deptName);

      try {
        const res = await fetch(`${API_BASE}/kec/linways/departments/${cleanSlug}`);
        if (res.ok) {
          const result = await res.json();
          if (result.data && result.data.length > 0) {

            // Merge Linways with static data to ensure images, designations & links are present
            const merged = result.data.map(item => {
              const matchedStatic = findMatchingStaticFaculty(item.name, staticFac);

              const rawImg = item.image_url || (matchedStatic ? matchedStatic.image : null);
              const formattedImg = getFormattedImageUrl(rawImg);
              const staffId = item.linways_staff_id || item.id;

              // Clean name: Prefer matchedStatic name or strip employee numbers (e.g. Kec1841)
              let cleanDisplayName = matchedStatic?.name || item.name;
              if (cleanDisplayName) {
                cleanDisplayName = cleanDisplayName.replace(/\s*KEC\d+\s*$/i, "").trim();
              } else {
                cleanDisplayName = "Faculty Member";
              }

              const slugifiedName = cleanDisplayName
                ? cleanDisplayName.toLowerCase().replace(/^(dr|mr|mrs|ms|prof)\.?:?\s*/i, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")
                : staffId;
              const link = `/faculty/${cleanSlug}/${slugifiedName}?id=${staffId}`;

              // Determine best designation: prioritize static data / position over generic fallback "Faculty Member"
              let finalDesignation = item.designation;
              if (!finalDesignation || finalDesignation === "Faculty Member" || finalDesignation === "Academics") {
                if (matchedStatic && matchedStatic.designation && matchedStatic.designation !== "Faculty Member") {
                  finalDesignation = matchedStatic.designation;
                } else if (item.position || item.designation_name || item.role) {
                  finalDesignation = item.position || item.designation_name || item.role;
                } else {
                  finalDesignation = finalDesignation || "Assistant Professor";
                }
              }

              // Format designation string cleanly (e.g. (SLG) -> (Sl.G), (SRG) -> (Sr.G))
              finalDesignation = (finalDesignation || "Assistant Professor")
                .replace(/\(SLG\)/gi, "(Sl.G)")
                .replace(/\(SRG\)/gi, "(Sr.G)")
                .replace(/\(SL\.G\)/gi, "(Sl.G)")
                .replace(/\(SR\.G\)/gi, "(Sr.G)");

              return {
                ...item,
                name: cleanDisplayName,
                designation: finalDesignation,
                image: formattedImg,
                profileLink: link,
                staticProfileLink: matchedStatic?.profileLink || item.profile_link || null,
                sort_order: matchedStatic?.sort_order ?? item.sort_order ?? 999
              };
            });

            // Map live data to official static list, prioritizing Admin Panel DB edits and appending new DB faculty additions
            let finalFacultyList = [];
            if (staticFac && staticFac.length > 0) {
              const usedLiveIds = new Set();
              const matchedStaticList = staticFac.map(staticItem => {
                const normS = (staticItem.name || '').toLowerCase().replace(/^(dr|mr|mrs|ms|prof)\.?:?\s*/i, "").replace(/[^a-z0-9]/g, "");

                // 1. First attempt exact normalized name match
                let liveMatch = merged.find(m => {
                  const mId = m.id || m.linways_staff_id || m.name;
                  if (usedLiveIds.has(mId)) return false;
                  const normM = (m.name || '').toLowerCase().replace(/^(dr|mr|mrs|ms|prof)\.?:?\s*/i, "").replace(/[^a-z0-9]/g, "");
                  return normM === normS;
                });

                // 2. Second attempt partial match if exact match not found
                if (!liveMatch) {
                  liveMatch = merged.find(m => {
                    const mId = m.id || m.linways_staff_id || m.name;
                    if (usedLiveIds.has(mId)) return false;
                    const normM = (m.name || '').toLowerCase().replace(/^(dr|mr|mrs|ms|prof)\.?:?\s*/i, "").replace(/[^a-z0-9]/g, "");
                    return normM.length >= 6 && normS.length >= 6 && (normM.includes(normS) || normS.includes(normM));
                  });
                }

                if (liveMatch) {
                  const mId = liveMatch.id || liveMatch.linways_staff_id || liveMatch.name;
                  usedLiveIds.add(mId);

                  const finalImg = liveMatch.image_url || liveMatch.image || staticItem.image;
                  
                  // Prioritize specific static designation over generic designation from Linways
                  let finalDesig = staticItem.designation;
                  if (!finalDesig || finalDesig === "Faculty Member" || finalDesig === "Academics") {
                    finalDesig = liveMatch.designation || "Assistant Professor";
                  }
                  
                  const finalName = staticItem.name || liveMatch.name;

                  return {
                    ...liveMatch,
                    name: finalName,
                    designation: finalDesig,
                    image: getFormattedImageUrl(finalImg),
                    sort_order: staticItem.sort_order ?? liveMatch.sort_order ?? 999
                  };
                }

                return {
                  ...staticItem,
                  image: getFormattedImageUrl(staticItem.image),
                  profileLink: `/faculty/${cleanSlug}/${staticItem.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
                  staticProfileLink: staticItem.profileLink || null,
                  sort_order: staticItem.sort_order ?? 999
                };
              });

              // Include any newly added faculty created via Admin Panel in DB
              const newAdminFaculty = merged.filter(m => m.source === 'database' && !usedLiveIds.has(m.id || m.name));
              finalFacultyList = [...matchedStaticList, ...newAdminFaculty];
            } else {
              finalFacultyList = merged;
            }

            finalFacultyList.sort((a, b) => (a.sort_order ?? 999) - (b.sort_order ?? 999));

            setFacultyList(finalFacultyList);
            setLoading(false);
            return;
          }
        }
      } catch (err) {
        console.log("Linways fetch error, using static fallback:", err);
      }

      // Fallback to static data
      const formattedStatic = staticFac.map(f => ({
        ...f,
        image: getFormattedImageUrl(f.image),
        profileLink: `/faculty/${f.id}`,
        staticProfileLink: f.profileLink || f.profile_link || null,
        sort_order: f.sort_order ?? 999
      }));
      formattedStatic.sort((a, b) => (a.sort_order ?? 999) - (b.sort_order ?? 999));
      setFacultyList(formattedStatic);
      setLoading(false);
    };

    fetchAndMergeFaculty();
  }, [deptName, cleanSlug]);

  if (loading || facultyList.length === 0) return null;

  return (
    <div className="auto-faculty-container" style={{ marginTop: "0" }}>
      {facultyList.map((fac, index) => {
        const imageUrl = fac.image;
        const staffId = fac.linways_staff_id || fac.id;
        const slugifiedName = fac.name
          ? fac.name.toLowerCase().replace(/^(dr|mr|mrs|ms|prof)\.?:?\s*/i, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")
          : staffId;

        const internalLink = `/faculty/${cleanSlug}/${slugifiedName}?id=${staffId}`;

        return (
          <div
            key={fac.id || index}
            className="civil-faculty-card"
            onClick={() => navigate(internalLink)}
            style={{ cursor: "pointer" }}
            title={`Click to view ${fac.name}'s portfolio`}
          >
            <div className="faculty-photo">
              {imageUrl ? (
                <img
                  src={imageUrl}
                  alt={fac.name}
                  loading="lazy"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.style.display = 'none';
                    if (e.target.nextElementSibling) {
                      e.target.nextElementSibling.style.display = 'flex';
                    }
                  }}
                />
              ) : null}
              <div
                className="faculty-avatar-fallback"
                style={{
                  width: "100%",
                  height: "100%",
                  display: imageUrl ? "none" : "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  background: "linear-gradient(135deg, #e0e7ff 0%, #c7d2fe 100%)",
                  color: "#3730a3",
                  fontSize: "2.2rem",
                  fontWeight: "700",
                }}
              >
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#4338ca" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginBottom: '4px', opacity: 0.85 }}>
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                  <circle cx="12" cy="7" r="4"></circle>
                </svg>
                <span style={{ fontSize: '0.9rem', color: '#4338ca', letterSpacing: '0.5px' }}>{fac.name ? fac.name.replace(/^(dr|mr|mrs|ms|prof)\.?:?\s*/i, "").trim() : "Faculty"}</span>
              </div>
            </div>
            <div className="faculty-info">
              <h4>{fac.name}</h4>
              <p>{fac.designation}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default DbFacultySection;
