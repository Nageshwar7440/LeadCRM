import React, { useState } from "react";
import "../Style/Features.css";

const tabs = [
  { id: 1, label: "CRM Data Enrichment", icon: "./assets/Features-1.svg" },
  { id: 2, label: "CRM Data Sync", icon: "./assets/Features-2.svg" },
  { id: 3, label: "Bulk Export & Enrichment", icon: "./assets/Features-3.svg" },
  { id: 4, label: "AI Productivity", icon: "./assets/Features-4.svg" },
];
const vendors = [
  { id: 1, name: "DropContact", icon: "./assets/Vendor-1.svg", status: "X Contacts Not Found" },
  { id: 2, name: "Datagma", icon: "./assets/Vendor-2.svg", status: "X Contacts Not Found" },
  { id: 3, name: "Rocket Reach", icon: "./assets/Vendor-3.svg", status: "X Contacts Not Found" },
  { id: 4, name: "Signal Hire", icon: "./assets/Vendor-4.svg", status: "" },
];
const Features = () => {
  const [activeTab, setActiveTab] = useState(1);

  return (
    <section className="features">
      <div className="container">
        <div className="features-head">
          <h2>Complete LinkedIn Sales Solutions</h2>
          <p>Everything you need for professional LinkedIn prospecting</p>

          <div className="tabs">
            {tabs.map((index) => (
              <button
                key={index.id}
                className={`tab-btn ${activeTab === index.id ? "active" : ""}`}
                onClick={() => setActiveTab(index.id)}
              >
                <img src={index.icon} alt={index.name} />
                <span className="tab-label">{index.label}</span>
              </button>
            ))}
          </div>

          <p className="note">
            It’s hard to find the accurate contact data for every prospects by{" "}
            <span className="badge">Incomplete Data</span>
          </p>
        </div>

        <div className="cards">
          <div className="card">
            <h3 className="card-title">
              Here is how <span className="card-title-dark">LeadCRM tackles</span> that situation. <br />
              <span className="link">Try LeadCRM Data Enrichment →</span>
            </h3>

            <div className="profile">
              <div className="profile-left">
                <div className="profile-left-img">
                <img src="./assets/David.svg" alt="user" />
                <img src="./assets/Features-5.svg" alt="user" />
                <img src="./assets/Features-6.svg" alt="user" />
</div>
                <div>
                  <h4>David Steinhoff</h4>
                  <p>davids@email.com ✔</p>
                  <p>+1 932 xxx xxx</p>
                  <button className="btn">Contacts Found</button>
                </div>
              </div>
              <div className="filters">
                <img src="./assets/SearchFilter.jpg" alt="SearchFilter"></img>
              </div>


            </div>
          </div>

          <div className="card">
            <h3 className="card-title">
              If it does not work for you, try our{" "}
              <span className="link">Advanced Waterfall Enrichment →</span>
            </h3>

             <div className="vendor-card">
      {vendors.map((vendor, index) => (
        <div key={vendor.id} className="vendor-row">
          <div className="vendor-left">
            <span className="vendor-label">Vendor {vendor.id}</span>
            <div className="vendor-box">
              <img src={vendor.icon} alt={vendor.name} />
              <span className="vendor-name">{vendor.name}</span>
            </div>
          </div>
          <span className={`vendor-status ${vendor.status.includes("X") ? "error" : "success"}`}>
            {vendor.status}
          </span>

         
          {index !== vendors.length - 1 && <div className="arrow">↓</div>}
        </div>
      ))}
    </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
