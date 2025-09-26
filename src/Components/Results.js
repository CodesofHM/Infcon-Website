
import React, { useRef } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import ResultsOne from "../Images/ResultsOne.svg";
import ResultsTwo from "../Images/ResultsTwo.svg";
import ResultsThree from "../Images/ResultsThree.svg";
import ResultsFour from "../Images/ResultsFour.svg";
import ResultsFive from "../Images/ResultsFive.svg";
// import { useContent } from "../context/ContentContext";

function Results() {
  // const { getContent } = useContent();
  const sliderRef = useRef(null);

  const settings = {
    dots: false,
    infinite: true,
    autoplay: true,
    speed: 2000,
    slidesToShow: 4,
    slidesToScroll: 1,
    // initialSlide: 0,
    responsive: [
      {
        breakpoint: 479,
        settings: {
          slidesToShow: 3,
        }
      },

      {
        breakpoint: 525,
        settings: {
          slidesToShow: 3,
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
          slidesToShow: 4,
          slidesToScroll: 1
        }
      }
    ]
  };

  // const next = () => {
  //   sliderRef.current.slickNext();
  // };

  // const previous = () => {
  //   sliderRef.current.slickPrev();
  // };

  const handleWrapperMouseEnter = () => {
    const slickTrack = sliderRef.current?.innerSlider?.list.querySelector(".slick-track");
    if (slickTrack) {
      slickTrack.classList.add("add-padding");
    }
  };

  const handleWrapperMouseLeave = () => {
    const slickTrack = sliderRef.current?.innerSlider?.list.querySelector(".slick-track");
    if (slickTrack) {
      slickTrack.classList.remove("add-padding");
    }
  };



  return (
    <>
      <div className="container">
        <div className=" py-50 pt-0">
          <div className="launch-activities-flex">
            <div className="launch-activities">
              <h3>Results</h3>
            </div>
            <div className="results-month">
              <h4>
                <span>12</span> Months
              </h4>
            </div>
            {/* <div className="d-flex gap-4">
            <button onClick={previous} className="btn btn-left">
              <i className="fa-solid fa-angles-left"></i>
            </button>
            <button onClick={next} className="btn btn-right">
              <i className="fa-solid fa-angles-right"></i>
            </button>
          </div> */}
          </div>

          <div className="slider-container sliderlaunch py-40">
            <Slider ref={sliderRef} {...settings}>
              <div>
                <div className="partners-img">
                  <img src={ResultsOne} alt="ResultOne" className="img-fluid" />
                </div>
              </div>
              <div>
                <div className="partners-img">
                  <img src={ResultsTwo} alt="ResultTwo" className="img-fluid" />
                </div>
              </div>
              <div>
                <div className="partners-img">
                  <img src={ResultsThree} alt="ResultThree" className="img-fluid" />
                </div>
              </div>
              <div>
                <div className="partners-img">
                  <img src={ResultsFour} alt="ResultFour" className="img-fluid" />
                </div>
              </div>
              <div>
                <div className="partners-img">
                  <img src={ResultsFive} alt="ResultFive" className="img-fluid" />
                </div>
              </div>
            </Slider>
          </div>

        </div></div>
    </>
  );
}

export default Results;