import React from 'react';
import "./Deptstyle.css";

const renderHighlightDetails = (val) => {
  if (val === null || val === undefined || val === '') return null;

  // 1. If val is an array:
  if (Array.isArray(val)) {
    const validItems = val.map(s => String(s).trim()).filter(Boolean);
    if (validItems.length === 0) return null;
    if (validItems.length === 1) {
      const clean = validItems[0].replace(/^[•\t\s]+/, '').trim();
      return <p style={{ margin: 0, color: '#475569', lineHeight: '1.6' }}>{clean}</p>;
    }
    // Multiple items in array -> bullet list
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
        {validItems.map((item, i) => {
          const clean = item.replace(/^[•\t\s]+/, '').trim();
          const isSubHeader = (clean.endsWith(':') || item.trim().endsWith(':')) && !item.trim().startsWith('•');
          if (isSubHeader) {
            return (
              <p key={i} style={{ margin: '6px 0 2px 0', fontWeight: 700, color: '#334155', fontSize: '0.95rem' }}>
                {clean}
              </p>
            );
          }
          return (
            <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', color: '#475569', lineHeight: '1.6' }}>
              <span style={{ display: 'inline-block', width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#64748b', marginTop: '8px', flexShrink: 0 }}></span>
              <span>{clean}</span>
            </div>
          );
        })}
      </div>
    );
  }

  // 2. If val is a string or number:
  const str = String(val).trim();
  if (!str) return null;

  // Check if string contains explicit bullet indicators (Tab \t, bullet •, or newline followed by bullet/dash)
  const hasBullets = str.includes('•') || str.includes('\t') || str.split('\n').some(l => l.trim().startsWith('•') || l.trim().startsWith('- '));

  if (!hasBullets) {
    // Regular paragraph! Do NOT split by comma or semicolon!
    // If multiple paragraphs separated by blank lines, render each as a <p>
    const paragraphs = str.split(/\n\s*\n/).map(p => p.trim()).filter(Boolean);
    if (paragraphs.length <= 1) {
      return <p style={{ margin: 0, color: '#475569', lineHeight: '1.6' }}>{str}</p>;
    }
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {paragraphs.map((p, i) => (
          <p key={i} style={{ margin: 0, color: '#475569', lineHeight: '1.6' }}>{p}</p>
        ))}
      </div>
    );
  }

  // 3. String has bullets: split by newlines (or • if all on a single line)
  let lines = [];
  if (str.includes('\n')) {
    lines = str.split('\n').map(l => l.trim()).filter(Boolean);
  } else {
    // Single line with bullet symbol •
    const parts = str.split('•').map(l => l.trim()).filter(Boolean);
    if (!str.startsWith('•') && parts.length > 1) {
      lines = [parts[0], ...parts.slice(1).map(p => `• ${p}`)];
    } else {
      lines = parts.map(p => `• ${p}`);
    }
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
      {lines.map((line, i) => {
        const trimmed = line.trim();
        const isBullet = trimmed.startsWith('•') || trimmed.startsWith('- ') || trimmed.startsWith('\t');
        const clean = trimmed.replace(/^[•\t\-\s]+/, '').trim();
        const isSubHeader = (clean.endsWith(':') || trimmed.endsWith(':')) && !isBullet;

        if (isSubHeader) {
          return (
            <p key={i} style={{ margin: '6px 0 2px 0', fontWeight: 700, color: '#334155', fontSize: '0.95rem' }}>
              {clean}
            </p>
          );
        }

        if (isBullet) {
          return (
            <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', color: '#475569', lineHeight: '1.6' }}>
              <span style={{ display: 'inline-block', width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#64748b', marginTop: '8px', flexShrink: 0 }}></span>
              <span>{clean}</span>
            </div>
          );
        }

        // Regular introductory text or note
        return (
          <p key={i} style={{ margin: 0, color: '#475569', lineHeight: '1.6' }}>
            {clean}
          </p>
        );
      })}
    </div>
  );
};

const DeptHighlightsSection = ({ highlights }) => {
  if (!highlights || (typeof highlights === 'object' && Object.keys(highlights).length === 0)) {
    return <p className="no-data-msg">No highlights available.</p>;
  }

  const entries = Array.isArray(highlights)
    ? highlights
    : typeof highlights === 'string'
    ? highlights.split('\n').filter(Boolean)
    : Object.entries(highlights);

  const simplePoints = [];
  const detailedRows = [];

  entries.forEach((item) => {
    let key = '';
    let val = true;

    if (Array.isArray(item)) {
      [key, val] = item;
    } else if (typeof item === 'string') {
      key = item;
      val = true;
    } else if (item && typeof item === 'object') {
      key = item.key || item.name || '';
      val = item.val || item.value || true;
    }

    if (!key) return;
    const cleanKey = key.trim();

    if (val === true || val === '' || val === false) {
      const cleanBullet = cleanKey.replace(/^[•\-*\s]+/, '').trim();
      if (cleanBullet) {
        simplePoints.push(cleanBullet);
      }
    } else {
      detailedRows.push({ key: cleanKey, val });
    }
  });

  return (
    <div className="dept-highlights-container">
      {/* Top Section: Simple Highlight Cards with Star Icon */}
      {simplePoints.length > 0 && (
        <ul className="highlights-list">
          {simplePoints.map((item, idx) => (
            <li key={idx}>{item}</li>
          ))}
        </ul>
      )}

      {/* Table Section: Category vs Details */}
      {detailedRows.length > 0 && (
        <table className="highlights-table">
          <thead>
            <tr>
              <th>Category</th>
              <th>Details</th>
            </tr>
          </thead>
          <tbody>
            {detailedRows.map((row, idx) => (
              <tr key={idx}>
                <td>{row.key.replace(/_/g, " ")}</td>
                <td>{renderHighlightDetails(row.val)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default DeptHighlightsSection;
