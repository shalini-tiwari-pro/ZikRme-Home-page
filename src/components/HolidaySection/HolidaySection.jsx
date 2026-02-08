import React from "react";
import "./HolidaySection.css";

import holiday1 from "../../assets/holiday1.png";
import holiday2 from "../../assets/holiday2.png";
import holiday3 from "../../assets/holiday3.png";
import holiday4 from "../../assets/holiday4.png";

const HolidaySection = () => {
  return (
    <div className="holiday-section">
      <div className="holiday-section-heading-main-div">
        <div className="holiday-section-heading-div">
          <h1>Let's Plan A Perfect Holiday</h1>
        </div>
        <div className="holiday-section-explore-more-btn-div">
          <button className="holiday-section-explore-more-btn">
            Explore More
          </button>
        </div>
      </div>

      <div className="holiday-images">
        <div className="image-card card-1">
          <img src={holiday1} alt="Qutub Minar" />
        </div>

        <div className="image-card card-2">
          <img src={holiday2} alt="Temple" />
        </div>

        <div className="image-card card-3">
          <img src={holiday3} alt="Ghat" />
        </div>

        <div className="image-card card-4">
          <img src={holiday4} alt="Trekking" />
        </div>
      </div>
    </div>
  );
};

export default HolidaySection;
