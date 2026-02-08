
import React from 'react'
import holi from "../../assets/holi.png";
import eid from "../../assets/eid.png";
import christmas from "../../assets/christmas.png";
import gurunanak from "../../assets/gurunanak.png";
import "./FestivalSection.css"
const FestivalSection = () => {
  return (
    <div className="festival-section-main-div">
      <div className="festival-section-grid-div">
              <div className="festival-section-grid-image-div">
                  <img src={holi} alt="festival-image"/>
              </div>
              <div className="festival-section-grid-para-div">
                  <h3>Holi</h3>
          <p>All Over India</p>
          <p>March</p>
              </div>
              <div className="festival-section-grid-btn-div">
                  <button className="festival-section-grid-btn">View More</button>
              </div>
          </div>
          <div className="festival-section-grid-div">
              <div className="festival-section-grid-image-div">
                  <img src={eid} alt="festival-image"/>
              </div>
              <div className="festival-section-grid-para-div">
                  <h3>Eid-ul-fitr</h3>
          <p>All Over India</p>
          <p>Feb-April</p>
              </div>
              <div className="festival-section-grid-btn-div">
                  <button className="festival-section-grid-btn">View More</button>
              </div>
          </div>
          <div className="festival-section-grid-div">
              <div className="festival-section-grid-image-div">
                  <img src={christmas} alt="festival-image"/>
              </div>
              <div className="festival-section-grid-para-div">
                 <h3>Christmas</h3>
          <p>All Over India</p>
          <p>25 December</p>
              </div>
              <div className="festival-section-grid-btn-div">
                  <button className="festival-section-grid-btn">View More</button>
              </div>
          </div>
          <div className="festival-section-grid-div">
              <div className="festival-section-grid-image-div">
                  <img src={gurunanak} alt="festival-image"/>
              </div>
              <div className="festival-section-grid-para-div">
                  <h3>Guru nanak jayanti</h3>
          <p>All Over India</p>
          <p>October-November</p>
              </div>
              <div className="festival-section-grid-btn-div">
                  <button className="festival-section-grid-btn">View More</button>
              </div>
      </div>
     
    </div>
  );
}

export default FestivalSection