import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Lightweight dynamic SEO component for managing title, meta description, and canonical links.
 * Works seamlessly with React 18 & react-router-dom without heavy extra dependencies.
 */
export default function SEOHead({
  title = "Kongu Engineering College | KEC Autonomous Institution",
  description = "Kongu Engineering College - Empowering engineering minds through excellence in education, research, and innovation in Perundurai, Erode.",
  canonical,
  keywords,
  type = "website",
  image = "/logo512.png"
}) {
  const location = useLocation();
  const currentUrl = `https://kongu.ac.in${location.pathname}`;

  useEffect(() => {
    // 1. Update Title
    const formattedTitle = title.includes("Kongu") || title.includes("KEC")
      ? title
      : `${title} | Kongu Engineering College (KEC)`;
    document.title = formattedTitle;

    // 2. Helper to set or create meta tags
    const updateMetaTag = (attributeName, attributeValue, contentValue) => {
      let meta = document.querySelector(`meta[${attributeName}="${attributeValue}"]`);
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute(attributeName, attributeValue);
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', contentValue);
    };

    // 3. Update Standard Meta Description
    updateMetaTag('name', 'description', description);

    if (keywords) {
      updateMetaTag('name', 'keywords', keywords);
    }

    // 4. Update OpenGraph Tags
    updateMetaTag('property', 'og:title', formattedTitle);
    updateMetaTag('property', 'og:description', description);
    updateMetaTag('property', 'og:url', canonical || currentUrl);
    updateMetaTag('property', 'og:type', type);
    updateMetaTag('property', 'og:image', image.startsWith('http') ? image : `https://kongu.ac.in${image}`);

    // 5. Update Twitter Tags
    updateMetaTag('name', 'twitter:title', formattedTitle);
    updateMetaTag('name', 'twitter:description', description);
    updateMetaTag('name', 'twitter:url', canonical || currentUrl);
    updateMetaTag('name', 'twitter:image', image.startsWith('http') ? image : `https://kongu.ac.in${image}`);

    // 6. Update Canonical Link
    let linkCanonical = document.querySelector('link[rel="canonical"]');
    if (!linkCanonical) {
      linkCanonical = document.createElement('link');
      linkCanonical.setAttribute('rel', 'canonical');
      document.head.appendChild(linkCanonical);
    }
    linkCanonical.setAttribute('href', canonical || currentUrl);
  }, [title, description, canonical, keywords, type, image, currentUrl]);

  return null;
}
