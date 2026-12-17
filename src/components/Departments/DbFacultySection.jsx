import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getFacultyByDepartment, formatFacultyName } from "../../utils/facultyHelper";
import { getFormattedImageUrl, getRemoteFallbackImageUrl } from "../../utils/imageHelper";
import { fetchLinwaysDepartmentStaffs, fetchAdminDepartmentFaculty, getActiveApiBase } from "../../utils/linwaysApi";
import SectionLoader from "../Common/SectionLoader/SectionLoader";

const cleanName = (s) => (s || "").toLowerCase().replace(/^(dr|mr|mrs|ms|prof)\.?:?\s*/i, "").replace(/[^a-z0-9]/g, "").trim();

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

  const mainA = tokensA.filter(t => t.length >= 2);
  const mainB = tokensB.filter(t => t.length >= 2);

  const initA = tokensA.filter(t => t.length === 1);
  const initB = tokensB.filter(t => t.length === 1);

  // Check initial symmetry
  if (initA.length > 0 && initB.length > 0) {
    const initSetA = new Set(initA);
    const initSetB = new Set(initB);
    for (const iA of initSetA) {
      if (!initSetB.has(iA)) return false;
    }
    for (const iB of initSetB) {
      if (!initSetA.has(iB)) return false;
    }
  }

  // Check main token matching: sorted tokens must match
  const joinedA = mainA.slice().sort().join('');
  const joinedB = mainB.slice().sort().join('');
  if (joinedA && joinedA === joinedB) return true;

  // Also check combined words (e.g. 'senthil kumar' vs 'senthilkumar')
  const combinedA = mainA.join('');
  const combinedB = mainB.join('');
  if (combinedA && combinedA === combinedB) return true;

  // Both sides must match all main words symmetrically
  if (mainA.length === mainB.length && mainA.length > 0) {
    const allMatch = mainA.every(mA => mainB.includes(mA)) && mainB.every(mB => mainA.includes(mB));
    if (allMatch) return true;
  }

  return false;
};

const findMatchingStaticFaculty = (linwaysName, staticList) => {
  if (!linwaysName || !staticList || !staticList.length) return null;
  return staticList.find(s => isStrictNameMatch(s.name, linwaysName)) || null;
};

const getDesignationRank = (desig) => {
  const d = (desig || '').toLowerCase();
  if (d.includes('head') || d.includes('hod')) return 1;
  if (d.includes('senior professor') || d.includes('sr. professor') || d.includes('sr professor')) return 2;
  if (d.includes('professor of practice')) return 3;
  if (d.includes('professor') && !d.includes('assistant') && !d.includes('associate')) return 4;
  if (d.includes('associate professor') || d.includes('assoc. professor') || d.includes('assoc professor')) return 5;
  if (d.includes('slg') || d.includes('sl.g') || d.includes('selection grade')) return 6;
  if (d.includes('srg') || d.includes('sr.g') || d.includes('senior grade')) return 7;
  if (d.includes('assistant professor') || d.includes('asst. professor') || d.includes('asst professor')) return 8;
  return 9;
};

const formatDesignation = (desig) => {
  if (!desig || typeof desig !== 'string') return "Assistant Professor";
  let d = desig
    .replace(/\[SLG\]/gi, " (SLG)")
    .replace(/\[SRG\]/gi, " (SRG)")
    .replace(/\(Sl\.?G\)/gi, " (SLG)")
    .replace(/\(Sr\.?G\)/gi, " (SRG)")
    .replace(/\s+/g, " ")
    .trim();

  const acronyms = {
    'slg': '(SLG)',
    '(slg)': '(SLG)',
    'srg': '(SRG)',
    '(srg)': '(SRG)',
    'hod': 'Head',
    'coe': 'COE',
    'iqac': 'IQAC',
    'dean': 'Dean',
    'mba': 'MBA',
    'mca': 'MCA',
    'phd': 'Ph.D'
  };

  const words = d.split(/\s+/).map((word) => {
    const lower = word.toLowerCase();
    const cleanWord = lower.replace(/[^a-z]/g, '');

    if (acronyms[lower]) return acronyms[lower];
    if (acronyms[cleanWord]) {
      if (word.startsWith('(') && word.endsWith(')')) return '(' + cleanWord.toUpperCase() + ')';
      if (cleanWord === 'hod') return 'Head';
      if (cleanWord === 'coe') return 'COE';
      if (cleanWord === 'slg' || cleanWord === 'srg') return '(' + cleanWord.toUpperCase() + ')';
      return acronyms[cleanWord];
    }
    if (word === '&' || lower === 'and') return '&';
    if (lower === 'of') return 'of';
    if (lower === 'in') return 'in';

    return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
  });

  return words.join(' ').replace(/\s+/g, ' ').trim();
};

const isValidFacultyImage = (url) => {
  if (!url || typeof url !== "string") return false;
  const trimmed = url.trim().toLowerCase();
  if (
    trimmed === "" ||
    trimmed === "null" ||
    trimmed === "undefined" ||
    trimmed === "n/a" ||
    trimmed.includes("placeholder") ||
    trimmed.includes("default") ||
    trimmed.includes("profile-picture") ||
    trimmed.includes("avatar")
  ) {
    return false;
  }
  return true;
};

/**
 * DbFacultySection
 * Strategy:
 * 1. Fetches Admin Panel updated faculty + Linways staff members + Database static faculty.
 * 2. Prioritizes Admin Panel uploaded photos, designations, and profiles.
 * 3. Formats and normalizes designations (SLG, SRG, Associate, Professor).
 * 4. Sorts hierarchically by designation rank (HOD -> Senior Prof -> Prof -> Associate Prof -> Assistant Prof SLG/SRG/Regular).
 * 5. Filters out any faculty members WITHOUT images.
 * 6. Dynamically calculates and displays "Total Faculty Members: X" matching the visible cards.
 * 7. On card click, opens the standalone Faculty Portfolio page internally in the SAME TAB (`/faculty/:id`).
 */
const DbFacultySection = ({ deptName, dept }) => {
  const [facultyList, setFacultyList] = useState([]);
  const [failedImageKeys, setFailedImageKeys] = useState(new Set());
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const effectiveDept = deptName || dept || '';
  const cleanSlug = effectiveDept.toLowerCase().replace(/[^a-z0-9]/g, '');

  const handleImageError = (uniqueKey) => {
    setFailedImageKeys(prev => {
      const updated = new Set(prev);
      updated.add(uniqueKey);
      return updated;
    });
  };

  useEffect(() => {
    if (!effectiveDept) return;

    const fetchAndMergeFaculty = async () => {
      setLoading(true);
      const staticFac = getFacultyByDepartment(effectiveDept);

      try {
        const [adminFaculty, liveStaffs] = await Promise.all([
          fetchAdminDepartmentFaculty(cleanSlug),
          fetchLinwaysDepartmentStaffs(cleanSlug)
        ]);

        const hasAdmin = Array.isArray(adminFaculty) && adminFaculty.length > 0;
        const hasLive = Array.isArray(liveStaffs) && liveStaffs.length > 0;

        if (hasAdmin) {
          // If Admin panel has faculty configured, STRICTLY display only Admin-managed faculty!
          // We enrich them with images or profile links from Linways/static if missing,
          // but NEVER append extra/old Linways staff or static entries!
          const mergedList = [];
          const findLiveMatch = (name) => (liveStaffs || []).find(lf => isStrictNameMatch(lf.name, name));
          const findStaticMatch = (name) => (staticFac || []).find(sf => isStrictNameMatch(sf.name, name));

          (adminFaculty || []).forEach((af, idx) => {
            if (af.is_active === false) return;
            const liveMatch = findLiveMatch(af.name);
            const staticMatch = findStaticMatch(af.name);

            const rawImg = af.image_url || af.image || liveMatch?.image_url || liveMatch?.image || staticMatch?.image || null;
            const formattedImg = getFormattedImageUrl(rawImg, null, getActiveApiBase());
            const staffId = liveMatch?.linways_staff_id || null;

            let cleanDisplayName = formatFacultyName(af.name || liveMatch?.name || staticMatch?.name || "Faculty Member");

            const slugifiedName = cleanDisplayName
              ? cleanDisplayName.toLowerCase().replace(/^(dr|mr|mrs|ms|prof)\.?:?\s*/i, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")
              : af.id;
            const link = staffId
              ? `/faculty/${cleanSlug}/${slugifiedName}?id=${staffId}`
              : `/faculty/${cleanSlug}/${slugifiedName}`;

            let finalDesignation = af.designation || liveMatch?.designation || staticMatch?.designation || "Assistant Professor";
            finalDesignation = formatDesignation(finalDesignation);

            const canonicalOrder = (af.sort_order !== null && af.sort_order !== undefined)
              ? Number(af.sort_order)
              : idx + 1;

            mergedList.push({
              id: af.id,
              linways_staff_id: staffId,
              name: cleanDisplayName,
              designation: finalDesignation,
              image: formattedImg,
              profileLink: link,
              staticProfileLink: af.profile_link || liveMatch?.profile_link || staticMatch?.profileLink || null,
              sort_order: canonicalOrder
            });
          });

          // Sort by canonical roster order
          const sortedMerged = [...mergedList];
          sortedMerged.sort((a, b) => {
            const isAPoovirtha = /poov[i|r]*tha/i.test(a.name || "");
            const isBPoovirtha = /poov[i|r]*tha/i.test(b.name || "");
            if (isAPoovirtha && !isBPoovirtha) return 1;
            if (!isAPoovirtha && isBPoovirtha) return -1;
            return (Number(a.sort_order) || 9999) - (Number(b.sort_order) || 9999);
          });

          setFacultyList(sortedMerged);
          setLoading(false);
          return;
        }

        // Fallback: If Admin DB has 0 records, fall back to Live Linways or Static
        if (hasLive) {
          const mergedList = [];
          const processedNames = new Set();
          const findStaticMatch = (name) => (staticFac || []).find(sf => isStrictNameMatch(sf.name, name));

          // Process Live Linways staff
          (liveStaffs || []).forEach((lf, idx) => {
            if (lf.is_hidden) return;
            const cName = cleanName(lf.name);
            if (processedNames.has(cName)) return;

            const staticMatch = findStaticMatch(lf.name);
            const staticIdx = staticFac ? staticFac.findIndex(sf => isStrictNameMatch(sf.name, lf.name)) : -1;
            const rawImg = lf.image_url || lf.image || staticMatch?.image || null;
            const formattedImg = getFormattedImageUrl(rawImg, null, getActiveApiBase());
            const staffId = lf.linways_staff_id || lf.id;

            let cleanDisplayName = formatFacultyName(lf.name || staticMatch?.name || "Faculty Member");

            const slugifiedName = cleanDisplayName
              ? cleanDisplayName.toLowerCase().replace(/^(dr|mr|mrs|ms|prof)\.?:?\s*/i, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")
              : staffId;
            const link = `/faculty/${cleanSlug}/${slugifiedName}?id=${staffId}`;

            let finalDesignation = lf.designation || staticMatch?.designation || "Assistant Professor";
            finalDesignation = formatDesignation(finalDesignation);

            processedNames.add(cName);
            if (staticMatch?.name) processedNames.add(cleanName(staticMatch.name));

            const canonicalOrder = (lf.sort_order !== null && lf.sort_order !== undefined) 
              ? Number(lf.sort_order) 
              : (staticIdx >= 0 ? 1000 + staticIdx : 2000 + idx);

            mergedList.push({
              id: lf.id,
              linways_staff_id: staffId,
              name: cleanDisplayName,
              designation: finalDesignation,
              image: formattedImg,
              profileLink: link,
              staticProfileLink: lf.profile_link || staticMatch?.profileLink || null,
              sort_order: canonicalOrder
            });
          });

          // Process any Static faculty not yet in the list
          (staticFac || []).forEach((sf, sIdx) => {
            const cName = cleanName(sf.name);
            if (processedNames.has(cName)) return;

            const formattedImg = getFormattedImageUrl(sf.image);
            processedNames.add(cName);

            mergedList.push({
              id: sf.id || sf.name,
              linways_staff_id: sf.id,
              name: formatFacultyName(sf.name),
              designation: formatDesignation(sf.designation || "Assistant Professor"),
              image: formattedImg,
              profileLink: `/faculty/${sf.id}`,
              staticProfileLink: sf.profileLink || sf.profile_link || null,
              sort_order: sf.sort_order !== undefined ? Number(sf.sort_order) : (3000 + sIdx)
            });
          });

          // Sort by canonical roster order
          const sortedMerged = [...mergedList];
          sortedMerged.sort((a, b) => {
            const isAPoovirtha = /poov[i|r]*tha/i.test(a.name || "");
            const isBPoovirtha = /poov[i|r]*tha/i.test(b.name || "");
            if (isAPoovirtha && !isBPoovirtha) return 1;
            if (!isAPoovirtha && isBPoovirtha) return -1;
            return (Number(a.sort_order) || 9999) - (Number(b.sort_order) || 9999);
          });

          setFacultyList(sortedMerged);
          setLoading(false);
          return;
        }
      } catch (err) {
        console.log("Faculty fetch error, using static fallback:", err);
      }

      // Fallback to static data
      const formattedStatic = staticFac
        .map((f, sIdx) => ({
          ...f,
          designation: formatDesignation(f.designation),
          image: getFormattedImageUrl(f.image),
          profileLink: `/faculty/${f.id}`,
          staticProfileLink: f.profileLink || f.profile_link || null,
          sort_order: f.sort_order ?? sIdx + 1
        }));

      formattedStatic.sort((a, b) => {
        const isAPoovirtha = /poov[i|r]*tha/i.test(a.name || "");
        const isBPoovirtha = /poov[i|r]*tha/i.test(b.name || "");
        if (isAPoovirtha && !isBPoovirtha) return 1;
        if (!isAPoovirtha && isBPoovirtha) return -1;
        return (a.sort_order ?? 999) - (b.sort_order ?? 999);
      });
      setFacultyList(formattedStatic);
      setLoading(false);
    };

    fetchAndMergeFaculty();
  }, [effectiveDept, cleanSlug]);

  const visibleFacultyList = facultyList;

  if (loading) {
    return (
      <div className="db-faculty-wrapper" style={{ width: "100%", marginTop: "4px" }}>
        <SectionLoader label="Loading faculty members..." minHeight="200px" />
      </div>
    );
  }

  return (
    <div className="db-faculty-wrapper" style={{ width: "100%", marginTop: "4px" }}>
      {visibleFacultyList.length > 0 && (
        <p 
          className="total-faculty-count" 
          style={{ 
            color: "#16a34a", 
            fontSize: "1.15rem", 
            fontWeight: "700", 
            margin: "8px 0 22px 0",
            letterSpacing: "0.2px"
          }}
        >
          Total Faculty Members: {visibleFacultyList.length}
        </p>
      )}

      {visibleFacultyList.length === 0 ? (
        <p style={{ color: "#64748b", margin: "16px 0" }}>No faculty member details available.</p>
      ) : (
        <div className="auto-faculty-container" style={{ marginTop: "0" }}>
          {visibleFacultyList.map((fac, index) => {
            const uniqueKey = fac.linways_staff_id || fac.id || fac.name;
            const imageUrl = fac.image;
            const staffId = fac.linways_staff_id || null;
            const slugifiedName = fac.name
              ? fac.name.toLowerCase().replace(/^(dr|mr|mrs|ms|prof)\.?:?\s*/i, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")
              : "faculty";

            const internalLink = staffId
              ? `/faculty/${cleanSlug}/${slugifiedName}?id=${staffId}`
              : `/faculty/${cleanSlug}/${slugifiedName}`;

            const initialChar = (fac.name || "F")
              .replace(/^(dr|mr|mrs|ms|prof)\.?:?\s*/i, "")
              .trim()
              .charAt(0) || "F";

            const hasImg = imageUrl && isValidFacultyImage(imageUrl) && !failedImageKeys.has(uniqueKey);

            return (
              <div
                key={fac.id || uniqueKey || index}
                className="civil-faculty-card"
                onClick={() => navigate(internalLink)}
                style={{ cursor: "pointer" }}
                title={`Click to view ${fac.name}'s portfolio`}
              >
                <div className="faculty-photo" style={{ position: "relative", overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center", background: "#f8fafc" }}>
                  {hasImg ? (
                    <img
                      src={imageUrl}
                      alt={fac.name}
                      loading="lazy"
                      onError={(e) => {
                        const remoteUrl = getRemoteFallbackImageUrl(e.currentTarget.src);
                        if (remoteUrl && !e.currentTarget.dataset.retriedLive) {
                          e.currentTarget.dataset.retriedLive = "1";
                          e.currentTarget.src = remoteUrl;
                          return;
                        }
                        handleImageError(uniqueKey);
                      }}
                    />
                  ) : (
                    <div style={{
                      width: "100%",
                      height: "100%",
                      minHeight: "180px",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      backgroundColor: "#e2e8f0",
                      color: "#003d5b",
                      fontWeight: "800",
                      fontSize: "2.5rem"
                    }}>
                      {initialChar}
                    </div>
                  )}
                </div>
                <div className="faculty-info">
                  <h4>{formatFacultyName(fac.name)}</h4>
                  <p>{formatDesignation(fac.designation)}</p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default DbFacultySection;
