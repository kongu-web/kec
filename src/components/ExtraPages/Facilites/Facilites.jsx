import React, { useState, useEffect } from "react";
import "./Facilities.css";
import { useNavigate } from "react-router-dom";
import Navbar from "../../HomePage/navbar/Navbar";
import Section from "../../HomePage/Section/Section";
import Footer from "../../HomePage/Footer/Footer";
import Spinner from "../../Spinner";

import pe from "../../../assets/images/physicaldept.webp";
import hostel from "../../../assets/images/hostel.webp";
import transport from "../../../assets/images/bus.webp";
import dispensary from "../../../assets/images/dispensary.webp";
import wifi from "../../../assets/images/wifi.webp";
import ambulance from "../../../assets/images/ambulance.webp";
import foodcourt from "../../../assets/images/foodcourt.webp";
import ro from "../../../assets/images/ro.webp";
import amentiy from "../../../assets/images/amenity.webp";
import atm from "../../../assets/images/bank.webp";
import postoffice from "../../../assets/images/postoffice.webp";
import powersupply from "../../../assets/images/power.webp";
import library from "../../../assets/images/library.webp";

const defaultFacilities = [
  { name: "Physical Education", image: pe, path: "/facilities/physicaldept" },
  { name: "Library", image: library, path: "/facilities/library" },
  { name: "Hostels and Accommodation", image: hostel, path: "/facilities/hostelsandaccomodation" },
  { name: "Transport", image: transport, path: "/facilities/transport" },
  { name: "Dispensary", image: dispensary, path: "/facilities/dispensary" },
  { name: "WiFi Facility", image: wifi },
  { name: "Ambulance", image: ambulance },
  { name: "Foodcourt", image: foodcourt },
  { name: "RO Purifier", image: ro },
  { name: "Amenity Centre", image: amentiy },
  { name: "KVB Bank & ATM", image: atm },
  { name: "Post Office", image: postoffice },
  { name: "24 x 7 Power Supply", image: powersupply },
];

const API_URL = ((typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')) ? 'http://localhost:8000' : (process.env.REACT_APP_API_URL || 'https://api.kongu.edu'));

const getFacilityImage = (heading) => {
  const text = (heading || '').toLowerCase();
  if (text.includes('sport') || text.includes('physical') || text.includes('gym') || text.includes('athletic')) return pe;
  if (text.includes('library') || text.includes('book') || text.includes('reading')) return library;
  if (text.includes('hostel') || text.includes('accomodation') || text.includes('room')) return hostel;
  if (text.includes('transport') || text.includes('bus') || text.includes('vehicle')) return transport;
  if (text.includes('dispensary') || text.includes('medical') || text.includes('health') || text.includes('hospital')) return dispensary;
  if (text.includes('wifi') || text.includes('internet') || text.includes('net')) return wifi;
  if (text.includes('ambulance') || text.includes('emergency')) return ambulance;
  if (text.includes('food') || text.includes('canteen') || text.includes('mess') || text.includes('court') || text.includes('cafe')) return foodcourt;
  if (text.includes('ro') || text.includes('water') || text.includes('purifier') || text.includes('drink')) return ro;
  if (text.includes('amenity') || text.includes('store') || text.includes('shop') || text.includes('stationery')) return amentiy;
  if (text.includes('atm') || text.includes('bank') || text.includes('kvb')) return atm;
  if (text.includes('post') || text.includes('mail') || text.includes('courier')) return postoffice;
  if (text.includes('power') || text.includes('electricity') || text.includes('generator') || text.includes('energy')) return powersupply;
  return amentiy;
};

const Facilities = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [dbFacilities, setDbFacilities] = useState([]);

  useEffect(() => {
    const fetchDbFacilities = async () => {
      try {
        const resp = await fetch(`${API_URL}/kec/facilities`);
        if (resp.ok) {
          const data = await resp.json();
          if (Array.isArray(data)) {
            setDbFacilities(data);
          }
        }
      } catch (err) {
        console.error("Failed to fetch facilities", err);
      }
    };
    fetchDbFacilities();

    const timer = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  const handleCardClick = (facility) => {
    const route = facility.page_link || facility.path;
    if (route) {
      if (route.startsWith("http://") || route.startsWith("https://")) {
        window.open(route, "_blank", "noopener,noreferrer");
      } else {
        navigate(route.startsWith("/") ? route : `/${route}`);
      }
    }
  };

  const dynamicCards = dbFacilities.map((dbF) => ({
    id: `db-${dbF.id}`,
    name: dbF.heading,
    subheading: dbF.subheading,
    page_link: dbF.page_link,
    image: getFacilityImage(dbF.heading),
  }));

  const allFacilities = [...defaultFacilities, ...dynamicCards];

  return loading ? (
    <Spinner />
  ) : (
    <>
      {/* <Section/> */}
      <Navbar />
      <div className="facilities-container">
        {allFacilities.map((facility, index) => {
          const hasLink = Boolean(facility.page_link || facility.path);
          return (
            <div
              className="facility-card"
              key={facility.id || `static-${index}`}
              onClick={() => handleCardClick(facility)}
              style={{
                cursor: hasLink ? "pointer" : "default",
              }}
              title={facility.subheading || facility.name}
            >
              <img src={facility.image} alt={facility.name} />
              <p>{facility.name}</p>
            </div>
          );
        })}
      </div>
      <Footer />
    </>
  );
};

export default Facilities;
