import React from 'react'
import nityanjali from "../../assets/nityanjali.png";
import chatpuja from "../../assets/chatpuja.png";
import ramnavami from "../../assets/ramnavami.png";
import durgapuja from "../../assets/durgapuja.png";
import "./EventSection.css"
const EventSection = () => {
  return (
    <div className="event-section-main-div">
      <div className="event-section-grid-div">
              <div className="event-section-grid-image-div">
                  <img src={nityanjali} alt="event-image"/>
              </div>
              <div className="event-section-grid-para-div">
                  <h3>Nityanjali</h3>
                  <p>Tamil Nadu</p>
                  <p>Dance and Feb</p>
              </div>
              <div className="event-section-grid-btn-div">
                  <button className="event-section-grid-btn">View More</button>
              </div>
          </div>
          <div className="event-section-grid-div">
              <div className="event-section-grid-image-div">
                  <img src={ramnavami} alt="event-image"/>
              </div>
              <div className="event-section-grid-para-div">
                  <h3>Ram Navami</h3>
                  <p>All Over India</p>
                  <p>Festival and March-April</p>
              </div>
              <div className="event-section-grid-btn-div">
                  <button className="event-section-grid-btn">View More</button>
              </div>
          </div>
          <div className="event-section-grid-div">
              <div className="event-section-grid-image-div">
                  <img src={durgapuja} alt="event-image"/>
              </div>
              <div className="event-section-grid-para-div">
                  <h3>Durga Puja</h3>
                  <p>All Over India</p>
                  <p>Festival and Sep-Oct</p>
              </div>
              <div className="event-section-grid-btn-div">
                  <button className="event-section-grid-btn">View More</button>
              </div>
          </div>
          <div className="event-section-grid-div">
              <div className="event-section-grid-image-div">
                  <img src={chatpuja} alt="event-image"/>
              </div>
              <div className="event-section-grid-para-div">
                  <h3>Chhath Puja</h3>
                  <p>Bihar</p>
                  <p>Festival and Oct-Nov</p>
              </div>
              <div className="event-section-grid-btn-div">
                  <button className="event-section-grid-btn">View More</button>
              </div>
      </div>
     
    </div>
  );
}

export default EventSection