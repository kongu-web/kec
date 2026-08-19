import React from 'react';
import "./Deptstyle.css";

const parseDetailsField = (val) => {
  if (val === null || val === undefined) return [];
  if (Array.isArray(val)) {
    return val.map(s => String(s).trim()).filter(Boolean);
  }
  const str = String(val).trim();
  if (!str) return [];

  // Split by newlines first if present
  if (str.includes('\n')) {
    return str.split('\n').map(s => s.trim()).filter(Boolean);
  }

  // Split by semicolon if present
  if (str.includes(';')) {
    return str.split(';').map(s => s.trim()).filter(Boolean);
  }

  // Split by bullet character '•' if present
  if (str.includes('•')) {
    return str.split('•').map(s => s.trim()).filter(Boolean);
  }

  return [str];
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
            {detailedRows.map((row, idx) => {
              const detailItems = parseDetailsField(row.val);
              // Single item that does NOT end with a colon ':' is rendered as plain text (no bullet dot)
              const isSinglePlainItem = detailItems.length === 1 && !detailItems[0].trim().endsWith(':');

              return (
                <tr key={idx}>
                  <td>{row.key.replace(/_/g, " ")}</td>
                  <td>
                    {isSinglePlainItem ? (
                      <p style={{ margin: 0, color: '#475569', lineHeight: '1.6' }}>{detailItems[0]}</p>
                    ) : (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                        {detailItems.map((item, i) => {
                          const clean = item.replace(/^[•\-*\s]+/, '').trim();
                          const isSubHeader = clean.endsWith(':') || item.trim().endsWith(':');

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
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default DeptHighlightsSection;
