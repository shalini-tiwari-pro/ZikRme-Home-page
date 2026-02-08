import React, { useState } from "react";
import "./MonthState.css";

import holi from "../../assets/holi.png";
import eid from "../../assets/eid.png";
import christmas from "../../assets/christmas.png";
import gurunanak from "../../assets/gurunanak.png";
import nityanjali from "../../assets/nityanjali.png";
import chatpuja from "../../assets/chatpuja.png";
import ramnavami from "../../assets/ramnavami.png";
import durgapuja from "../../assets/durgapuja.png";

const MonthState = () =>{
  const festivals = [
    { img: holi, title: "Holi", place: "All Over India", date: "March" },
    {
      img: eid,
      title: "Eid-ul-fitr",
      place: "All Over India",
      date: "Feb-April",
    },
    {
      img: christmas,
      title: "Christmas",
      place: "All Over India",
      date: "25 December",
    },
    {
      img: gurunanak,
      title: "Guru Nanak Jayanti",
      place: "All Over India",
      date: "Oct-Nov",
    },
    { img: nityanjali, title: "Nityanjali", place: "Tamil Nadu", date: "Feb" },
    {
      img: ramnavami,
      title: "Ram Navami",
      place: "All Over India",
      date: "March-April",
    },
    {
      img: durgapuja,
      title: "Durga Puja",
      place: "All Over India",
      date: "Sep-Oct",
    },
    { img: chatpuja, title: "Chhath Puja", place: "Bihar", date: "Oct-Nov" },
  ];

  const perPage = 4;
  const totalPages = Math.ceil(festivals.length / perPage);

  const [page, setPage] = useState(1);

  const start = (page - 1) * perPage;
  const visible = festivals.slice(start, start + perPage);

  return (
    <>
      {/* Cards (UNCHANGED STYLE) */}
      <div className="monthstate-section-main-div">
        {visible.map((item, index) => (
          <div key={index} className="monthstate-section-grid-div">
            <div className="monthstate-section-grid-image-div">
              <img src={item.img} alt="" />
            </div>

            <div className="monthstate-section-grid-para-div">
              <h3>{item.title}</h3>
              <p>{item.place}</p>
              <p>{item.date}</p>
            </div>

            <div className="monthstate-section-grid-btn-div">
              <button className="monthstate-section-grid-btn">View More</button>
            </div>
          </div>
        ))}
      </div>

      {/* ========= Pagination ========= */}
      <div className="monthstate-pagination">
        {/* Back */}
        <button
          onClick={() => setPage((p) => Math.max(p - 1, 1))}
          disabled={page === 1}
        >
          Back
        </button>

        {/* Numbers */}
        {[...Array(totalPages)].map((_, i) => (
          <button
            key={i}
            onClick={() => setPage(i + 1)}
            className={page === i + 1 ? "active-page" : ""}
          >
            {i + 1}
          </button>
        ))}

        {/* Next */}
        <button
          onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
          disabled={page === totalPages}
        >
          Next
        </button>
      </div>
    </>
  );
};

export default MonthState;
