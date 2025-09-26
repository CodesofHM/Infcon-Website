import React, { useState, useRef } from "react";
import Slider from "react-slick";
import DoctorOne from "../Images/Dr.SangeetaAmladi.gif";
import DoctorTwo from "../Images/Dr.Torsekar.gif";
import DoctorThree from "../Images/Dr.Laxmi.gif";
import Quote from "../Images/Quote.svg";
// import { useContent } from "../context/ContentContext";

function DoctorTestimonials() {
  // const { getContent } = useContent();
  const [activeSlide, setActiveSlide] = useState(0);
  const sliderRef = useRef(null); // Add ref for Slider

  const settings = {
    className: "center",
    centerMode: true,
    infinite: true,
    slidesToShow: 3,
    speed: 500,
    arrows: false,
    slidesToScroll: 1,
    autoplay: false,
     autoplaySpeed: 3000,
    beforeChange: (current, next) => setActiveSlide(next),
    responsive: [
      {
        breakpoint: 0,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      },
      
      {
        breakpoint: 375,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      },
      {
        breakpoint: 424,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      },
      {
        breakpoint: 767,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      },
      {
        breakpoint: 991,
        settings: {
          slidesToShow: 2.3,
          slidesToScroll: 1
        }
      }
    ]
  };



  // Array of slide data (static images and hardcoded names/titles/quotes as placeholders)
  const slides = [
    {
      image: DoctorOne,
      name: "Dr. Sangeeta Amladi",
      title: "Dermatologist",
      quote: "This is a testimonial from Dr. Sangeeta Amladi."
    },
    {
      image: DoctorTwo,
      name: "Dr. Torsekar",
      title: "Dermatologist",
      quote: "This is a testimonial from Dr. Torsekar."
    },
    {
      image: DoctorThree,
      name: "Dr. Laxmi",
      title: "Dermatologist",
      quote: "This is a testimonial from Dr. Laxmi."
    }
  ];

  return (
    <>
      <div className="container">
        <div className="row py-50">
          <div className="doctor-testimonials-header">
            <h2>Doctor Testimonials</h2>
          </div>
        </div>
      </div>
      <div className="container-fluid ">
        <div className="slider-container doctor-slider py-50 pt-0">
          <Slider ref={sliderRef} {...settings}>
            {slides.map((slide, index) => (
              <div key={index}>
                <div
                  className={`doctor-bg ${
                    activeSlide === index ? "d-block" : "d-none"
                  }`}
                >
                  <div className="doctor-flex">
                    <div className="doctor-testi">
                      <img
                        src={slide.image}
                        alt={slide.name}
                        className="img-fluid"
                      />
                    </div>
                    <div className="doctor-name">
                      <h4>{slide.title}</h4>
                      <h2>{slide.name}</h2>
                    </div>
                  </div>
                  <div className="Quote-text">
                    <img src={Quote} className="img-fluid" alt="Quote" />
                    <p>{slide.quote}</p>
                  </div>
                </div>
                <div
                  className={`doctor-two-position ${
                    activeSlide === index ? "d-none" : "d-block"
                  }`}
                >
                  <div className="doctor-two-img">
                    <img
                      src={slide.image}
                      className="img-fluid"
                      alt={slide.name}
                      onClick={() => {
                        setActiveSlide(index);
                        sliderRef.current && sliderRef.current.slickGoTo(index);
                      }}
                    />
                  </div>
                  <div className="doctor-two-name">
                    <h4>{slide.name}</h4>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </>
  );
}

export default DoctorTestimonials;