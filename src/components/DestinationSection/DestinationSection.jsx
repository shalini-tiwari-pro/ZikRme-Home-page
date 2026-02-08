import React from 'react'
import delhi from "../../assets/delhi.png";
import kerala from "../../assets/kerala.png";
import kashmir from "../../assets/kashmir.png";
import goa from "../../assets/goa.png";
import shimla from "../../assets/shimla.png";
import agra from "../../assets/agra.png";
import "./DestinationSection.css";
import { Link } from 'react-router-dom';
const DestinationSection = () => {
  return (
    <div className="destination-section-main-div">
      <div className="destination-heading-div">
        <h1>Top Destinations</h1>
      </div>
      <div className="destination-grid-div">
        <div className="delhi-div">
          <div
            className="image-div delhi-image-div"
            style={{ backgroundImage: `url(${delhi})` }}
          >
            <span>Delhi</span>
          </div>
          <div className="para-div">
            <p>A dynamic blend of ancient heritage and modern city life.</p>
          </div>
        </div>

        <div className="kerala-div">
          <div
            className="image-div kerala-image-div"
            style={{ backgroundImage: `url(${kerala})` }}
          >
            <span>Kerala</span>
          </div>
          <div className="para-div">
            <p>Home to world-famous monuments and rich Mughal legacy.</p>
          </div>
        </div>
        <div className="kashmir-div">
          <div
            className="image-div kashmir-image-div"
            style={{ backgroundImage: `url(${kashmir})` }}
          >
            <span>Kashmir</span>
          </div>
          <div className="para-div">
            <p>Breathtaking landscapes wrapped in peace and timeless beauty.</p>
          </div>
        </div>
        <div className="goa-div">
          <div
            className="image-div goa-image-div"
            style={{ backgroundImage: `url(${goa})` }}
          >
            <span>Goa</span>
          </div>
          <div className="para-div">
            <p>
              Sun-kissed beaches, relaxed vibes, and lively coastal culture.
            </p>
          </div>
        </div>
        <div className="shimla-div">
          <div
            className="image-div shimla-image-div"
            style={{ backgroundImage: `url(${shimla})` }}
          >
            <span>Shimla</span>
          </div>
          <div className="para-div">
            <p>Home to world-famous monuments and rich Mughal legacy.</p>
          </div>
        </div>
        <div className="agra-div">
          <div
            className="image-div agra-image-div"
            style={{ backgroundImage: `url(${agra})` }}
          >
            <span>Agra</span>
          </div>
          <div className="para-div">
            <p>Home to world-famous monuments and rich Mughal legacy.</p>
          </div>
        </div>
      </div>
      <div className="explore-more-div">
        <div className="explore-more-btn-div">
          <Link to="/destinationexploremore">
            <button className="explore-more-btn">Explore More</button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default DestinationSection