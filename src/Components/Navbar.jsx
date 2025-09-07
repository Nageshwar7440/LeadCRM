import React, { useState } from "react";
import "../Style/Navbar.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronDown, faBars, faTimes } from "@fortawesome/free-solid-svg-icons";
const Navbar = () => {
   const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };
  return (
    <header className="navbar">
      <div className="container nav-container">
        <a href="/" className="logo">
          <img src="./assets/logo.png.svg" alt="logo" className="logo-img" />
        </a>
 <button className="hamburger" onClick={toggleMenu}>
          <FontAwesomeIcon icon={menuOpen ? faTimes : faBars} size="lg" />
        </button>

       <nav className={`nav-links ${menuOpen ? "active" : ""}`}>
          <div className="nav-item">
            <button className="nav-btn">
              Product
              <FontAwesomeIcon icon={faChevronDown} />
            </button>
            <div className="dropdown">
              <a href="#Product">Product</a>
              <a href="#Product">Product</a>
              <a href="#Product">Product</a>
            </div>
          </div>

          <button className="nav-btn">Pricing</button>

          <div className="nav-item">
            <button className="nav-btn">
              Resources <FontAwesomeIcon icon={faChevronDown} />
            </button>
            <div className="dropdown">
              <a href="#Resources">Resources</a>
              <a href="#Resources">Resources</a>
              <a href="#Resources">Resources</a>
            </div>
          </div>

          <div className="nav-item">
            <button className="nav-btn">
              Company
              <FontAwesomeIcon icon={faChevronDown} />
            </button>
            <div className="dropdown">
              <a href="#Company">Company </a>
              <a href="#Company">Company</a>
              <a href="#Company">Company</a>
            </div>
          </div>
        </nav>

          <div className="">
            <button className="btn-acc">Get Your Free Account</button>
            <button className="btn-login">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="19"
                height="18"
                viewBox="0 0 34 34"
                fill="none"
              >
                <path
                  d="M14.1665 15.5833V11.3333L21.2498 16.9999L14.1665 22.6666V18.4166H1.4165V15.5833H14.1665ZM3.48172 21.2499H6.49032C8.17158 25.4033 12.2435 28.3333 16.9998 28.3333C23.2591 28.3333 28.3332 23.2592 28.3332 16.9999C28.3332 10.7407 23.2591 5.66659 16.9998 5.66659C12.2435 5.66659 8.17158 8.59649 6.49032 12.7499H3.48172C5.28694 7.00235 10.6565 2.83325 16.9998 2.83325C24.8238 2.83325 31.1665 9.17588 31.1665 16.9999C31.1665 24.8239 24.8238 31.1666 16.9998 31.1666C10.6565 31.1666 5.28694 26.9975 3.48172 21.2499Z"
                  fill="#1A3E62"
                />
              </svg>
              <span className="btn-text">Login</span>
            </button>
          </div>
      </div>
     
    </header>
  );
};

export default Navbar;


