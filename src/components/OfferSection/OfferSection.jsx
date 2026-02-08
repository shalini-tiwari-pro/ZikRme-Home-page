import React from "react";
import "./OfferSection.css";
import offer from "../../assets/offer.png";
import budget from "../../assets/budget.png";
import service from "../../assets/service.png";
import duration from "../../assets/duration.png";

const OfferSection = () => {
  return (
    <div className="features-container">
      {/* ⭐ NEW wrapper (only for mobile sliding) */}
      <div className="features-slider">
        <div className="feature-item">
          <img src={budget} alt="budget" />
          <p>Budget</p>
        </div>

        <div className="feature-item">
          <img src={duration} alt="duration" />
          <p>Duration</p>
        </div>

        <div className="feature-item">
          <img src={offer} alt="offer" />
          <p>Offer</p>
        </div>

        <div className="feature-item">
          <img src={service} alt="service" />
          <p>Services</p>
        </div>
      </div>
    </div>
  );
};

export default OfferSection;
