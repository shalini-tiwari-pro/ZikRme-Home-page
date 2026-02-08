import React from "react";
import waterpark from "../../assets/waterpark.png";
import gamingzone from "../../assets/gamingzone.png";
import adventurepark from "../../assets/adventurepark.png";
import {Link} from "react-router-dom"
import "./AdventureSection.css";
const AdventureSection = () => {
  return (
    <div className="adventure-section-main-div">
      <div className="adventure-section-heading-main-div">
        <div className="adventure-section-heading-div">
          <h1>Explore Real Adventure</h1>
        </div>
        <div className="adventure-section-explore-more-btn-div">
       <Link to="/adventure-explore-more"> <button className="adventure-section-explore-more-btn">
            Explore More
          </button></Link>  
        </div>
      </div>
      <div className="adventure-section-grid-main-div">
        <div className="adventure-section-grid-div">
          <div className="adventure-section-grid-image-div">
            <img src={waterpark} alt="adventure-image" />
          </div>
          <div className="adventure-section-grid-para-div">
            <h3>Water Park</h3>
            <p>Park Fun, Relaxation, and Thrilling Water Activities.</p>
          </div>
          <div className="adventure-section-grid-btn-div">
            <button className="adventure-section-grid-btn">View More</button>
          </div>
        </div>
        <div className="adventure-section-grid-div">
          <div className="adventure-section-grid-image-div">
            <img src={gamingzone} alt="adventure-image" />
          </div>
          <div className="adventure-section-grid-para-div">
            <h3>Gaming Zone</h3>
            <p> Technology, Competition, and Immersive Experiences.</p>
          </div>
          <div className="adventure-section-grid-btn-div">
            <button className="adventure-section-grid-btn">View More</button>
          </div>
        </div>
        <div className="adventure-section-grid-div">
          <div className="adventure-section-grid-image-div">
            <img src={adventurepark} alt="adventure-image" />
          </div>
          <div className="adventure-section-grid-para-div">
            <h3>Adventure Park</h3>
            <p> Thrilling Experiences, Outdoor Activitiesand Challenges.</p>
          </div>
          <div className="adventure-section-grid-btn-div">
            <button className="adventure-section-grid-btn">View More</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdventureSection;
