import React from "react";
import "../Style/Works.css";

const steps = [
  {
    id: 1,
    title: "Install the Extension",
    description:
      "Add LeadCRM to Chrome and connect your CRM in 2 minutes—secure and seamless.",
    img: "/assets/Works1.jpg", 
  },
  {
    id: 2,
    title: "Browse LinkedIn",
    description:
      "Use LinkedIn normally, our extension auto-captures data and reveals CRM contacts instantly.",
   img: "/assets/Works2.jpg",
  },
  {
    id: 3,
    title: "Get Enriched Data",
    description:
      "Enrich profiles with verified emails, phones, and company data with 95%+ accuracy guaranteed.",
    img: "/assets/Works3.jpg",
  },
  {
    id: 4,
    title: "Sync to CRM Instantly",
    description:
      "Prospect data syncs to your CRM instantly with history, tracking, and AI powered insights.",
   img: "/assets/Works4.jpg",
  },
];

const HowItWorks = () => {
  return (
    <section className="how-it-works">
      <h2 className="hiw-title">How it Works</h2>
      <p className="hiw-subtitle">
        From setup to success in <strong>4 simple steps</strong>
      </p>

      <div className="hiw-steps">
        {steps.map((step) => (
          <div key={step.id} className="hiw-card">
            <div className="hiw-number">{step.id}</div>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
            <img src={step.img} alt={step.title} className="hiw-img" />
          </div>
        ))}
      </div>

      <button className="hiw-btn">Try LeadCRM Now →</button>
    </section>
  );
};

export default HowItWorks;
