import React from "react";
// import Gallery from "../Images/Gallery.png"
import { useContent } from "../context/ContentContext";

function Exhibitions() {
  const { getContent } = useContent();



  return (
    <>
      <div className="container ">
        <div className="row py-50">
          <div className="col-12">
            <div className="gallery-heading">
              <h2>{getContent('gallery_main_title')}</h2>
              <p>
                {getContent('gallery_subtitle')}
              </p>
              <div className="exhibitons-ul">
               <ul>
                <li>{getContent('gallery_title1')}</li>
                <li>{getContent('gallery_title2')}</li>
                <li>{getContent('gallery_title3')}</li>
                <li>{getContent('gallery_title4')}</li>
               </ul>
              </div>
            </div>
            <div className="gallery-img" data-aos="fade-up"
              data-aos-duration="3000">
              <img src={getContent('gallery_main_image')} alt="Gallery" className="img-fluid" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Exhibitions;
