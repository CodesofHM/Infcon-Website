import React, { useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

function GlobalFootprint() {
  const sliderRef = useRef(null);

  return (
    <>
      <div className="container ">
        <div className="row py-50">
          <div className="col-12 col-xl-6 col-lg-6 col-md-12 col-sm-12">
            <div className="global-heading">
              <h3>Our History</h3>
            </div>
          </div>
          <div className="col-12 col-xl-6 col-lg-6 col-md-12 col-sm-12">
            <div className="email-req-us ">
              <div className="email-req">
                <Link to={"#"}> Email Us</Link>
              </div>
              <p>
                From <span>Strategic Partnerships</span> to International
              </p>
              <p>Recognition</p>
              <p>
                <span>Tinefcon's global journey</span> of natural
              </p>
              <p>psoriasis therapy continues to make waves</p>
              <p>across continents.</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default GlobalFootprint;
