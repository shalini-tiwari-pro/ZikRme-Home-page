import React from "react";

import "./DestinationExploreMore.css";
import agra from "../../assets/agra.png";
import backwaters from "../../assets/backwaters.png";
import jaipur from "../../assets/jaipur.png";
import delhi from "../../assets/delhi.png";
import varanasi from "../../assets/varanasi.png";
import goa from "../../assets/goa.png";
import kashmir from "../../assets/kashmir.png";
import ladakh from "../../assets/ladakh.png";
import jaisalmer from "../../assets/jaisalmer.png";
import hampi from "../../assets/hampi.png";
import mysore from "../../assets/mysore.png";
import ooty from "../../assets/ooty.png";
import manali from "../../assets/manali.png";
import darjeeling from "../../assets/darjeeling.png";
import kochi from "../../assets/kochi.png";

const Destination = [
  {
    name: "Agra",
    image: agra,
    description:
      "Iconic white marble mausoleum and UNESCO World Heritage Site, symbol of love.",
  },
  {
    name: "Jaipur",
    image: jaipur,
    description:
      "The Pink City known for royal palaces, forts, and vibrant markets.",
  },
  {
    name: "Backwaters",
    image: backwaters,
    description:
      "Serene network of canals and lagoons; famous for houseboat cruises.",
  },
  {
    name: "Delhi",
    image: delhi,
    description: "Capital city blending historic monuments and modern culture.",
  },
  {
    name: "Varanasi",
    image: varanasi,
    description:
      "Spiritual city on the Ganges, known for its ghats and cultural heritage.",
  },
  {
    name: "Goa",
    image: goa,
    description:
      "Coastal state known for beaches, nightlife, and Portuguese heritage.",
  },
  {
    name: "Kashmir",
    image: kashmir,
    description:
      "Breathtaking mountain landscapes, lakes, and adventure activities.",
  },
  {
    name: "Ladakh",
    image: ladakh,
    description:
      "High-altitude desert with stunning lakes and Buddhist monasteries.",
  },
  {
    name: "Jaisalmer",
    image: jaisalmer,
    description:
      "The Golden City in the Thar Desert; famous for forts and camel safaris.",
  },
  {
    name: "Hampi",
    image: hampi,
    description:
      "UNESCO World Heritage site with ancient ruins and temple complexes.",
  },
  {
    name: "Mysor",
    image: mysore,
    description:
      "City known for its royal heritage, palaces, and cultural festivals.",
  },
  {
    name: "Ooty",
    image: ooty,
    description:
      "Hill station in the Nilgiris, famous for botanical gardens and scenic views.",
  },
  {
    name: "Manali",
    image: manali,
    description:
      "Popular Himalayan resort town with adventure and nature experiences.",
  },
  {
    name: "Daejeeling",
    image: darjeeling,
    description:
      "Famous for tea gardens, toy train, and views of Mount Kanchenjunga.",
  },
  {
    name: "Kochi",
    image: kochi,
    description:
      "Cultural hub with historic sites, Chinese fishing nets, and art festivals.",
  },
];

const DestinationExploreMore = () => {
  return (
    <div>
      <div className="destination-exploremore-main-div">
        {Destination.map((user) => (
          <div className="destination-explore-more-card">
            <div
              className="destination-explore-more-img"
              style={{ backgroundImage: `url(${user.image})` }}
            >
              <span
                style={{
                  marginLeft: ["Ooty", "Goa", "Kochi", "Agra","Delhi"].includes(
                    user.name,
                  )
                    ? "50px"
                    : "0",
                }}
              >
                {user.name}
              </span>
            </div>

            <p>{user.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DestinationExploreMore;
