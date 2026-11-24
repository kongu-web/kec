import React from 'react';

/**
 * Renders bullet point list from array or string.
 * Strips leading bullet symbols (•, -, *) so that CSS ::before pseudo-elements
 * render single clean icons without duplicated bullets.
 */
export const renderBulletList = (data) => {
  if (!data) return <li>N/A</li>;
  const items = Array.isArray(data) ? data : [data];
  const list = [];
  items.forEach((item, i) => {
    const str = String(item || "").trim();
    if (!str) return;
    if (str.includes('\n') || str.includes('•')) {
      const lines = str.split('\n').map(l => l.trim()).filter(Boolean);
      lines.forEach((line, lIdx) => {
        const clean = line.replace(/^[•\t\-\*]+\s*/, '').trim();
        if (clean) list.push(<li key={`${i}-${lIdx}`}>{clean}</li>);
      });
    } else {
      const clean = str.replace(/^[•\t\-\*]+\s*/, '').trim();
      if (clean) list.push(<li key={i}>{clean}</li>);
    }
  });
  return list.length > 0 ? list : <li>N/A</li>;
};

/**
 * Determines whether the data represents multi-point bullet content.
 */
export const hasPoints = (data) => {
  if (!data) return false;
  if (Array.isArray(data)) {
    if (data.length > 1) return true;
    const str = String(data[0] || "");
    return str.includes('\n') || str.includes('•');
  }
  const str = String(data);
  return str.includes('\n') || str.includes('•');
};

/**
 * Formats library specification name and value.
 * Preserves custom spacing and parses <b>...</b>, <strong>...</strong>, or **...** tags.
 */
export const formatLibraryContent = (val) => {
  if (val === null || val === undefined) return "";
  const str = String(val);
  if (!str.includes("<b") && !str.includes("<strong") && !str.includes("**")) {
    return str;
  }
  const regex = /<b>(.*?)<\/b>|<strong>(.*?)<\/strong>|\*\*(.*?)\*\*/gis;
  const parts = [];
  let lastIndex = 0;
  let match;
  while ((match = regex.exec(str)) !== null) {
    if (match.index > lastIndex) {
      parts.push(str.substring(lastIndex, match.index));
    }
    const boldContent = match[1] || match[2] || match[3];
    parts.push(<strong key={match.index}>{boldContent}</strong>);
    lastIndex = regex.lastIndex;
  }
  if (lastIndex < str.length) {
    parts.push(str.substring(lastIndex));
  }
  return parts;
};
