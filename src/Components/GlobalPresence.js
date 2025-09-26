import React, { useRef } from "react";
import Slider from "react-slick";
import { Link } from "react-router-dom";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Globe from "./Globe";
import { useContent } from "../context/ContentContext";

function GlobalPresence() {
  const { getContent } = useContent();



  return (
    <>
      <div className="container">
        <div className="">
          <div className="row global-flex-p">
            <div className="col-12 col-xl-4 col-lg-4 col-md-12 col-sm-12">
              <Globe />
            </div>
            <div className="col-12 col-xl-8 col-lg-8 col-md-12 col-sm-12">
              <div>
                <div className="present-global-heading">
                  <h3>{getContent('global_presence_main_title')}</h3>
                  <p>{getContent('global_presence_subtitle')}</p>
                  <p>
                    Email us at{" "}
                    <Link to={`mailto:${getContent('global_presence_email')}`}>
                      {getContent('global_presence_email')}
                    </Link>{" "}
                  </p>
                </div>
                <div className="country-flex">
                  <div className="country-name">
                    <h3>{getContent('country_name1')}</h3>
                    <p></p>
                    <h4>{getContent('country_name8')} </h4>
                  </div>
                  <div className="country-name country-p contrty-p-one">
                    <h3 className="alge-right">{getContent('country_name2')}</h3>
                    <p></p>
                  </div>
                  <div className="country-name contrty-p-two">
                    <p></p>
                    <h4>{getContent('country_name9')}</h4>
                  </div>
                  <div className="country-name country-p contrty-p-three">
                    <h3 className="alge-right">{getContent('country_name3')} </h3>
                    <p></p>
                  </div>
                  <div className="country-name contrty-p-four">
                    <p></p>
                    <h4>{getContent('country_name10')}</h4>
                  </div>
                  <div className="country-name country-p contrty-p-five">
                    <h3 className="alge-right">{getContent('country_name4')} </h3>
                    <p></p>
                  </div>
                  <div className="country-name contrty-p-six">
                    <p></p>
                    <h4>{getContent('country_name11')}</h4>
                  </div>
                  <div className="country-name country-p contrty-p-seven">
                    <h3 className="alge-right">{getContent('country_name5')}</h3>
                    <p></p>
                  </div>
                  <div className="country-name contrty-p-eight">
                    <p></p>
                    <h4>{getContent('country_name12')}</h4>
                  </div>
                  <div className="country-name country-p contrty-p-nine">
                    <h3 className="alge-right">{getContent('country_name6')}</h3>
                    <p></p>
                  </div>
                  <div className="country-name contrty-p-ten">
                    <p></p>
                    <h4 className="Philippines">{getContent('country_name13')}</h4>
                  </div>
                   <div className="country-name country-p contrty-p-eleven">
                    <h3 className="alge-right">{getContent('country_name7')}</h3>
                    <p></p>
                  </div>
                </div>
                <div className="coutries-hr">
                  <h5>{getContent('global_presence_count')}</h5>
                  <hr />
                  <p>{getContent('global_presence_count_text')}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default GlobalPresence;