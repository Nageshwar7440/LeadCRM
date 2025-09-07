import React from "react";
import "../Style/Comparision.css";


const Comparision = () => {
  return (
    <section className="comparison">
      <h2 className="comparison-title">
        Every LinkedIn Prospector faces these daily challenges
      </h2>

      <div className="comparison-container">
       
        <div className="card without">
        <img src="./assets/withoutLeadCrm.png" alt="CRM illustration" />

          <h3 className="card-heading">Without LeadCRM</h3>

          <div className="card-item">
            <span className="icon" >X</span>
            <div>
              <p className="card-title">
                Manual Data Entry <span className="tag">3+ Hours wasted daily</span>
              </p>
              <p className="card-desc">
                Copying LinkedIn contacts to CRM manually plus losing conversation history
              </p>
            </div>
          </div>

          <div className="card-item">
            <span className="icon">X</span>
            <div>
              <p className="card-title">
                Incomplete Data <span className="tag">60% Data Incomplete</span>
              </p>
              <p className="card-desc">
                LinkedIn profiles missing Email and Phones from 700M+ Database
              </p>
            </div>
          </div>

          <div className="card-item">
            <span className="icon">X</span>
            <div>
              <p className="card-title">
                No CRM Visibility <span className="tag ">Zero context available</span>
              </p>
              <p className="card-desc">
                Can’t see existing CRM contacts when browsing LinkedIn profiles
              </p>
            </div>
          </div>

          <div className="card-item">
            <span className="icon">X</span>
            <div>
              <p className="card-title">
                Limited Productivity <span className="tag ">No smart assistance</span>
              </p>
              <p className="card-desc">
                Writing messages manually plus no AI assistant for reply, invite or comments
              </p>
            </div>
          </div>
        </div>

       
        <div className="card with">
            <img src="./assets/withLeadCrm.png" alt="withLeadCrm"/>
          <h3 className="card-heading"><span style={{ color: "green" }}>With LeadCRM</span>
           <img src="./assets/crm.svg" alt="crm"/><span className="tag green">4+ Hours/day Saved</span>
          </h3>

          <div className="card-item">
          <img src=".\assets\icon1.svg" alt="icon1"></img>
            <div>
              <p className="card-title">Complete Bi-Directional Sync</p>
              <p className="card-desc">
                Automatically sync contacts, messages, and notes between LinkedIn and your CRM in real time.
              </p>
            </div>
          </div>

          <div className="card-item">
            <img  src=".\assets\icon2.svg" alt="icon1"></img>
            <div>
              <p className="card-title">700M+ Contacts + Enrichment</p>
              <p className="card-desc">
                Get verified emails and phone numbers from a vast global database.
              </p>
            </div>
          </div>

          <div className="card-item">
            <img  src=".\assets\icon3.svg" alt="icon3"></img>
            <div>
              <p className="card-title">CRM Overlay on LinkedIn</p>
              <p className="card-desc">
                See full CRM insights directly on LinkedIn profiles without switching tabs.
              </p>
            </div>
          </div>

          <div className="card-item">
                      <img  src=".\assets\icon4.svg" alt="icon4"></img>
            <div>
              <p className="card-title">AI Response + Templates + Bulk Exports</p>
              <p className="card-desc">
                Save time with AI-crafted replies, pre-built templates, and one-click data exports.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="cta">
        <button className="cta-btn">Start Using LeadCRM Now</button>
        <p className="cta-note">Save 40+ hours every Month</p>
      </div>
    </section>
  );
};

export default Comparision;
