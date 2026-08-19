import React from 'react';

const DeptHighlightsSection = ({ highlights }) => {
  if (!highlights || (typeof highlights === 'object' && Object.keys(highlights).length === 0)) {
    return <p className="text-slate-400 text-xs py-6 text-center border border-dashed rounded-xl">No highlights available.</p>;
  }

  const entries = Array.isArray(highlights)
    ? highlights
    : typeof highlights === 'string'
    ? highlights.split('\n').filter(Boolean)
    : Object.entries(highlights);

  const sections = [];
  let currentGroup = { heading: null, items: [], detailsMap: [] };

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

    // Check if cleanKey is a HEADING (ends with ':' or contains ':' with boolean val)
    const isHeading = cleanKey.endsWith(':') || (cleanKey.includes(':') && (val === true || val === ''));

    if (isHeading) {
      if (currentGroup.heading || currentGroup.items.length > 0 || currentGroup.detailsMap.length > 0) {
        sections.push(currentGroup);
      }
      currentGroup = {
        heading: cleanKey.replace(/:$/, '').trim(),
        items: [],
        detailsMap: []
      };
    } else {
      // It's a Bullet Point or Detailed Key-Value
      if (val === true || val === '' || val === false) {
        const cleanBullet = cleanKey.replace(/^[•\-*\s]+/, '').trim();
        if (cleanBullet) {
          currentGroup.items.push(cleanBullet);
        }
      } else {
        const valStr = Array.isArray(val) ? val.join(', ') : String(val);
        currentGroup.detailsMap.push({ category: cleanKey.replace(/_/g, ' '), details: valStr });
      }
    }
  });

  if (currentGroup.heading || currentGroup.items.length > 0 || currentGroup.detailsMap.length > 0) {
    sections.push(currentGroup);
  }

  return (
    <div className="dept-highlights-wrapper space-y-6 my-4">
      {sections.map((sec, idx) => (
        <div key={idx} className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm space-y-4">
          {sec.heading && (
            <h3 className="text-base md:text-lg font-black text-[#003d5b] tracking-tight pb-2 border-b border-slate-100 flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#91c04a]"></span>
              <span>{sec.heading}</span>
            </h3>
          )}

          {sec.items.length > 0 && (
            <ul className="space-y-2.5 pl-1">
              {sec.items.map((bullet, bIdx) => (
                <li key={bIdx} className="flex items-start gap-3 text-xs md:text-sm font-medium text-slate-700 leading-relaxed">
                  <span className="w-2 h-2 rounded-full bg-[#91c04a] mt-1.5 shrink-0 shadow-xs"></span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          )}

          {sec.detailsMap.length > 0 && (
            <div className="overflow-x-auto rounded-xl border border-slate-200/80 mt-3">
              <table className="w-full text-xs text-left">
                <thead className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider border-b border-slate-200/80">
                  <tr>
                    <th className="p-3">Category</th>
                    <th className="p-3">Details</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {sec.detailsMap.map((d, dIdx) => (
                    <tr key={dIdx} className="hover:bg-slate-50/50">
                      <td className="p-3 font-semibold text-[#003d5b]">{d.category}</td>
                      <td className="p-3 text-slate-600 font-medium">{d.details}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default DeptHighlightsSection;
