import React from "react";
import { Link } from "react-router-dom";
import FooterLogo from "../Images/footer-logo.svg";
import FooterBg from "../Images/footer-bg.gif";
import { Phone, Mail } from "lucide-react";
import icons_linkedin from "../Images/icons_linkedin.svg";
import icons_ins from "../Images/icons_ins.svg";
// import { useContent } from "../context/ContentContext";

function Footer() {

  return (
    <>
      <div 
        className="footer-bg"
        style={{
          backgroundImage: `url(${FooterBg})`
        }}
      >
        <div className="container">
          <div className="py-60 pb-0">
          <div className="row py-60 pt-0">
            <div className="col-12 col-xl-8 col-lg-8 col-md-8 col-sm-12 order-xl-0 order-lg-0 order-md-0 order-sm-1 order-1 ">
              <div className="footer-heading">
                <h3>Footer Title</h3>
                <p>Footer Subtitle</p>
                <div className="footer-link">
                  <Link to="#">Privacy Policy</Link>
                  <span>|</span> <Link to="#">Terms of Use</Link>
                </div>
              </div>
            </div>
            <div className="col-12 col-xl-4 col-lg-4 col-md-4 col-sm-12 order-xl-1 order-lg-1 order-md-1 order-sm-0 order-0 ">
              <div className="footer-logo-link text-end">
                <Link to={"/"} >
                  <img src={FooterLogo} alt="FooterLogo" className="img-fluid" />
                </Link>
              </div>
            </div>
          </div>
          <div className="row py-40 pb-0">
            <div className="col-12 col-xl-6 col-lg-6 col-md-6 col-sm-6">
              <div className="mobile-link">
                <span>
                  <Phone />
                </span>
                <Link to={"tel:+91 7400049061"} >+91 7400049061</Link>
              </div>
              <div className="mobile-link">
                <span>
                  <Mail />
                </span>
                <Link to={"mailto:info@tinefcon.co.in"} >info@tinefcon.co.in</Link>
              </div>
            </div>
            {/* <div className="col-12 col-xl-6 col-lg-6 col-md-6 col-sm-6 ">
              <div className="footer-social">
                <div>
                  <h4>
                    Follow our social media
                  </h4>

                  <div className="footer-link-in">
                    <Link to={"https://www.instagram.com/tinefcon_psoriasis/"}><img src={icons_ins} className="img-fluid" /></Link>
                    <Link to={"https://www.linkedin.com/company/invexhealth/posts/?feedView=all "}><img src={icons_linkedin} className="img-fluid" /></Link>
                  </div>
                </div>
              </div>
            </div> */}
          </div>
          </div>
        </div>
        <div className="footer-border py-20 pb-0">
          <hr />
        </div>
        <div className="container  " >
          <div className="row d-flex align-items-center py-20">
            <div className="col-12 col-xl-6 col-lg-6 col-md-6 col-sm-6">
              <div className="footer-logo-img">
                <Link to={"/"}>
                  <img src={FooterLogo} alt="FooterLogo" className="img-fluid" /></Link>
              </div>
            </div>
            <div className="col-12 col-xl-6 col-lg-6 col-md-6 col-sm-6">
              <div className="glogall-trust">
                <h3>
                  Tinefcon&reg;
                </h3>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Footer;
