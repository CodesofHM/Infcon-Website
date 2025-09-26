import React from "react";
import Marketing_img from "../Images/MarketingSupport.png";
import Gallery from "../Images/Gallery.png";

function Marketing() {



  return (
    <>
      <div className="container ">
        <div className="row py-50">
          <div className="col-12 col-xl-6 col-lg-6 col-md-6 col-sm-12">
            <div className="launch-activities">
              <h3>Marketing Main Title</h3>
              <p>Marketing Main Subtitle</p>
            </div>
          </div>
        <div className="col-12 col-xl-6 col-lg-6 col-md-6 col-sm-12">
              <div className="our-marketing">
                <h3>Marketing Subtitle</h3>
                <p>Marketing Subtitle 2</p>
              </div>
            </div>
        </div>
      </div>
      <div className="py-40 marketing-img">
        <div className="marketing-text markrting-one">
          <h3>Product Title 1</h3>
        </div>
        <div className="marketing-text markrting-two">
          <h3>Product Title 2</h3>
        </div>
        <div className="marketing-text markrting-three">
          <h3>Product Title 3</h3>
        </div>
        <div className="marketing-text markrting-four">
          <h3>Product Title 4</h3>
        </div>
        <div className="marketing-text markrting-five">
          <h3>Product Title 5</h3>
        </div>
        <div className="marketing-text markrting-six">
          <h3>Product Title 6</h3>
        </div>
        <img src={Marketing_img} className="img-fluid" alt="Marketing_img" />
        <img src={Gallery} className="img-fluid" alt="Gallery" />
      </div>
    </>
  );
}

export default Marketing;
