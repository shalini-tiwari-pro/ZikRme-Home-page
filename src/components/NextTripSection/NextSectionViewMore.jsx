import React from "react";

import "./NextSectionViewMore.css";
import agra from "../../assets/agra.png";


import jaipur from "../../assets/jaipur.png";
import udaipur from "../../assets/udaipur.png";
import rishikesh from "../../assets/rishikesh.png";
import andaman from "../../assets/andaman.png";
import varanasi from "../../assets/varanasi.png";
import goa from "../../assets/goa.png";
import shimla from "../../assets/shimla.png"
import ladakh from "../../assets/ladakh.png";

import kerala from "../../assets/kerala.png";

import manali from "../../assets/manali.png";
import darjeeling from "../../assets/darjeeling.png";


const nextview = [
  {
    name: "Goa",
    image:goa,
    description: "Sunny beaches vibrant nightlife Portuguese charm",
  },
  {
    name: "Manali",
    image:manali,
    description: "Snowy mountains adventure sports scenic valleys",
  },
  {
    name: "Jaipur",
    image:jaipur,
    description: "Royal palaces pink architecture rich heritage",
  },
  {
    name: "Kerala",
    image:kerala,
    description: "Backwaters houseboats greenery peaceful tropical paradise",
  },
  {
    image: agra,
    name: "Agra",

    description: "Iconic Taj Mahal Mughal history beauty",
  },
  {
    name: "Ladakh",
    image:ladakh,
    description: "High altitude desert monasteries breathtaking roads",
  },
  {
    name: "Udaipur",
    image:udaipur,
    description: "Romantic lakes marble palaces royal vibes",
  },
  {
    name: "Varanasi",
    image:varanasi,
    description: "Spiritual ghats holy river ancient rituals",
  },
  {
    name: "Darjeeling",
    image:darjeeling,
    description: "Tea gardens toy train misty hills",
  },
  {
    name: "Rishikesh",
    image:rishikesh,
    description: "Yoga capital rafting adventure serene river",
  },
  {
    name: "Andaman",
    image:andaman,
    description: "Crystal waters coral reefs pristine islands",
  },
  {
    name: "Shimla",
    image:shimla,
    description: "Colonial charm cool climate mountain views",
  },
];





const NextSectionViewMore = () => {
  return (
    <div>
      <div className="next-trip-view-more-main-div">
        {nextview.map((user) => (
          <div className="next-trip-view-more-card">
            <img src={user.image} alt="taxi" className="next-trip-view-more-img" />
                <p><strong>Discover {user.name }:</strong>{user.description}</p>
                <p>Duration:3 Days</p>
            
           
          </div>
        ))}
      </div>
    </div>
  );
};

export default NextSectionViewMore;
