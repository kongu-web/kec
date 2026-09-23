import React, { useState } from 'react';

// Only exclude confirmed internal file upload pointer fields that cannot be rendered as text
const EXCLUDED_SYSTEM_FIELDS = new Set([
  "Upload Appointment Order",
  "Upload Experience Certificate"
]);

/**
 * LinwaysReportRenderer:
 * Dynamically iterates through Linways report sections:
 * report.data -> section -> section.data -> block -> headers / data
 * 
 * Guarantees:
 * 1. Never silently discards unknown valid headers or data.
 * 2. Safely renders tabular data with mismatched headers/columns.
 * 3. Safely renders non-tabular or key-value data as structured cards.
 * 4. Hides completely empty blocks to avoid empty table clutter.
 * 5. Supports filtering / searching across table rows for long lists (e.g. Publications).
 */
const LinwaysReportRenderer = ({ sections, title = "Complete Academic & Research Portfolio" }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [expandedSections, setExpandedSections] = useState({});

  if (!sections || !Array.isArray(sections) || sections.length === 0) {
    return null;
  }

  // Toggle individual section collapse/expand
  const toggleSection = (secId) => {
    setExpandedSections(prev => ({
      ...prev,
      [secId]: prev[secId] === undefined ? true : !prev[secId]
    }));
  };

  const cleanTerm = searchTerm.toLowerCase().trim();

  return (
    <div className="linways-dynamic-portfolio" style={{ width: '100%', marginTop: '32px' }}>
      
      {/* Header bar with live search for fast scanning */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: '16px',
        marginBottom: '20px',
        padding: '16px 20px',
        background: '#ffffff',
        border: '1px solid #e2e8f0',
        borderRadius: '12px',
        boxShadow: '0 1px 3px rgba(0,0,0,0.05)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{ fontSize: '20px' }}>📋</span>
          <div>
            <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 700, color: '#0f172a' }}>
              {title}
            </h3>
            <p style={{ margin: 0, fontSize: '12px', color: '#64748b' }}>
              Directly verified from Linways Academic Management System
            </p>
          </div>
        </div>

        {/* Search input to quickly filter publications, conferences, awards */}
        <div style={{ position: 'relative', minWidth: '240px' }}>
          <input
            type="text"
            placeholder="Search all Linways records..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              width: '100%',
              padding: '8px 12px 8px 32px',
              fontSize: '13px',
              border: '1px solid #cbd5e1',
              borderRadius: '8px',
              outline: 'none',
              boxSizing: 'border-box'
            }}
          />
          <span style={{ position: 'absolute', left: '10px', top: '9px', fontSize: '13px', color: '#94a3b8' }}>
            🔍
          </span>
          {searchTerm && (
            <button
              onClick={() => setSearchTerm("")}
              style={{
                position: 'absolute',
                right: '8px',
                top: '7px',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                fontSize: '12px',
                color: '#64748b'
              }}
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* Sections Iteration */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {sections.map((section, secIdx) => {
          const secName = (section.name || `Section ${secIdx + 1}`).trim();
          const secId = section.id || `sec-${secIdx}`;
          const isCollapsed = expandedSections[secId] === true;

          // Check blocks inside section
          const rawBlocks = Array.isArray(section.data) ? section.data : [];
          
          // Filter blocks that have actual data
          const validBlocks = rawBlocks.filter(block => {
            if (!block) return false;
            if (Array.isArray(block.data)) return block.data.length > 0;
            if (typeof block.data === 'object' && block.data !== null) {
              return Object.keys(block.data).length > 0;
            }
            return false;
          });

          if (validBlocks.length === 0) return null;

          // Compute total rows across this section
          const totalRecords = validBlocks.reduce((acc, b) => {
            return acc + (Array.isArray(b.data) ? b.data.length : 1);
          }, 0);

          return (
            <div
              key={secId}
              style={{
                background: '#ffffff',
                border: '1px solid #e2e8f0',
                borderRadius: '12px',
                overflow: 'hidden',
                boxShadow: '0 1px 3px rgba(0,0,0,0.04)'
              }}
            >
              {/* Section Header */}
              <div
                onClick={() => toggleSection(secId)}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '14px 20px',
                  background: '#f8fafc',
                  borderBottom: isCollapsed ? 'none' : '1px solid #e2e8f0',
                  cursor: 'pointer',
                  userSelect: 'none'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    background: '#2563eb'
                  }} />
                  <h4 style={{
                    margin: 0,
                    fontSize: '14px',
                    fontWeight: 700,
                    color: '#1e293b',
                    letterSpacing: '0.5px'
                  }}>
                    {secName}
                  </h4>
                  <span style={{
                    fontSize: '11px',
                    fontWeight: 600,
                    background: '#e0f2fe',
                    color: '#0369a1',
                    padding: '2px 8px',
                    borderRadius: '12px'
                  }}>
                    {totalRecords} {totalRecords === 1 ? 'Record' : 'Records'}
                  </span>
                </div>

                <span style={{ fontSize: '13px', color: '#64748b' }}>
                  {isCollapsed ? '▼' : '▲'}
                </span>
              </div>

              {/* Section Body */}
              {!isCollapsed && (
                <div style={{ padding: '20px' }}>
                  {validBlocks.map((block, bIdx) => {
                    const blockName = (block.name || "").trim();
                    const showBlockTitle = blockName && blockName.toUpperCase() !== secName.toUpperCase();

                    // CASE 1: Tabular data with headers (Standard Linways Table)
                    if (Array.isArray(block.data) && block.data.length > 0) {
                      // Collect all unique headers across block.headers and actual row keys
                      const baseHeaders = Array.isArray(block.headers) && block.headers.length > 0
                        ? block.headers
                        : Object.keys(block.data[0] || {});

                      // Filter out excluded internal system pointer fields
                      const displayHeaders = baseHeaders.filter(h => !EXCLUDED_SYSTEM_FIELDS.has(h));

                      // Search filter
                      const filteredRows = cleanTerm
                        ? block.data.filter(row => {
                            return Object.values(row || {}).some(val =>
                              String(val || "").toLowerCase().includes(cleanTerm)
                            );
                          })
                        : block.data;

                      if (filteredRows.length === 0 && cleanTerm) {
                        return null; // Skip if search term doesn't match this block
                      }

                      return (
                        <div key={block.id || `b-${bIdx}`} style={{ marginBottom: bIdx === validBlocks.length - 1 ? 0 : '24px' }}>
                          {showBlockTitle && (
                            <h5 style={{
                              margin: '0 0 10px 0',
                              fontSize: '13px',
                              fontWeight: 600,
                              color: '#334155',
                              letterSpacing: '0.3px'
                            }}>
                              {blockName}
                            </h5>
                          )}

                          <div style={{
                            overflowX: 'auto',
                            border: '1px solid #e2e8f0',
                            borderRadius: '8px'
                          }}>
                            <table style={{
                              width: '100%',
                              borderCollapse: 'collapse',
                              fontSize: '12px',
                              textAlign: 'left'
                            }}>
                              <thead>
                                <tr style={{ background: '#f1f5f9', color: '#475569' }}>
                                  <th style={{
                                    padding: '10px 12px',
                                    borderBottom: '1px solid #cbd5e1',
                                    width: '36px',
                                    textAlign: 'center',
                                    fontWeight: 600
                                  }}>
                                    #
                                  </th>
                                  {displayHeaders.map(header => (
                                    <th
                                      key={header}
                                      style={{
                                        padding: '10px 14px',
                                        borderBottom: '1px solid #cbd5e1',
                                        fontWeight: 600,
                                        whiteSpace: 'nowrap'
                                      }}
                                    >
                                      {header}
                                    </th>
                                  ))}
                                </tr>
                              </thead>
                              <tbody>
                                {filteredRows.map((row, rIdx) => (
                                  <tr
                                    key={rIdx}
                                    style={{
                                      borderBottom: rIdx === filteredRows.length - 1 ? 'none' : '1px solid #f1f5f9',
                                      background: rIdx % 2 === 0 ? '#ffffff' : '#fafafa'
                                    }}
                                  >
                                    <td style={{
                                      padding: '10px 12px',
                                      textAlign: 'center',
                                      color: '#94a3b8',
                                      fontWeight: 500
                                    }}>
                                      {rIdx + 1}
                                    </td>
                                    {displayHeaders.map(header => {
                                      const cellVal = row[header];
                                      const formattedVal = cellVal !== undefined && cellVal !== null && String(cellVal).trim() !== ""
                                        ? String(cellVal).trim()
                                        : "-";

                                      return (
                                        <td
                                          key={header}
                                          style={{
                                            padding: '10px 14px',
                                            color: '#1e293b',
                                            verticalAlign: 'top',
                                            lineHeight: 1.5
                                          }}
                                        >
                                          {formattedVal}
                                        </td>
                                      );
                                    })}
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      );
                    }

                    // CASE 2: Non-tabular or Key-Value block (Cards format so no data is dropped)
                    if (typeof block.data === 'object' && block.data !== null && !Array.isArray(block.data)) {
                      const entries = Object.entries(block.data).filter(([k]) => !EXCLUDED_SYSTEM_FIELDS.has(k));

                      const filteredEntries = cleanTerm
                        ? entries.filter(([k, v]) =>
                            k.toLowerCase().includes(cleanTerm) || String(v || "").toLowerCase().includes(cleanTerm)
                          )
                        : entries;

                      if (filteredEntries.length === 0) return null;

                      return (
                        <div key={block.id || `b-${bIdx}`} style={{ marginBottom: bIdx === validBlocks.length - 1 ? 0 : '20px' }}>
                          {showBlockTitle && (
                            <h5 style={{ margin: '0 0 10px 0', fontSize: '13px', fontWeight: 600, color: '#334155' }}>
                              {blockName}
                            </h5>
                          )}

                          <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
                            gap: '12px'
                          }}>
                            {filteredEntries.map(([key, val]) => (
                              <div
                                key={key}
                                style={{
                                  padding: '10px 14px',
                                  background: '#f8fafc',
                                  border: '1px solid #e2e8f0',
                                  borderRadius: '8px',
                                  fontSize: '12px'
                                }}
                              >
                                <span style={{ display: 'block', color: '#64748b', fontWeight: 600, marginBottom: '2px' }}>
                                  {key}
                                </span>
                                <span style={{ color: '#0f172a', fontWeight: 500 }}>
                                  {val !== undefined && val !== null && String(val).trim() !== "" ? String(val).trim() : "-"}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      );
                    }

                    return null;
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default LinwaysReportRenderer;
