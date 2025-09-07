import React from "react";
import "../Style/Footer.css";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram } from "react-icons/fa";
import { TfiEmail } from "react-icons/tfi";
import { MdAddCall } from "react-icons/md";
import { IoHelp } from "react-icons/io5";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="crm-footer container">
        <div className="footer-left">
          <div className="footer-logo">
             <img src="./assets/logo.png.svg" alt="logo" className="footer-logo" />
          </div>
          <p className="footer-desc">
            LeadCRM is LinkedIn integration tool for your CRM.
          </p>
          <div className="footer-socials">
            <a href="/FaFacebookF"><FaFacebookF /></a>
            <a href="/FaTwitter"><FaTwitter  /></a>
            <a href="/FaLinkedinIn"><FaLinkedinIn /></a>
            <a href="/FaInstagram"><FaInstagram /></a>
          </div>
        </div>

       
        <div className="footer-links">
          <div>
            <h4>Integrations</h4>
            <ul>
              <li>HubSpot</li>
              <li>Salesforce</li>
              <li>Pipedrive</li>
              <li>
                Close.io <span className="coming-soon">Coming Soon</span>
              </li>
              <li>
                Insightly <span className="coming-soon">Coming Soon</span>
              </li>
            </ul>
          </div>

          <div>
            <h4>Alternative</h4>
            <ul>
              <li>Surfe VS LeadCRM</li>
              <li>Linkmatch Alternative</li>
            </ul>
          </div>

          <div>
            <h4>Legal</h4>
            <ul>
              <li>Privacy Policy</li>
              <li>Terms of Use</li>
            </ul>
          </div>
        </div>

        {/* Right Section */}
        <div className="footer-contact">
          <h4>Contact Us</h4>
          <p> <a href="/TfiEmail"><TfiEmail  /></a> support@leadcrm.io</p>
          <p> <a href="/MdAddCall"><MdAddCall /></a> +1 231-538-7466</p>
          <p> <a href="/IoHelp"><IoHelp /></a> Help Center</p>
          <button className="chrome-btn">
 
  Available in Chrome
   <img src="./assets/chrome1.svg" alt="Chrome" className="chrome-icon"   style={{ marginLeft: "4px" }}/>  
</button>

        </div>
          <p className="footer-disclaimer">
          Disclaimer: LeadCRM is not endorsed or certified by LinkedIn. All LinkedIn™ logos and trademarks displayed on this tool are property of LinkedIn. 
          LeadCRM is distributed AS IS. Your use of LeadCRM is at your own risk.
        </p>
      </div>

      {/* Bottom */}
      <div className="footer-bottom">
        <p>Copyright © 2025 LeadCRM. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
