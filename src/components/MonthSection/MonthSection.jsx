import React, { useEffect, useRef } from "react";
import lohri from "../../assets/lohri.png";
import holi from "../../assets/holi.png";
import krishna from "../../assets/krishna.png";
import ganesh from "../../assets/ganesh.png";
import chathpuja from "../../assets/chathpuja.png";
import onam from "../../assets/onam.png";
import mahashivrati from "../../assets/mahashivrati.png";
import diwali from "../../assets/diwali.png";
import christmas from "../../assets/christmas.png";
import ramnavami from "../../assets/ramnavami.png";
import buddha from "../../assets/buddha.png";
import yoga from "../../assets/yoga.png";
import "./MonthSection.css";

const months = [
  { name: "January", img: lohri },
  { name: "February", img: mahashivrati },
  { name: "March", img: holi },
  { name: "April", img: ramnavami },
  { name: "May", img: buddha },
  { name: "June", img: yoga },
  { name: "July", img: ganesh },
  { name: "August", img: krishna },
  { name: "September", img: onam },
  { name: "October", img: chathpuja },
  { name: "November", img: diwali },
  { name: "December", img: christmas },
];

const MonthSection = () => {
  const sliderRef = useRef(null);

useEffect(() => {
  const slider = sliderRef.current;
  if (!slider) return;

  const cards = slider.children;
  if (!cards.length) return;

  const gap = parseInt(getComputedStyle(slider).gap) || 15;

  const cardWidth = cards[0].offsetWidth + gap;

  let index = 0;

  const autoSlide = () => {
    index++;

    // loop back smoothly
    if (index >= cards.length) {
      slider.scrollTo({ left: 0, behavior: "smooth" });
      index = 0;
      return;
    }

    slider.scrollBy({
      left: cardWidth,
      behavior: "smooth",
    });
  };

  const interval = setInterval(autoSlide, 2000);

  return () => clearInterval(interval);
}, []);



  return (
    <div className="month-section-main-div">
      <div className="month-section-heading-main-div">
        <div className="month-section-heading-div">
          <h1>Top Destination For This Month</h1>
        </div>
      </div>

      <div className="month-section-grid-main-div" ref={sliderRef}>
        {months.map((month, idx) => (
          <div
            key={idx}
            className={`month-section-grid-div ${
              idx === 2 || idx === 3 || idx === 4 ? "specific-month" : ""
            }`}
            style={{ backgroundImage: `url(${month.img})` }}
          >
            <span
              className={
                ["March", "April", "May", "June", "July"].includes(month.name)
                  ? "shift-right"
                  : ""
              }
              style={{
                marginLeft: ["March", "April", "May", "June", "July"].includes(
                  month.name,
                )
                  ? "50px"
                  : "0",
              }}
            >
              {month.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MonthSection;
