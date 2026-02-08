import React from 'react'
import "./NextTripSection.css";
import delhi from "../../assets/delhi.png";
import jaipur from "../../assets/jaipur.png";
import agra from "../../assets/agra.png";
import kerala from "../../assets/kerala.png";
import { Link } from 'react-router-dom';
const NextTripSection = () => {
  return (
    <div className="next-trip-section-main-div">
      <div className="next-trip-section-heading-main-div">
        <div className="next-trip-section-heading-div">
          <h1>Get Inspired For Your Next Trip</h1>
        </div>
        <div className="next-trip-section-view-more-div">
        <Link to="/next-trip-view-more"> <button className="next-trip-section-view-more-btn">View More</button></Link> 
        </div>
      </div>
      <div className="next-trip-section-grid-div">
        <div className="next-trip-section-delhi-grid-div">
          <div className="next-trip-section-delhi-grid-image-div">
            <img src={delhi} alt="delhi-image" />
          </div>
          <div className="next-trip-section-grid-para-div">
            <p>
              <strong>Discover Delhi:</strong>where history meets modern india
            </p>
            <p>Duration:3 Days</p>
          </div>
        </div>
        <div className="next-trip-section-jaipur-grid-div">
          <div className="next-trip-section-jaipur-grid-image-div">
            <img src={jaipur} alt="jaipur-image" />
          </div>
          <div className="next-trip-section-grid-para-div">
            <p>
              <strong>Discover jaipur:</strong>Royal colors and grand forts
            </p>
            <p>Duration:3 Days</p>
          </div>
        </div>
        <div className="next-trip-section-agra-grid-div">
          <div className="next-trip-section-agra-grid-image-div">
            <img src={agra} alt="agra-image" />
          </div>
          <div className="next-trip-section-grid-para-div">
            <p>
              <strong>Discover Agra:</strong>Timeless symbol of love and
              heritage
            </p>
            <p>Duration:3 Days</p>
          </div>
        </div>
        <div className="next-trip-section-kerala-grid-div">
          <div className="next-trip-section-kerala-grid-image-div">
            <img src={kerala} alt="kerala-image" />
          </div>
          <div className="next-trip-section-grid-para-div">
            <p>
              <strong>Discover Kerala:</strong>Calm backwaters and green escapes
            </p>
            <p>Duration:3 Days</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default NextTripSection