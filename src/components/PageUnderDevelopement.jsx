import React from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "./HomePage/navbar/Navbar";
import Footer from "./HomePage/Footer/Footer";
import "./PageUnderDevelopement.css";

const PageUnderDevelopement = () => {
  const navigate = useNavigate();

  return (
    <>
      <Navbar />
      <div className="developing-container">
        <div className="content">
          <h1 className="title">Page Under Development</h1>
          <p className="description">
            We're working hard to bring you something amazing. Stay tuned for updates!
          </p>
          <div className="animation">
            <div className="circle"></div>
            <div className="circle"></div>
            <div className="circle"></div>
          </div>
          <button 
            className="pud-back-home-btn"
            onClick={() => navigate("/")}
          >
            Back to Home
          </button>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default PageUnderDevelopement;
