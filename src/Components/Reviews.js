import React, { useState, useRef } from "react";
import reviewsOne from "../Images/ReviewOne.gif";
import reviewsTwo from "../Images/ReviewTwo.gif";
import reviewsThree from "../Images/ReviewThree.gif";
import reviewsFour from "../Images/ReviewFour.gif";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
// import { useContent } from "../context/ContentContext";

function Reviews() {
  // const { getContent } = useContent();
  const [centerIndex, setCenterIndex] = useState(0); // Track the index of the centered slide
  const sliderRef = useRef(null); // Reference to the Slider component

  const settings = {
    className: "center",
    centerMode: true,
    infinite: true,
    slidesToShow: 4.4,
    speed: 500,
    arrows: false,
    responsive: [
       {
        breakpoint: 0,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 424,
        settings: {
          slidesToShow: 1.2,
        },
      },
      {
        breakpoint: 479,
        settings: {
          slidesToShow: 1.2,
        },
      },
      {
        breakpoint: 767,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 991,
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 1025,
        settings: {
          slidesToShow: 4,
        },
      },
    ],
    afterChange: (current) => setCenterIndex(current), // Update the center index after slide change
  };



  const reviews = [
    {
      name: "Patient 1",
      text: "This is a review from Patient 1.",
      image: reviewsOne,
    },
    {
      name: "Patient 2",
      text: "This is a review from Patient 2.",
      image: reviewsTwo,
    },
    {
      name: "Patient 3",
      text: "This is a review from Patient 3.",
      image: reviewsThree,
    },
    {
      name: "Patient 4",
      text: "This is a review from Patient 4.",
      image: reviewsFour,
    },
  ];

  return (
    <>
      <div className="container"></div>
      <div className="container ">
        <div className="py-50 ">
          <div className="row">
            <div className="col-12 col-xl-7 col-lg-7 col-md-12 col-sm-12">
              <div className="global-heading">
                <h3>Patient Testimonials</h3>
              </div>
            </div>
            <div className="col-12 col-xl-5 col-lg-5 col-md-12 col-sm-12">
              <div className="reviwes-name-h">
                <h3>{reviews[centerIndex].name}</h3>
                <p>{reviews[centerIndex].text}</p>
              </div>
            </div>
          </div>
          <div className="slider-container reviews-slider">
            {/* <div className='reviews-heading'>
                        <h3>Reviews</h3>
                    </div> */}
            <Slider ref={sliderRef} {...settings}>
              {reviews.map((review, index) => (
                <div
                  key={index}
                  onClick={() => sliderRef.current.slickGoTo(index)}
                >
                  {centerIndex === index ? (
                    <div className="review-sec-img">
                      <img src={review.image} alt={review.name} />
                    </div>
                  ) : (
                    <div className="review-one-img">
                      <img src={review.image} alt={review.name} />
                      <h5>{review.name.split(",")[0]}</h5>
                    </div>
                  )}
                </div>
              ))}
            </Slider>
          </div>
        </div>
      </div>
    </>
  );
}

export default Reviews;
