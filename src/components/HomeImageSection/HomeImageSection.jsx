import React from 'react'
import NavbarSection from '../NavbarSection/NavbarSection';
import homeimage from "../../assets/homeimage.jpg";
import HomeData from '../HomeData/HomeData';
import "./HomeImageSection.css";
const HomeImageSection = () => {
    return (
      <div
        className="main-home-image-section-div"
        style={{ backgroundImage: `url(${homeimage})` }}
      >
            <NavbarSection />
            <HomeData/>
      </div>
    );
}

export default HomeImageSection