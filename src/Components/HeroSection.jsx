
import React from "react";
import "../Style/HeroSection.css";

const HeroSection = () => {
  return (
    <section className="heros-section">
      <h2 className="heros-subtitle">
        Join Thousands of Professionals Using LeadCRM
      </h2>

      <div className="heros-banner">
        <h1 className="heros-title">
          Your LinkedIn Powerhouse for Smarter Lead Management
        </h1>

      
        <div className="heros-logos">
          <img src="./assets/SalesForce.svg" alt="Salesforce" />
          <img src="./assets/HubSpot.svg" alt="Hubspot" />
          <img src="./assets/PipeDrive.svg" alt="Pipedrive" />
          <img src="./assets/Capetera.svg" alt="Capterra" />
           <img src="./assets/Rating.svg" alt="Capterra" />
        </div>

       
        <div className="heros-images">
          <img src="./assets/HeroSection1.jpg" alt="Preview 1" />
          <img src="./assets/HeroSection2.jpg" alt="Preview 2" />
          <img src="./assets/HeroSection3.jpg" alt="Preview 3" />
          <img src="./assets/HeroSection1.jpg" alt="Preview 4" />
        </div>
      </div>

      <div className="heros-btn">
        <button>Get Started Today →</button>
      </div>
    </section>
  );
};

export default HeroSection;
