import React, { useRef } from "react";
import ProductOne from "../Images/ProductOne.jpeg";
import ProductTwo from "../Images/ProductTwo.jpeg";
import ProductThree from "../Images/ProductThree.jpeg";
import ProductFour from "../Images/ProductFour.svg";
import ProductLogo from "../Images/product-logo.svg";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// Placeholder icons (replace with real icons as needed)
const iconList = [
  { label: "1,000+ Glowing Reviews", emoji: "⭐" },
  { label: "Malassezia Safe", emoji: "🛡️" },
  { label: "Dermatologist Approved", emoji: "💧" },
  { label: "Paraben Free", emoji: "🚫" },
  { label: "Steroid Free", emoji: "🚫" },
  { label: "Clinically Proven", emoji: "📊" },
  { label: "Safe for Long-Term Use", emoji: "🕒" },
  { label: "Fragrance Free", emoji: "🌿" },
  { label: "Dermatologically Tested", emoji: "🧪" },
  { label: "Anti-inflammatory", emoji: "🩹" },
  { label: "Anti-migratory", emoji: "🧬" },
  { label: "Anti-proliferative", emoji: "🛑" },
];

function OurProducts() {
  // const { getContent } = useContent();
  const sliderRef = useRef(null);

  const settings = {
    dots: false,
    infinite: true,
    autoplay: true,
    speed: 2000,
    slidesToShow: 3,
    slidesToScroll: 1,
    // initialSlide: 0,
    responsive: [
      {
        breakpoint: 0,
        settings: {
          slidesToShow: 1,
        }
      },
      {
        breakpoint: 524,
        settings: {
          slidesToShow: 1,
        }
      },

      {
        breakpoint: 576,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1
        }
      },
      {
        breakpoint: 991,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1
        }
      },
      {
        breakpoint: 1025,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1
        }
      }
    ]
  };



  return (
    <>
      <div className="container">
        <div className="py-50">
          <div className="row py-60 pt-0 align-items-center">
            <div className="col-12 col-xl-6 col-lg-6 col-md-6 col-sm-6">
              <div className="our-products-header">
                <h2>Our Products</h2>
              </div>
            </div>
            <div className="col-12 col-xl-6 col-lg-6 col-md-6 col-sm-6">
              <div className="our-products-subheader">
                <img src={ProductLogo} alt="ProductLogo" className="img-fluid" />
                <p>For Relief & Recovery in Psoriasis-Prone Skin</p>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-12">
              <div className="slider-container sliderlaunch">
                <Slider ref={sliderRef} {...settings}>
                  {/* Tinefcon Tablet */}
                  <div>
                    <div className="our-products-card-container">
                      <div className="our-products-card">
                        <img src={ProductOne} alt="Tinefcon Tablet" className="img-fluid" />
                        <h4>Tinefcon Tablet</h4>
                        <p>For Relief & Recovery in Psoriasis-Prone Skin</p>
                        <div className="our-products-card-details">
                          <button className="btn btn-know-more" type="button" data-bs-toggle="collapse" data-bs-target="#tabletMore" aria-expanded="false" aria-controls="tabletMore">Know More</button>
                          <div className="collapse" id="tabletMore">
                            <div className="card card-body">
                              <ul>
                                <li>Helps to relieve redness, itching, scaling, and flaking.</li>
                                <li>Reduces inflammation to ease pain and irritation.</li>
                                <li>Supports immune balance to control flare-ups and promote skin healing.</li>
                              </ul>
                              <b>Directions:</b> 2 tablets twice daily (2–0–2) after food, for 3 months.<br />
                              Preferably take morning dose after (heavy) breakfast and evening dose after dinner.<br />
                              Maintenance dose: 1 tablet x 2 times daily.
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* Tinefcon Cream */}
                  <div>
                    <div className="our-products-card-container">
                      <div className="our-products-card">
                        <img src={ProductTwo} alt="Tinefcon Cream" className="img-fluid" />
                        <h4>Tinefcon Cream</h4>
                        <p>Nourishment & Repair for Psoriasis-Prone Skin</p>
                        <div className="our-products-card-details">
                          <button className="btn btn-know-more" type="button" data-bs-toggle="collapse" data-bs-target="#creamMore" aria-expanded="false" aria-controls="creamMore">Know More</button>
                          <div className="collapse" id="creamMore">
                            <div className="card card-body">
                              <ul>
                                <li>Soothes irritation and redness of thick skin plaques</li>
                                <li>Restores hydration & protects from damage</li>
                                <li>Boosts regeneration of healthier new skin cells</li>
                              </ul>
                              <b>Directions:</b> Apply a thin layer of cream on the affected area, 2–3 times a day.
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* Tinefcon Body Wash */}
                  <div>
                    <div className="our-products-card-container">
                      <div className="our-products-card">
                        <img src={ProductThree} alt="Tinefcon Body Wash" className="img-fluid" />
                        <h4>Tinefcon Body Wash</h4>
                        <p>Gentle Care for Psoriasis-Prone, Sensitive Skin</p>
                        <div className="our-products-card-details">
                          <button className="btn btn-know-more" type="button" data-bs-toggle="collapse" data-bs-target="#bodywashMore" aria-expanded="false" aria-controls="bodywashMore">Know More</button>
                          <div className="collapse" id="bodywashMore">
                            <div className="card card-body">
                              <ul>
                                <li>Cleanses deeply while soothing irritation, itching, and scaling</li>
                                <li>Hydrates with glycerin & aloe vera to keep skin soft and supple</li>
                                <li>Comforts irritated skin, making it clear and comfortable</li>
                              </ul>
                              <b>Directions:</b> Apply on wet skin, massage gently in circular motions, leave for a minute if needed, then rinse thoroughly. Repeat if required.
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* Tinefcon Scalp Cleanser */}
                  <div>
                    <div className="our-products-card-container">
                      <div className="our-products-card">
                        <img src={ProductFour} alt="Tinefcon Scalp Cleanser" className="img-fluid" />
                        <h4>Tinefcon Scalp Cleanser</h4>
                        <p>Gentle Relief for Scalp Psoriasis & Dandruff</p>
                        <div className="our-products-card-details">
                          <button className="btn btn-know-more" type="button" data-bs-toggle="collapse" data-bs-target="#scalpMore" aria-expanded="false" aria-controls="scalpMore">Know More</button>
                          <div className="collapse" id="scalpMore">
                            <div className="card card-body">
                              <ul>
                                <li>Controls buildup, itching, flaking & dryness</li>
                                <li>Nourishes and softens the scalp for lasting comfort</li>
                                <li>Leaves your scalp feeling refreshed and free from dryness</li>
                              </ul>
                              <b>Directions:</b> Massage onto wet scalp, leave for 3 minutes, rinse well. Repeat if needed. Use thrice weekly or as advised.
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Slider>
              </div>
            </div>
          </div>
          {/* Icon Bar */}
          <div className="row mt-5 justify-content-center">
            <div className="col-12">
              <div className="d-flex flex-wrap justify-content-center align-items-center gap-4 py-3" style={{background: '#f8f8f8', borderRadius: '16px'}}>
                {iconList.map((icon, idx) => (
                  <div key={idx} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: 90}}>
                    {/* Replace below with <img src={icon.src} ... /> when you have icons */}
                    <div style={{width: 40, height: 40, background: '#eee', borderRadius: '50%', marginBottom: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, color: '#bbb'}}>
                      <span role="img" aria-label={icon.label}>{icon.emoji || "★"}</span>
                    </div>
                    <span style={{fontSize: 13, textAlign: 'center'}}>{icon.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default OurProducts;
