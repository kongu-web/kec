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

/**
 * Renders laboratory details supporting paragraphs, subheadings, and bullet lists.
 * Matches the layout regardless of whether data is an array or a string (from admin panel).
 */
export const renderLabDetail = (detail) => {
  if (!detail) return null;

  // Case 1: If it's an array
  if (Array.isArray(detail)) {
    return detail.map((item, index) => {
      const str = String(item || "").trim();
      if (!str) return null;
      if (str.startsWith("* ") || str.startsWith("## ")) {
        return <h2 key={index}>{str.replace(/^(\*|##)\s+/, '')}</h2>;
      } else if (str.startsWith("- ") || str.startsWith("• ")) {
        return <li key={index}>{str.replace(/^[•\t\-\*]+\s*/, '')}</li>;
      } else {
        return <p key={index}>{str}</p>;
      }
    });
  }

  const str = String(detail).trim();
  if (!str) return null;

  // Case 2: If it already contains structured HTML tags like <p>, <ul>, <li>, <h2>, <h3>, <h4>, <table>
  if (/<(p|ul|ol|li|h2|h3|h4|div|table)[^>]*>/i.test(str)) {
    return <div className="lab-rich-detail" dangerouslySetInnerHTML={{ __html: str }} />;
  }

  // Case 3: Plain text with newlines, bullets, and section headings
  const lines = str.split('\n').map(l => l.trimEnd());
  const elements = [];
  let currentParagraph = [];
  let currentList = [];

  const flushParagraph = () => {
    if (currentParagraph.length > 0) {
      const pText = currentParagraph.join(' ').trim();
      if (pText) {
        elements.push(
          <p key={`p-${elements.length}`}>{pText}</p>
        );
      }
      currentParagraph = [];
    }
  };

  const flushList = () => {
    if (currentList.length > 0) {
      elements.push(
        <ul key={`ul-${elements.length}`} style={{ listStyle: 'none', padding: 0, margin: '0 0 15px 0' }}>
          {currentList.map((item, idx) => (
            <li key={idx}>{item}</li>
          ))}
        </ul>
      );
      currentList = [];
    }
  };

  lines.forEach((rawLine, idx) => {
    const line = rawLine.trim();

    if (!line) {
      flushList();
      flushParagraph();
      return;
    }

    const isBullet = /^[•\-\*]\s+/.test(line) || line.startsWith('•');
    const isExplicitHeading = (
      /^(\*\s+[A-Za-z]|##\s+|[A-Za-z0-9\s\(\)\/_\-]+:\s*$)/.test(line) ||
      (/^[A-Z\s0-9\(\)\/\-_]{4,}:?$/.test(line) && line.length < 50)
    ) && !isBullet;

    if (isExplicitHeading) {
      flushList();
      flushParagraph();
      const cleanHeading = line.replace(/^(\*|##)\s*/, '').trim();
      elements.push(<h2 key={`h-${idx}`}>{cleanHeading}</h2>);
    } else if (isBullet) {
      flushParagraph();
      const cleanItem = line.replace(/^[•\t\-\*]+\s*/, '').trim();
      currentList.push(cleanItem);
    } else {
      flushList();
      currentParagraph.push(line);
    }
  });

  flushList();
  flushParagraph();

  return elements.length > 0 ? elements : <p>{str}</p>;
};
