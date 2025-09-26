import React, { useEffect, useRef, useState } from "react";
import CountUp from "react-countup";
import AOS from "aos";
import "aos/dist/aos.css";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import PhaseOne from "../Images/PhaseOne.svg";
import PhaseTwo from "../Images/Phase Two.svg";
import PhaseThree from "../Images/PhaseThree.svg";
import PhaseFour from "../Images/PhaseFour.svg";
import { useContent } from "../context/ContentContext";

function ClinicalEvaluation() {
  const { getContent } = useContent();
  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    arrows: false,
    slidesToShow: 1,
    slidesToScroll: 1,
  };

  const [animate, setAnimate] = useState(false);
  const [currentCount, setCurrentCount] = useState({
    patentedCountries: 0,
    patients: 0,
    countries: 0,
    improvement: 0,
  });
  const sectionRef = useRef(null);
  const sliderRef = useRef(null); // Ref for slider control
  const [visibleRounds, setVisibleRounds] = useState([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimate(true); // Trigger animation when section is visible
          AOS.init({ once: true }); // Initialize AOS animations

          const delays = [0, 2000, 4000, 6000, 8000, 10000]; // Delay for each round
          delays.forEach((delay, index) => {
            setTimeout(() => {
              setVisibleRounds((prev) => [...prev, index + 1]);
            }, delay);
          });

          observer.disconnect(); // Stop observing after triggering
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  // Slider navigation functions
  const goToPrev = () => {
    sliderRef.current.slickPrev();
  };

  const goToNext = () => {
    sliderRef.current.slickNext();
  };



  return (
    <>
      <div className="container " ref={sectionRef}>
        <div className="row py-50">
          <div className="col-12">
            <div className="global-heading">
              <h3>{getContent('history_title')}</h3>
            </div>
          </div>
          <div className="col-12 col-xl-5 col-lg-7 col-md-8 col-sm-12">
            <div className="clinical-evaluation-header">
              <p>
                <span>{getContent('history_subtitle1')}</span> {getContent('history_subtitle2')}
              </p>
            </div>
          </div>
          <div className="col-12 col-xl-6 col-lg-5 col-md-4 col-sm-12">
            <div className="clinical-evaluation-subheader">
              <h3>
                <span>{getContent('history_years_count')}</span> {getContent('history_years_text')}
              </h3>
              <h5>{getContent('history_research_text')}</h5>
            </div>
          </div>
          <div className="col-12">
            <div>
              <button
                className="btn-clinical"
                type="button"
                data-bs-toggle="modal"
                data-bs-target="#staticBackdrop"
              >
                {getContent('history_clinical_trials_title')}
              </button>
            </div>
            <div
              className="modal fade"
              id="staticBackdrop"
              data-bs-backdrop="static"
              data-bs-keyboard="false"
              tabIndex="-1"
              aria-labelledby="staticBackdropLabel"
              aria-hidden="true"
            >
              <div className="modal-dialog modal-dialog-centered modal-xl">
                <div className="modal-content">
                  <div className="modal-header">
                    <h1 className="modal-title" id="staticBackdropLabel">
                      {getContent('history_clinical_trials_title')}
                    </h1>
                    <button
                      type="button"
                      className="btn-close"
                      data-bs-dismiss="modal"
                      aria-label="Close"
                    ></button>
                  </div>
                  <div className="modal-body">
                    <div className="phase-flex">
                      <button className="btn-phase">Phase 1</button>
                      <button className="btn-phase">Phase 2</button>
                    </div>

                    <div className="slider-container">
                      <Slider {...settings} ref={sliderRef}>
                        <div>
                          <div className="row">
                            <div className="col-xl-7 col-lg-7 col-md-7 col-sm-12">
                              <div className="phase-p">
                                <p>
                                  Lorem ipsum dolor sit amet, consectetur
                                  adipiscing elit. Sed do eiusmod tempor
                                  incididunt ut labore et dolore magna aliqua.
                                  Ut enim ad minim veniam, quis nostrud
                                  proident, sunt in culpa qui officia deserunt
                                  mollit anim id est laborum.
                                </p>
                                <p>
                                  Lorem ipsum dolor sit amet, consectetur
                                  adipiscing elit. Sed do eiusmod tempor
                                  incididunt ut labore et dolore magna aliqua.
                                  Ut enim ad minim veniam, quis nostrud
                                  proident, sunt in culpa qui officia deserunt
                                  mollit anim id est laborum.
                                </p>
                                <p>
                                  Lorem ipsum dolor sit amet, consectetur
                                  adipiscing elit. Sed do eiusmod tempor
                                  incididunt ut labore et dolore magna aliqua.
                                  Ut enim ad minim veniam, quis nostrud
                                  proident, sunt in culpa qui officia deserunt
                                  mollit anim id est laborum.
                                </p>
                                <p>
                                  Lorem ipsum dolor sit amet, consectetur
                                  adipiscing elit. Sed do eiusmod tempor
                                  incididunt ut labore et dolore magna aliqua.
                                  Ut enim ad minim veniam, quis nostrud
                                  proident, sunt in culpa qui officia deserunt
                                  mollit anim id est laborum.
                                </p>
                                <p>
                                  Lorem ipsum dolor sit amet, consectetur
                                  adipiscing elit. Sed do eiusmod tempor
                                  incididunt ut labore et dolore magna aliqua.
                                  Ut enim ad minim veniam, quis nostrud
                                  proident, sunt in culpa qui officia deserunt
                                  mollit anim id est laborum.
                                </p>
                              </div>
                            </div>
                            <div className="col-xl-5 col-lg-5 col-md-5 col-sm-12">
                              <div className="phase-img">
                                <div className="PhaseOne">
                                  <img
                                    src={PhaseOne}
                                    alt="PhaseOne"
                                    className="img-fluid"
                                  />
                                </div>
                                <div className="Phasetwo">
                                  <img
                                    src={PhaseTwo}
                                    alt="PhaseTwo"
                                    className="img-fluid"
                                  />
                                </div>
                              </div>
                              <div className="phase-img">
                                <div className="Phasethree">
                                  <img
                                    src={PhaseThree}
                                    alt="PhaseThree"
                                    className="img-fluid"
                                  />
                                </div>
                                <div className="Phasefour">
                                  <img
                                    src={PhaseFour}
                                    alt="PhaseFour"
                                    className="img-fluid"
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div>
                          <div className="row">
                            <div className="col-xl-7 col-lg-7 col-md-7 col-sm-12">
                              <div className="phase-p">
                                <p>
                                  Lorem ipsum dolor sit amet, consectetur
                                  adipiscing elit. Sed do eiusmod tempor
                                  incididunt ut labore et dolore magna aliqua.
                                  Ut enim ad minim veniam, quis nostrud
                                  proident, sunt in culpa qui officia deserunt
                                  mollit anim id est laborum.
                                </p>
                                <p>
                                  Lorem ipsum dolor sit amet, consectetur
                                  adipiscing elit. Sed do eiusmod tempor
                                  incididunt ut labore et dolore magna aliqua.
                                  Ut enim ad minim veniam, quis nostrud
                                  proident, sunt in culpa qui officia deserunt
                                  mollit anim id est laborum.
                                </p>
                                <p>
                                  Lorem ipsum dolor sit amet, consectetur
                                  adipiscing elit. Sed do eiusmod tempor
                                  incididunt ut labore et dolore magna aliqua.
                                  Ut enim ad minim veniam, quis nostrud
                                  proident, sunt in culpa qui officia deserunt
                                  mollit anim id est laborum.
                                </p>
                                <p>
                                  Lorem ipsum dolor sit amet, consectetur
                                  adipiscing elit. Sed do eiusmod tempor
                                  incididunt ut labore et dolore magna aliqua.
                                  Ut enim ad minim veniam, quis nostrud
                                  proident, sunt in culpa qui officia deserunt
                                  mollit anim id est laborum.
                                </p>
                                <p>
                                  Lorem ipsum dolor sit amet, consectetur
                                  adipiscing elit. Sed do eiusmod tempor
                                  incididunt ut labore et dolore magna aliqua.
                                  Ut enim ad minim veniam, quis nostrud
                                  proident, sunt in culpa qui officia deserunt
                                  mollit anim id est laborum.
                                </p>
                              </div>
                            </div>
                            <div className="col-xl-5 col-lg-5 col-md-5 col-sm-12">
                              <div className="phase-img">
                                <div className="PhaseOne">
                                  <img
                                    src={PhaseOne}
                                    alt="PhaseOne"
                                    className="img-fluid"
                                  />
                                </div>
                                <div className="Phasetwo">
                                  <img
                                    src={PhaseTwo}
                                    alt="PhaseTwo"
                                    className="img-fluid"
                                  />
                                </div>
                              </div>
                              <div className="phase-img">
                                <div className="Phasethree">
                                  <img
                                    src={PhaseThree}
                                    alt="PhaseThree"
                                    className="img-fluid"
                                  />
                                </div>
                                <div className="Phasefour">
                                  <img
                                    src={PhaseFour}
                                    alt="PhaseFour"
                                    className="img-fluid"
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div>
                          <div className="row">
                            <div className="col-xl-7 col-lg-7 col-md-7 col-sm-12">
                              <div className="phase-p">
                                <p>
                                  Lorem ipsum dolor sit amet, consectetur
                                  adipiscing elit. Sed do eiusmod tempor
                                  incididunt ut labore et dolore magna aliqua.
                                  Ut enim ad minim veniam, quis nostrud
                                  proident, sunt in culpa qui officia deserunt
                                  mollit anim id est laborum.
                                </p>
                                <p>
                                  Lorem ipsum dolor sit amet, consectetur
                                  adipiscing elit. Sed do eiusmod tempor
                                  incididunt ut labore et dolore magna aliqua.
                                  Ut enim ad minim veniam, quis nostrud
                                  proident, sunt in culpa qui officia deserunt
                                  mollit anim id est laborum.
                                </p>
                                <p>
                                  Lorem ipsum dolor sit amet, consectetur
                                  adipiscing elit. Sed do eiusmod tempor
                                  incididunt ut labore et dolore magna aliqua.
                                  Ut enim ad minim veniam, quis nostrud
                                  proident, sunt in culpa qui officia deserunt
                                  mollit anim id est laborum.
                                </p>
                                <p>
                                  Lorem ipsum dolor sit amet, consectetur
                                  adipiscing elit. Sed do eiusmod tempor
                                  incididunt ut labore et dolore magna aliqua.
                                  Ut enim ad minim veniam, quis nostrud
                                  proident, sunt in culpa qui officia deserunt
                                  mollit anim id est laborum.
                                </p>
                                <p>
                                  Lorem ipsum dolor sit amet, consectetur
                                  adipiscing elit. Sed do eiusmod tempor
                                  incididunt ut labore et dolore magna aliqua.
                                  Ut enim ad minim veniam, quis nostrud
                                  proident, sunt in culpa qui officia deserunt
                                  mollit anim id est laborum.
                                </p>
                              </div>
                            </div>
                            <div className="col-xl-5 col-lg-5 col-md-5 col-sm-12">
                              <div className="phase-img">
                                <div className="PhaseOne">
                                  <img
                                    src={PhaseOne}
                                    alt="PhaseOne"
                                    className="img-fluid"
                                  />
                                </div>
                                <div className="Phasetwo">
                                  <img
                                    src={PhaseTwo}
                                    alt="PhaseTwo"
                                    className="img-fluid"
                                  />
                                </div>
                              </div>
                              <div className="phase-img">
                                <div className="Phasethree">
                                  <img
                                    src={PhaseThree}
                                    alt="PhaseThree"
                                    className="img-fluid"
                                  />
                                </div>
                                <div className="Phasefour">
                                  <img
                                    src={PhaseFour}
                                    alt="PhaseFour"
                                    className="img-fluid"
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div>
                          <div className="row">
                            <div className="col-xl-7 col-lg-7 col-md-7 col-sm-12">
                              <div className="phase-p">
                                <p>
                                  Lorem ipsum dolor sit amet, consectetur
                                  adipiscing elit. Sed do eiusmod tempor
                                  incididunt ut labore et dolore magna aliqua.
                                  Ut enim ad minim veniam, quis nostrud
                                  proident, sunt in culpa qui officia deserunt
                                  mollit anim id est laborum.
                                </p>
                                <p>
                                  Lorem ipsum dolor sit amet, consectetur
                                  adipiscing elit. Sed do eiusmod tempor
                                  incididunt ut labore et dolore magna aliqua.
                                  Ut enim ad minim veniam, quis nostrud
                                  proident, sunt in culpa qui officia deserunt
                                  mollit anim id est laborum.
                                </p>
                                <p>
                                  Lorem ipsum dolor sit amet, consectetur
                                  adipiscing elit. Sed do eiusmod tempor
                                  incididunt ut labore et dolore magna aliqua.
                                  Ut enim ad minim veniam, quis nostrud
                                  proident, sunt in culpa qui officia deserunt
                                  mollit anim id est laborum.
                                </p>
                                <p>
                                  Lorem ipsum dolor sit amet, consectetur
                                  adipiscing elit. Sed do eiusmod tempor
                                  incididunt ut labore et dolore magna aliqua.
                                  Ut enim ad minim veniam, quis nostrud
                                  proident, sunt in culpa qui officia deserunt
                                  mollit anim id est laborum.
                                </p>
                                <p>
                                  Lorem ipsum dolor sit amet, consectetur
                                  adipiscing elit. Sed do eiusmod tempor
                                  incididunt ut labore et dolore magna aliqua.
                                  Ut enim ad minim veniam, quis nostrud
                                  proident, sunt in culpa qui officia deserunt
                                  mollit anim id est laborum.
                                </p>
                              </div>
                            </div>
                            <div className="col-xl-5 col-lg-5 col-md-5 col-sm-12">
                              <div className="phase-img">
                                <div className="PhaseOne">
                                  <img
                                    src={PhaseOne}
                                    alt="PhaseOne"
                                    className="img-fluid"
                                  />
                                </div>
                                <div className="Phasetwo">
                                  <img
                                    src={PhaseTwo}
                                    alt="PhaseTwo"
                                    className="img-fluid"
                                  />
                                </div>
                              </div>
                              <div className="phase-img">
                                <div className="Phasethree">
                                  <img
                                    src={PhaseThree}
                                    alt="PhaseThree"
                                    className="img-fluid"
                                  />
                                </div>
                                <div className="Phasefour">
                                  <img
                                    src={PhaseFour}
                                    alt="PhaseFour"
                                    className="img-fluid"
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div>
                          <div className="row">
                            <div className="col-xl-7 col-lg-7 col-md-7 col-sm-12">
                              <div className="phase-p">
                                <p>
                                  Lorem ipsum dolor sit amet, consectetur
                                  adipiscing elit. Sed do eiusmod tempor
                                  incididunt ut labore et dolore magna aliqua.
                                  Ut enim ad minim veniam, quis nostrud
                                  proident, sunt in culpa qui officia deserunt
                                  mollit anim id est laborum.
                                </p>
                                <p>
                                  Lorem ipsum dolor sit amet, consectetur
                                  adipiscing elit. Sed do eiusmod tempor
                                  incididunt ut labore et dolore magna aliqua.
                                  Ut enim ad minim veniam, quis nostrud
                                  proident, sunt in culpa qui officia deserunt
                                  mollit anim id est laborum.
                                </p>
                                <p>
                                  Lorem ipsum dolor sit amet, consectetur
                                  adipiscing elit. Sed do eiusmod tempor
                                  incididunt ut labore et dolore magna aliqua.
                                  Ut enim ad minim veniam, quis nostrud
                                  proident, sunt in culpa qui officia deserunt
                                  mollit anim id est laborum.
                                </p>
                                <p>
                                  Lorem ipsum dolor sit amet, consectetur
                                  adipiscing elit. Sed do eiusmod tempor
                                  incididunt ut labore et dolore magna aliqua.
                                  Ut enim ad minim veniam, quis nostrud
                                  proident, sunt in culpa qui officia deserunt
                                  mollit anim id est laborum.
                                </p>
                                <p>
                                  Lorem ipsum dolor sit amet, consectetur
                                  adipiscing elit. Sed do eiusmod tempor
                                  incididunt ut labore et dolore magna aliqua.
                                  Ut enim ad minim veniam, quis nostrud
                                  proident, sunt in culpa qui officia deserunt
                                  mollit anim id est laborum.
                                </p>
                              </div>
                            </div>
                            <div className="col-xl-5 col-lg-5 col-md-5 col-sm-12">
                              <div className="phase-img">
                                <div className="PhaseOne">
                                  <img
                                    src={PhaseOne}
                                    alt="PhaseOne"
                                    className="img-fluid"
                                  />
                                </div>
                                <div className="Phasetwo">
                                  <img
                                    src={PhaseTwo}
                                    alt="PhaseTwo"
                                    className="img-fluid"
                                  />
                                </div>
                              </div>
                              <div className="phase-img">
                                <div className="Phasethree">
                                  <img
                                    src={PhaseThree}
                                    alt="PhaseThree"
                                    className="img-fluid"
                                  />
                                </div>
                                <div className="Phasefour">
                                  <img
                                    src={PhaseFour}
                                    alt="PhaseFour"
                                    className="img-fluid"
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div>
                          <div className="row">
                            <div className="col-xl-7 col-lg-7 col-md-7 col-sm-12">
                              <div className="phase-p">
                                <p>
                                  Lorem ipsum dolor sit amet, consectetur
                                  adipiscing elit. Sed do eiusmod tempor
                                  incididunt ut labore et dolore magna aliqua.
                                  Ut enim ad minim veniam, quis nostrud
                                  proident, sunt in culpa qui officia deserunt
                                  mollit anim id est laborum.
                                </p>
                                <p>
                                  Lorem ipsum dolor sit amet, consectetur
                                  adipiscing elit. Sed do eiusmod tempor
                                  incididunt ut labore et dolore magna aliqua.
                                  Ut enim ad minim veniam, quis nostrud
                                  proident, sunt in culpa qui officia deserunt
                                  mollit anim id est laborum.
                                </p>
                                <p>
                                  Lorem ipsum dolor sit amet, consectetur
                                  adipiscing elit. Sed do eiusmod tempor
                                  incididunt ut labore et dolore magna aliqua.
                                  Ut enim ad minim veniam, quis nostrud
                                  proident, sunt in culpa qui officia deserunt
                                  mollit anim id est laborum.
                                </p>
                                <p>
                                  Lorem ipsum dolor sit amet, consectetur
                                  adipiscing elit. Sed do eiusmod tempor
                                  incididunt ut labore et dolore magna aliqua.
                                  Ut enim ad minim veniam, quis nostrud
                                  proident, sunt in culpa qui officia deserunt
                                  mollit anim id est laborum.
                                </p>
                                <p>
                                  Lorem ipsum dolor sit amet, consectetur
                                  adipiscing elit. Sed do eiusmod tempor
                                  incididunt ut labore et dolore magna aliqua.
                                  Ut enim ad minim veniam, quis nostrud
                                  proident, sunt in culpa qui officia deserunt
                                  mollit anim id est laborum.
                                </p>
                              </div>
                            </div>
                            <div className="col-xl-5 col-lg-5 col-md-5 col-sm-12">
                              <div className="phase-img">
                                <div className="PhaseOne">
                                  <img
                                    src={PhaseOne}
                                    alt="PhaseOne"
                                    className="img-fluid"
                                  />
                                </div>
                                <div className="Phasetwo">
                                  <img
                                    src={PhaseTwo}
                                    alt="PhaseTwo"
                                    className="img-fluid"
                                  />
                                </div>
                              </div>
                              <div className="phase-img">
                                <div className="Phasethree">
                                  <img
                                    src={PhaseThree}
                                    alt="PhaseThree"
                                    className="img-fluid"
                                  />
                                </div>
                                <div className="Phasefour">
                                  <img
                                    src={PhaseFour}
                                    alt="PhaseFour"
                                    className="img-fluid"
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </Slider>
                    </div>
                    <div>
                      <div className="slider-btns clinical-slider">
                        <button className="btn btn-left" onClick={goToPrev}>
                          <i className="fa-solid fa-angles-left"></i>
                        </button>
                        <button className="btn btn-right" onClick={goToNext}>
                          <i className="fa-solid fa-angles-right"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="row d-flex align-items-end py-50 pt-0">
          <div className="col-12 col-xl-6 col-lg-6 col-md-12 col-sm-12">
            <div className="row">
              <div className="col-6 mb-clinical">
                <div className="clinical-evaluation-card">
                  <h4>
                    {animate ? (
                      <CountUp
                        start={0}
                        end={parseInt(getContent('history_patented_countries_count'))}
                        duration={1}
                        delay={0}
                        onUpdate={(value) =>
                          setCurrentCount((prev) => ({
                            ...prev,
                            patentedCountries: Math.floor(value),
                          }))
                        }
                      />
                    ) : (
                      getContent('history_patented_countries_count')
                    )}
                    +
                  </h4>
                  <p>{getContent('history_patented_countries_text')}</p>
                </div>
              </div>
              <div className="col-6 mb-clinical">
                <div className="clinical-evaluation-card">
                  <h4>
                    {animate ? (
                      <CountUp
                        start={0}
                        end={parseInt(getContent('history_patients_count'))}
                        duration={1}
                        delay={0}
                        onUpdate={(value) =>
                          setCurrentCount((prev) => ({
                            ...prev,
                            patients: Math.floor(value),
                          }))
                        }
                      />
                    ) : (
                      getContent('history_patients_count')
                    )}
                    +
                  </h4>
                  <p>{getContent('history_patients_text')}</p>
                </div>
              </div>
              <div className="col-6">
                <div className="clinical-evaluation-card">
                  <h4>
                    {animate ? (
                      <CountUp
                        start={0}
                        end={parseInt(getContent('history_countries_count'))}
                        duration={1}
                        delay={0}
                        onUpdate={(value) =>
                          setCurrentCount((prev) => ({
                            ...prev,
                            countries: Math.floor(value),
                          }))
                        }
                      />
                    ) : (
                      getContent('history_countries_count')
                    )}
                    +
                  </h4>
                  <p>{getContent('history_countries_text')}</p>
                </div>
              </div>
              <div className="col-6">
                <div className="clinical-evaluation-card">
                  <h4>
                    {animate ? (
                      <CountUp
                        start={0}
                        end={parseInt(getContent('history_pasi_score'))}
                        duration={1}
                        delay={0}
                        onUpdate={(value) =>
                          setCurrentCount((prev) => ({
                            ...prev,
                            improvement: Math.floor(value),
                          }))
                        }
                      />
                    ) : (
                      getContent('history_pasi_score')
                    )}
                    %
                  </h4>
                  <p>{getContent('history_pasi_text')}</p>
                </div>
              </div>
            </div>
          </div>
          <div className="col-12 col-xl-6 col-lg-6 col-md-12 col-sm-12 flex-evaluation">
             {visibleRounds.includes(3) && (
                <div
                className="lorem-round-three-position"
                  data-aos="zoom-in"
                  data-aos-duration="3000"
                >
                  <div className="lorem-round-three lorem-round-text">
                    <span></span>
                    <p className="lorem-re-p">{getContent('history_year3')}</p>
                    <p className="lorem-re-p">{getContent('history_title3')}</p>
                    <p>
                      <div className="lorem-re-novel">{getContent('history_description3_1')}</div>
                      {getContent('history_description3_2')} {" "} , {" "}
                      <div className="lorem-re-novel">{getContent('history_description3_3')}</div>
                      {getContent('history_description3_4')}
                    </p>
                  </div>
                </div>
              )}
            <div className="evaluation-position">
              {visibleRounds.includes(1) && (
                <div
                  className="round-one"
                  data-aos="zoom-in"
                  data-aos-duration="3000"
                >
                  <div className="lorem-round lorem-round-text lorem-round-text-ten">
                    <span></span>
                    <p className="lorem-re-p">{getContent('history_year1')}</p>
                    <p className="lorem-re-p">{getContent('history_title1')}</p>
                    <p>
                      {getContent('history_description1')}
                      <div className="lorem-re-novel">{" "}
                        {getContent('history_description1_2')}
                      </div>
                    </p>
                  </div>
                </div>
              )}
              {visibleRounds.includes(2) && (
                <div
                  className="round-two"
                  data-aos="zoom-in"
                  data-aos-duration="3000"
                >
                  <div className="lorem-round-tow lorem-round-text">
                    <span></span>
                    <p className="lorem-re-p">{getContent('history_year2')}</p>
                    <p className="lorem-re-p">{getContent('history_title2')}</p>
                    <p>
                      {getContent('history_description2_1')}
                      <div className="lorem-re-novel">{getContent('history_description2_2')}</div>
                    </p>
                  </div>
                </div>
              )}
              {visibleRounds.includes(3) && (
                <div
                  className="round-three"
                  data-aos="zoom-in"
                  data-aos-duration="3000"
                >
                  <div className="lorem-round-three lorem-round-text">

                  </div>
                </div>
              )}
              {visibleRounds.includes(4) && (
                <div
                  className="round-four"
                  data-aos="zoom-in"
                  data-aos-duration="3000"
                >
                  <div className="lorem-round-four lorem-round-text">
                    <span></span>
                    <p className="lorem-re-p">{getContent('history_investment_amount')} {getContent('history_investment_title')}</p>
                    <p>
                      {getContent('history_investment_description1')}{" "}
                      <div className="lorem-re-novel">{getContent('history_investment_description2')}</div>{" "}
                      {getContent('history_investment_description3')}
                    </p>
                  </div>
                </div>
              )}
              {visibleRounds.includes(5) && (
                <div
                  className="round-five"
                  data-aos="zoom-in"
                  data-aos-duration="3000"
                >
                  <div className="lorem-round-five lorem-round-text">
                    <span></span>
                    <p className="lorem-re-p">{getContent('history_year4')}</p>
                    <p className="lorem-re-p">{getContent('history_title4')}</p>
                    <p>
                      {getContent('history_description4')}
                      {" "}<div className="lorem-re-novel">
                         {getContent('history_description4_2')}
                      </div>
                    </p>
                  </div>
                </div>
              )}
              {visibleRounds.includes(6) && (
                <div
                  className="round-six"
                  data-aos="zoom-in"
                  data-aos-duration="3000"
                >
                  <div className="lorem-round-six lorem-round-text">
                    <p className="lorem-re-p">{getContent('history_year5')}</p>
                    <p>
                      {getContent('history_description5')}
                    {" "}   <div className="lorem-re-novel">{getContent('history_description5_2')}</div>
                    </p>
                    <span></span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default ClinicalEvaluation;
