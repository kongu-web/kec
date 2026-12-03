import React, { useState } from "react";
import Navbar from "./navbar/Navbar";
import Banner from "./Banner/Banner";
import AboutSection from "./AboutSection/AboutSection";
import AcademicsSection from "./AcademicsSection/AcademicsSection";
import FelicitationSection from "./FelicitationSection/FelicitationSection";
import LegacySection from "./LegacySection/LegacySection";
import ExcellenceInPlacements from "./ExcellenceInPlacements/ExcellenceInPlacements";
import InnovationSection from "./InnovationSection/InnovationSection";
import CampusLife from "./CampusLife/CampusLife";
import RecruitingPartners from "./RecruitingPartners/RecruitingPartners";
import Testimonials from "./Testimonials/Testimonials";
import EventsSection from "./EventsSection/EventsSection";

import Hero from "./Hero/Hero";
import Slider from "./Slider/Slider";
import About from "./About/About";
import VideoSlider from "./VideoSlider/VideoSlider";
import Cards from "./Cards/Cards";
// import Data from './Data/Data';
// import Newsletter from './Newsletter/Newletter';
import MoU from "./MoU/MoU";
import EndBanner from "./EndBanner/EndBanner";
import Contact from "./Contact/Contact";
import Footer from "./Footer/Footer";
import Section from "./Section/Section";
import Campus from "./Campus/Campus";
// import Scroller from './Scroller/Scroller';
// import Rankdata from './Ranking/Rankdata';
import Ranking from "./Ranking/Ranking";
import Ecosystem from "./Ecosystem/Ecosystem";
import Placement from "./Placement/Placement";
import Department from "./Department/Department";
import FlashNews from "../FlashNews";
import Homepopup from '../Homepopup';
import SEOHead from "../Common/SEOHead";

const HomePage = () => {
  return (
    <div className="body">
      <SEOHead
        title="Kongu Engineering College | Autonomous Institution | Perundurai, Erode"
        description="Kongu Engineering College (KEC) - Premier Autonomous Engineering Institution in Perundurai, Erode, accredited with NAAC A++ Grade and NBA."
        canonical="https://kongu.ac.in/"
        keywords="Kongu Engineering College, KEC, Engineering College Perundurai, Autonomous Engineering College Tamil Nadu, AICTE, NBA, NAAC A++, Top Engineering Colleges Erode"
      />
      {/* <Section/> */}
      <Navbar />
      <Banner />
      <ExcellenceInPlacements />
      <AboutSection />
      <AcademicsSection />
      <EventsSection />
      <FelicitationSection />
      <LegacySection />
      <InnovationSection />
      <CampusLife />
      <RecruitingPartners />
      <Testimonials />
      {/* <FlashNews/>  */}
      {/* <CampusVideo/>
      <Slider/>
      <About/> */}

      {/* <Data/> */}
      {/* <Department/>
       <VideoSlider/>
       
      <Ranking/>
      <Placement/> */}
      {/* <Newsletter/> */}
      {/* <Cards/>
      <Ecosystem/>
      <Hero/>
      <Campus/>
      <MoU/>
      <EndBanner/>
      <Contact/>
      <Footer/>
      <FlashNews/>
      <recuritment/> */}
      <Homepopup />
      <Footer />
    </div>
  );
};

export default HomePage;
