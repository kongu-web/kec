import React, { useState, useEffect } from 'react';
import './Cards.css';
import { useNavigate } from 'react-router-dom';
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

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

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

const StaticCardData = [
  { logo: <FontAwesomeIcon icon={faBuilding} color="#e06563" />, title: 'Placements', path: '/placement' },
  { logo: <FontAwesomeIcon icon={faRankingStar} color="#e06563" />, title: 'Rankings', path: '/rankings' },
  { logo: <FontAwesomeIcon icon={faStar} color="#e06563" />, title: 'Achievements', path: '/achievements' },
  { logo: <FontAwesomeIcon icon={faAward} color="#e06563" />, title: 'Awards', path: '/awards' },
  { logo: <FontAwesomeIcon icon={faTowerCell} color="#e06563" />, title: 'Updates', path: '/updates' },
  { logo: <FontAwesomeIcon icon={faNewspaper} color="#e06563" />, title: 'News Clippings', path: '/news-clippings' },
];

const Cards = () => {
  const navigate = useNavigate();
  const [cards, setCards] = useState([]);

  useEffect(() => {
    const fetchCards = async () => {
      try {
        const response = await fetch(`${API_URL}/kec/section-card`);
        if (response.ok) {
          const data = await response.json();
          if (data && data.length > 0) {
            // Map the API results to the UI-friendly icon layout
            const formatted = data.map(item => {
              const iconObj = ICON_MAP[item.icon_name] || faLink;
              return {
                title: item.title,
                path: item.path,
                logo: <FontAwesomeIcon icon={iconObj} color={item.color || "#e06563"} />
              };
            });
            setCards(formatted);
            return;
          }
        }
      } catch (err) {
        console.error("Failed to load dynamic section cards:", err);
      }
      // Fallback if data is empty or API failed
      setCards(StaticCardData);
    };

    fetchCards();
  }, []);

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
