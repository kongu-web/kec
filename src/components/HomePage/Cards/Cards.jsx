import React, { useState, useEffect } from 'react';
import './Cards.css';
import { useNavigate } from 'react-router-dom';
import { fetchJsonWithFallback } from '../../../config/api';
import SectionLoader from '../../Common/SectionLoader/SectionLoader';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faBuilding,
  faRankingStar,
  faStar,
  faAward,
  faTowerCell,
  faNewspaper,
  faGraduationCap,
  faTrophy,
  faBriefcase,
  faLink,
  faFileText
} from '@fortawesome/free-solid-svg-icons';

// Mapping string representation of icons to FontAwesome icons
const ICON_MAP = {
  faBuilding: faBuilding,
  faRankingStar: faRankingStar,
  faStar: faStar,
  faAward: faAward,
  faTowerCell: faTowerCell,
  faNewspaper: faNewspaper,
  faGraduationCap: faGraduationCap,
  faTrophy: faTrophy,
  faBriefcase: faBriefcase,
  faLink: faLink,
  faFileText: faFileText
};

const Cards = () => {
  const navigate = useNavigate();
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    const fetchCards = async () => {
      try {
        const { data } = await fetchJsonWithFallback('/kec/section-card');
        if (!mounted) return;
        if (Array.isArray(data)) {
          const formatted = data.map(item => {
            const iconObj = ICON_MAP[item.icon_name] || faLink;
            return {
              title: item.title,
              path: item.path,
              logo: <FontAwesomeIcon icon={iconObj} color={item.color || "#e06563"} />
            };
          });
          setCards(formatted);
        }
      } catch (err) {
        console.error("Failed to load dynamic section cards:", err);
      } finally {
        if (mounted) setLoading(false);
      }
    };

    fetchCards();
    return () => {
      mounted = false;
    };
  }, []);

  if (loading) {
    return (
      <div className="kec-cards-container">
        <SectionLoader compact label="Loading quick links..." />
      </div>
    );
  }

  return (
    <div className="kec-cards-container">
      {cards.map((card, index) => (
        <div
          className="kec-card"
          key={index}
          onClick={() => navigate(card.path)}
          style={{ cursor: 'pointer' }}
        >
          <div className="kec-card-logo">{card.logo}</div>
          <div className="kec-card-title">{card.title}</div>
        </div>
      ))}
    </div>
  );
};

export default Cards;
