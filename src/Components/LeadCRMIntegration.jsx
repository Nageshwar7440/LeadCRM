import React from "react";
import "../Style/LeadCRMIntegration.css";
import { FaLinkedin } from "react-icons/fa";

const LeadCRMIntegration = () => {
  return (
    <section className="integration-section">
      <h2 className="integration-title">Our Supported LeadCRM</h2>
      <p className="integration-subtitle">
        LeadCRM provides Native Integrations with popular CRM tools to make the most out of your LinkedIn prospecting.
        We don’t want you to miss any revenue opportunity on the internet!
      </p>

      <div className="integration-flow container">
        <div className="integration-left">
            
          <div className="integration-item">
            <div className="integration-image">
            <img src="./assets/Message.svg" alt="Conversation" />
            </div>
            <div className="integration-social">
                <FaLinkedin style={{ color: "blue" }} />

            <span >Conversation</span>
            </div>
          </div>
          <div className="integration-item">
             <div className="integration-image">
            <img src="./assets/Contact.svg" alt="Contacts" />
            </div>
            <div className="integration-social">
                 <FaLinkedin style={{ color: "blue" }} />
            <span>Contacts</span>
            </div>
          </div>
          <div className="integration-item">
             <div className="integration-image">
            <img src="./assets/Companies.svg" alt="Companies" />
            </div>
            <div className="integration-social">
                 <FaLinkedin style={{ color: "blue" }} />
            <span>Companies</span>
            </div>
          </div>
        </div>
<svg className="integration-lines" viewBox="0 0 800 300" preserveAspectRatio="none">
          <path d="M 50 50 C 250 50, 400 150, 400 150" stroke="#00aaff" strokeWidth="2" strokeDasharray="5,5" fill="none" />
          <path d="M 50 150 C 250 150, 400 150, 400 150" stroke="#00aaff" strokeWidth="2" strokeDasharray="5,5" fill="none" />
          <path d="M 50 250 C 250 250, 400 150, 400 150" stroke="#00aaff" strokeWidth="2" strokeDasharray="5,5" fill="none" />
          <path d="M 400 150 C 550 150, 750 150, 750 50" stroke="#ff6b6b" strokeWidth="2" strokeDasharray="5,5" fill="none" />
          <path d="M 400 150 C 550 150, 750 150, 750 150" stroke="#21c55d" strokeWidth="2" strokeDasharray="5,5" fill="none" />
          <path d="M 400 150 C 550 150, 750 150, 750 250" stroke="#f97316" strokeWidth="2" strokeDasharray="5,5" fill="none" />
        </svg>
        <div className="integration-center">
          <img src="./assets/Crm.svg" alt="LeadCRM" />
        </div>

      
        <div className="integration-right">
          <div className="crm-app">
            <img src="./assets/Group-1.svg" alt="HubSpot" />
          </div>
          <div className="crm-app">
            <img src="./assets/Group -2.svg" alt="Pipedrive" />
          </div>
          <div className="crm-app">
            <img src="./assets/Group-3.svg" alt="Salesforce" />
          </div>
          <div className="crm-app">
            <img src="./assets/CRM-icon.svg" alt="Zoho CRM" />
          </div>
        </div>
      </div>

      <div className="integration-btn">
        <button>Lets Integrate your CRM Now!</button>
      </div>
    </section>
  );
};

export default LeadCRMIntegration;
