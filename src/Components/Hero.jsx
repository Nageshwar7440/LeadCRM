import React from "react";
import "../Style/Hero.css";

const Hero = () => {
  return (
    <section>
      <div
        className="hero container"
        style={{
          backgroundImage: "url('./assets/background-1.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="hero-title-bar">
          <img src="./assets/Frame.svg" alt="icon" />
          Thousands of Professional using LeadCRM
        </div>

        <h1 className="hero-title">
          LinkedIn CRM Integration <br></br>
          Capture, Sync and Enrich in{" "}
          <span className="highlight">Both Ways.</span>
        </h1>

        <p className="hero-subtitle">
          Automatically sync LinkedIn prospects to your CRM and overlay existing
          CRM contacts on LinkedIn profiles. Complete bi-directional integration
          with HubSpot, Salesforce, and Pipedrive.
        </p>

        <div className="works-app">
          <span>Works with</span>
          <img src="./assets/Group-1.svg" alt="icon" />
          <img src="./assets/Group -2.svg" alt="icon" />
          <img src="./assets/Group-3.svg" alt="icon" />
        </div>

        <div className="reviews">
          <div className="review-item">
            <div className="social-icons">
              <img src="./assets/chrome.svg" alt="Chrome" />
            </div>
            <p className="stars">★★★★★</p>
            <span>5/5</span>
          </div>
          <div className="review-item">
            <div className="social-icons">
              <img src="./assets/playStore.svg" alt="Telegram" />
            </div>
            <p className="stars">★★★★★</p>
            <span>5/5</span>
          </div>
        </div>

        <div className="hero-buttons">
          <button className="btn-chrome">
            <span>
              Available in <br />
              <strong>Chrome Web Store</strong>
            </span>
            <img src="./assets/chrome1.svg" alt="Chrome" />
          </button>
          <button className="btn-account">Get a Free Trial Now!</button>
        </div>
      </div>


    </section>
  );
};

export default Hero;
