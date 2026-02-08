import React from "react";
import "./SubscribeSection.css";
import subscribebg from "../../assets/subscribebg.png"; // use your image path

const SubscribeSection = () => {
  return (
    <div className="special-offer-container">
      <div
        className="special-offer-bg"
        style={{ backgroundImage: `url(${subscribebg})` }}
      >
        <div className="special-offer-content">
          <h1>
            GET SPECIAL OFFERS, AND <br />
            MORE FROM TRAVELER
          </h1>

          <p>
            Subscribe To See Secret Deals Prices Drop The Moment <br />
            You Sign Up!
          </p>

          <div className="subscribe-box">
            <input type="email" placeholder="Enter Email Address" />
            <button>Subscribe</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubscribeSection;
