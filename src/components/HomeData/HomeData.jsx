import React from 'react';
import "./HomeData.css";

const HomeData = () => {
  return (
    <div className="main-home-data-div">
      <div className="data-heading-div">
        <h1>Welcome to ZikRme</h1>
      </div>
      <div className="data-para-div">
        <p>Explore india's soul and the world's wonders</p>
      </div>

      <div className="data-btn-div">
        <div className="data-left-btn-div">
          <div className="plan-your-trip-btn-div">
            <button className="plan-your-trip-btn">Plan Your Trip</button>
          </div>
          <div className="book-your-trip-btn-div">
            <button className="book-your-trip-btn">Book Your Trip</button>
          </div>
        </div>
      </div>
      <div className="data-right-btn-div">
        <div className="weekend-gateway-zikrme-btn-div">
          <button className="weekend-gateway-zikrme-btn">
            Weekend Gateway
          </button>
        </div>
      </div>
    </div>
  );
}

export default HomeData