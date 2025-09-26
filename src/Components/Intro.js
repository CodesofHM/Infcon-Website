import React from "react";
import { Link } from "react-router-dom";
import { useContent } from "../context/ContentContext";

function Intro() {
  const { getContent } = useContent();



  return (
    <>
      <div 
        className="intro-bg"
        style={{
          backgroundImage: `url(${getContent('home_main_video')})`
        }}
      >
        <div className="container">
          <div className="row ">
            <div className="col-12">
              <div className="intro-text">
                <h2>
                  <span>{getContent('home_title1_bold')}</span> {getContent('home_title1')}
                  <span> {getContent('home_title2_bold')}</span>{getContent('home_title2')}
                </h2>
                <p>{getContent('home_subtitle')}</p>
              </div>

              <div className="scroll-link">
                <Link to={"#"}>{getContent('home_button_text_1')}</Link>
              </div>
              <div className="scroll-link">
                <Link to={"#"}>{getContent('home_button_text_2')}</Link>
              </div>
            </div>
          </div>
        </div>
        <div className="intro-gradient"></div>
      </div>
   
    </>
  );
}

export default Intro;
