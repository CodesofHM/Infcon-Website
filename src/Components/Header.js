import React, { useState } from "react";
// import Logo from "../Images/Logo.svg";
import { Logs } from "lucide-react";
import Instagram from "../Images/instagram.svg";
import Whatsapp from "../Images/whatsapp.svg";
import Linkedin from "../Images/linkedin.svg";
import { Link } from "react-router-dom";
import { useContent } from "../context/ContentContext";

function Header({ onAboutClick, onProductsClick, onResultsClick, onContactClick }) {
  const { getContent } = useContent();
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen((prev) => !prev);
  };

  return (
    <div className="container">
      <div className="row">
        <div className="col-12">
          <div className="header-p">
            <div className="header-flex">
              <div>
                <img src={getContent('navbar_main_logo_image')} alt="React Logo" className="img-fluid" />
              </div>
              <div className="menu-flex">
                <button className="btn btn-menu" onClick={toggleMenu}>
                  <Logs /> {!menuOpen && <span>Menu</span>}
                </button>
                <div className={`header-links ${menuOpen ? "show" : ""}`}>
                  <Link onClick={onAboutClick} className="link-btn">About</Link>
                  <Link onClick={onProductsClick} className="link-btn">Products</Link>
                  <Link onClick={onResultsClick} className="link-btn">Results</Link>
                  <Link onClick={onContactClick} className="link-btn">Contact Us</Link>
                </div>
              </div>
            </div>
            <div className="social-icons">
              <a href="https://www.instagram.com/tinefcon_psoriasis/" target="_blank" rel="noopener noreferrer">
                <img src={Instagram} className="img-fluid" alt="Instagram" />
              </a>
              <a href="tel:+91 74000 49061">
                <img src={Whatsapp} className="img-fluid" alt="Whatsapp" />
              </a>
              <a href="https://www.linkedin.com/company/invexhealth/posts/?feedView=all" target="_blank" rel="noopener noreferrer">
                <img src={Linkedin} className="img-fluid" alt="Linkedin" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Header;
