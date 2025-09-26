import React, { useEffect, useRef, useState } from "react";
import "../Components/MechanismAction.css"; // Assuming you have a CSS file for styles
// import BiggerScreen from "../Images/BiggerScreen.mp4";
import { useContent } from "../context/ContentContext";

function MechanismAction() {
  const { getContent } = useContent();
  const [animate, setAnimate] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    setAnimate(false);
    const observer = new window.IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimate(true);
        }
      },
      { threshold: 0.3 }
    );
    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }
    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);

  return (
    <>
      <div className="container " ref={sectionRef}>
        <div className="row py-50">
          <div className="col-12 col-xl-8 col-lg-8 col-md-12 xol-sm-12">
            <div className="mechanism-action-header">
              <h2>{getContent('how_it_works_main_title')}</h2>
              {/* <h3>
                Clinical Trials:
              </h3>
              <p>
                35+ Patented Countries Clinically Tested & Validated on 500+
                Patients Expanded to 20+ Countries PASI Score mprovement
                Observed in 75% Patients
              </p> */}
            </div>
          </div>
          <div className="col-12">
            <div className="watch-video">
              <h5 className={animate ? "zoom-out-text" : ""}>
                {getContent('how_it_works_subtitle')}
              </h5>
              {/* Only show video after animation starts */}
              {animate && (
                <video className="zoom-in-video" autoPlay muted>
                  <source src={getContent('how_it_works_main_video')} type="video/mp4" />
                </video>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default MechanismAction;
