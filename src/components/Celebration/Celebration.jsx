import React, { useState } from "react";
import EventSection from "./EventSection";
import FestivalSection from "./FestivalSection";
import MonthState from "./MonthState"; 
import "./Celebration.css";
import { Link } from "react-router-dom";

const Celebration = () => {
  const [activeTab, setActiveTab] = useState("event");
  const [interest, setInterest] = useState("");
  const [month, setMonth] = useState("");

  const renderComponent = () => {
    if (month) {
      return <MonthState selectedMonth={month} />;
    }

    switch (activeTab) {
      case "event":
        return <EventSection />;
      case "festival":
        return <FestivalSection />;
      default:
        return <EventSection />;
    }
  };

  return (
    <div className="celebration-main-div">
      <div className="celebration-heading-div">
        <h1>Celebration</h1>
      </div>

      <div className="celebration-middle-data-div">
        {/* Tabs */}
        <div>
          <div
            onClick={() => {
              setMonth(""); // reset month
              setActiveTab("festival");
            }}
            className={`tab ${activeTab === "festival" ? "active" : ""}`}
          >
            Festivals
          </div>

          <div
            onClick={() => {
              setMonth(""); // reset month
              setActiveTab("event");
            }}
            className={`tab ${activeTab === "event" ? "active" : ""}`}
          >
            Events
          </div>
        </div>

        {/* state link */}
        <div>
          <Link to="state-section" className="state-link">
            <p>state</p>
          </Link>
        </div>

        {/* interest */}
        <div>
          <select
            value={interest}
            onChange={(e) => setInterest(e.target.value)}
          >
            <option value="" disabled hidden>
              By Interest
            </option>
            <option value="Cultural">Cultural</option>
            <option value="Religious">Religious</option>
            <option value="Dance and Music">Dance and Music</option>
          </select>
        </div>

        {/* month */}
        <div>
          <select value={month} onChange={(e) => setMonth(e.target.value)}>
            <option value="" disabled hidden>
              Month
            </option>
            <option value="January">January</option>
            <option value="February">February</option>
            <option value="March">March</option>
            <option value="April">April</option>
            <option value="May">May</option>
            <option value="June">June</option>
            <option value="July">July</option>
            <option value="August">August</option>
            <option value="September">September</option>
            <option value="October">October</option>
            <option value="November">November</option>
            <option value="December">December</option>
          </select>
        </div>
      </div>

      <div className="event-festival-content-div">{renderComponent()}</div>
    </div>
  );
};

export default Celebration;
