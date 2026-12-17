import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./LegacySection.css";
import { API_URL, fetchJsonWithFallback, resolveBackendFileUrl } from "../../../config/api";
import SectionLoader from "../../Common/SectionLoader/SectionLoader";
import {
  FaGraduationCap,
  FaTrophy,
  FaNewspaper,
  FaBuilding,
  FaStar,
  FaAward,
  FaBroadcastTower,
  FaBriefcase,
  FaLink,
  FaFileAlt
} from "react-icons/fa";

import award from "../../../assets/images/HomePage/award.webp";
import GraduationCap from "../../../assets/images/HomePage/GraduationCap.webp";
import Group from "../../../assets/images/HomePage/Group.webp";
import careergrowth from "../../../assets/images/HomePage/career-growth.webp";
import nirf from "../../../assets/images/HomePage/nirf.webp";

const ICON_MAP = {
  faBuilding: FaBuilding,
  faRankingStar: FaTrophy,
  faStar: FaStar,
  faAward: FaAward,
  faTowerCell: FaBroadcastTower,
  faNewspaper: FaNewspaper,
  faGraduationCap: FaGraduationCap,
  faTrophy: FaTrophy,
  faBriefcase: FaBriefcase,
  faLink: FaLink,
  faFileText: FaFileAlt
};

const localAssets = {
  'award.webp': award,
  'GraduationCap.webp': GraduationCap,
  'Group.webp': Group,
  'career-growth.webp': careergrowth,
  'nirf.webp': nirf
};

export default function LegacySection() {
  const [cards, setCards] = useState([]);
  const [sectionCards, setSectionCards] = useState([]);
  const [apiBase, setApiBase] = useState(API_URL);
  const [loadingCards, setLoadingCards] = useState(true);
  const [loadingSectionCards, setLoadingSectionCards] = useState(true);

  useEffect(() => {
    let mounted = true;
    fetchJsonWithFallback('/kec/legacy-cards')
      .then(({ data, baseUrl }) => {
        if (!mounted) return;
        if (baseUrl) setApiBase(baseUrl);
        if (Array.isArray(data)) {
          const sorted = [...data].sort((a, b) => (Number(a.order_num) || 0) - (Number(b.order_num) || 0));
          setCards(sorted);
        }
      })
      .catch(err => {
        console.error("Failed to fetch legacy cards:", err);
      })
      .finally(() => {
        if (mounted) setLoadingCards(false);
      });

    fetchJsonWithFallback('/kec/section-card')
      .then(({ data, baseUrl }) => {
        if (!mounted) return;
        if (baseUrl) setApiBase(baseUrl);
        if (Array.isArray(data)) {
          setSectionCards(data);
        }
      })
      .catch(err => {
        console.error("Failed to load section cards:", err);
      })
      .finally(() => {
        if (mounted) setLoadingSectionCards(false);
      });

    return () => {
      mounted = false;
    };
  }, []);

  const renderIcon = (iconVal) => {
    if (!iconVal) return null;
    if (iconVal.startsWith('/') || iconVal.startsWith('http')) {
      return <img src={resolveBackendFileUrl(iconVal, apiBase)} alt="Icon" loading="lazy" decoding="async" />;
    }
    if (localAssets[iconVal]) {
      return <img src={localAssets[iconVal]} alt="Icon" loading="lazy" decoding="async" />;
    }
    return <div className="emoji-icon">{iconVal}</div>;
  };

  const renderLogo = (logoVal) => {
    if (!logoVal) return null;
    if (logoVal.startsWith('/') || logoVal.startsWith('http')) {
      return <img src={resolveBackendFileUrl(logoVal, apiBase)} alt="Logo" loading="lazy" decoding="async" />;
    }
    if (localAssets[logoVal]) {
      return <img src={localAssets[logoVal]} alt="Logo" loading="lazy" decoding="async" />;
    }
    return null;
  };

  const renderTitleText = (title) => {
    if (!title) return '';
    // Fix typos like 55rd -> 55th, 126rd -> 126th
    const cleanedTitle = title.replace(/\b(\d+)(st|nd|rd|th)\b/gi, (match, num) => {
      const n = parseInt(num, 10);
      const lastTwo = n % 100;
      const lastOne = n % 10;
      let correctSuffix = 'th';
      if (lastTwo < 11 || lastTwo > 13) {
        if (lastOne === 1) correctSuffix = 'st';
        else if (lastOne === 2) correctSuffix = 'nd';
        else if (lastOne === 3) correctSuffix = 'rd';
      }
      return `${num}${correctSuffix}`;
    });

    const words = cleanedTitle.split(' ');
    const renderedWords = words.map((word, index) => {
      const ordMatch = word.match(/^(\d+)(st|nd|rd|th)(.*)$/i);
      let content = word;
      if (ordMatch) {
        content = (
          <>
            {ordMatch[1]}<sup>{ordMatch[2]}</sup>{ordMatch[3]}
          </>
        );
      }
      if (word === 'Grade' || word === 'Position') {
        return <span key={index}>{content}</span>;
      }
      return <React.Fragment key={index}>{content}</React.Fragment>;
    });
    
    return renderedWords.reduce((prev, curr, index) => {
      return index === 0 ? [curr] : [...prev, ' ', curr];
    }, []);
  };

  const renderTitle = (card) => {
    const titleContent = renderTitleText(card.title);
    if (card.card_class === 'blue') {
      return <h1>{titleContent}</h1>;
    }
    if (card.card_class === 'wide' || (card.title && card.title.includes('53rd'))) {
      return <h2>{titleContent}</h2>;
    }
    return <h3>{titleContent}</h3>;
  };

  const renderIconWrapper = (card) => {
    if (!card.icon) return null;
    const isFirstAwardCard = card.icon === 'award.webp' || (card.card_class === 'light' && card.icon === 'award.webp');
    const isEmoji = card.icon && !card.icon.includes('.');
    
    if (isEmoji) {
      return (
        <div className="star">
          {card.icon === '⭐' || card.icon === 'star' ? <FaStar style={{ color: '#eab308' }} /> : card.icon}
        </div>
      );
    }
    
    const wrapClass = isFirstAwardCard ? "icon-circle" : "cap";
    return (
      <div className={wrapClass}>
        {renderIcon(card.icon)}
      </div>
    );
  };

  return (
    <section className="legacy-section">
      <div className="legacy-left">
        <h1>
          Excellence in Every Aspect <br />
          <span>Learning Beyond Limits</span>
        </h1>

        <p>
          We are committed to excellence across every dimension of education and development. Kongu Engineering College is the first choice for ambitious students pursuing academic and professional success.
        </p>

        <blockquote>
          “With a cutting-edge curriculum, hands-on learning approach, dynamic
          faculty, and world-class infrastructure, we take pride in being a
          <strong> Top Placement-Offering College year after year!</strong>”
        </blockquote>
      </div>

      <div className="legacy-right">
        {/* Floating Prominent Top-Right NIRF Badge */}
        <div className="nirf-badge-top-right">
          {renderLogo("nirf.webp")}
        </div>

        {loadingCards ? (
          <div style={{ gridColumn: "1 / -1", width: "100%" }}>
            <SectionLoader label="Loading rankings & highlights..." minHeight="220px" />
          </div>
        ) : (
          cards.map((card, idx) => {
            const isLastOdd = (cards.length % 2 !== 0) && (idx === cards.length - 1);
            return (
              <div key={card.id || idx} className={`legacy-card ${card.card_class || ''} ${isLastOdd ? 'wide-last' : ''}`}>
                {renderIconWrapper(card)}
                {renderTitle(card)}

                {card.card_class === 'dark' ? (
                  <small>{card.subtext}</small>
                ) : (
                  <p>{card.subtext}</p>
                )}

                {card.tag && (
                  <span className={card.card_class === 'wide' || isLastOdd ? 'green-tag' : 'tag'}>
                    {card.tag}
                  </span>
                )}

                {card.card_class === 'light' && card.icon === 'career-growth.webp' && (
                  <div className="progress"></div>
                )}
              </div>
            );
          })
        )}
      </div>

      <div className="legacy-buttons">
        {loadingSectionCards ? (
          <SectionLoader compact label="Loading quick links..." />
        ) : (
          sectionCards.map((btn, idx) => {
            const IconComponent = ICON_MAP[btn.icon_name] || FaLink;
            return (
              <Link key={idx} to={btn.path} className="legacy-btn">
                <IconComponent /> {btn.title}
              </Link>
            );
          })
        )}
      </div>
    </section>
  );
}
