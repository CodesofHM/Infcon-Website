import React from 'react';
import VideoIcon from "../Images/video-icon.svg";
// import Restoring from "../Images/Restoring.gif";
import { useContent } from "../context/ContentContext";

function About() {
  const { getContent } = useContent();



  return (
    <>
       <div className="container ">
        <div className="row">
          <div className="col-12 py-50 pb-0">
            <div className="global-heading intro-heading-about">
              <h3>{getContent('about_main_heading')}</h3>
            </div>
          </div>
        </div>
        <div className="row py-50 intro-flex-evaluation">
          <div className="col-12 col-xl-5 col-lg-5 col-md-6 col-sm-12">
            <div className="intro-position">
              <div>
                <button className="video-icon">
                  <img src={VideoIcon} alt="Intro" className="img-fluid" />
                </button>
              </div>
              <div className="restoring-img">
                <img src={getContent('about_main_video')} alt="Intro" className="img-fluid" />
              </div>
            </div>
          </div>
          <div className="col-12 col-xl-7 col-lg-7 col-md-6 col-sm-12">
            <div className="unparalleled-diagnostics-mt">
              <div className="unparalleled-diagnostics-flex">
                <div className="unparalleled-diagnostics">
                  <h4>
                    <i class="fa-solid fa-angles-right"></i> {getContent('about_sub_title1')}
                  </h4>
                </div>
                <div className="unparalleled-diagnostics">
                  <p>
                    {getContent('about_sub_title1_descriptions1')}
                  </p>
                  <p>
                    {getContent('about_sub_title1_descriptions2')}
                  </p>
                </div>
              </div>
              <div className="unparalleled-diagnostics-flex">
                <div className="unparalleled-diagnostics">
                  <h4>
                    <i class="fa-solid fa-angles-right"></i> {getContent('about_sub_title2')}
                  </h4>
                </div>
                <div className="unparalleled-diagnostics">
                  <p>{getContent('about_sub_title2_descriptions1')}</p>
                  <p>
                    {getContent('about_sub_title2_descriptions2')}
                  </p>
                  <p>
                    {getContent('about_sub_title2_descriptions3')}
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="col-12">
            <div className="affect-heading">
              <h3>
                {getContent('about_globally_text1')} <span>{getContent('about_globally_number')}</span> {getContent('about_globally_text2')}
              </h3>
              <h3>
                {getContent('about_india_text1')} <span>{getContent('about_india_number')}</span> {getContent('about_india_text2')}
              </h3>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default About