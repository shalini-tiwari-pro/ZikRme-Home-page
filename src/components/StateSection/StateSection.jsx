import React, { useState } from "react";
import "./StateSection.css";

import eastMap from "../../assets/eastMap.png";
import westMap from "../../assets/westMap.png";
import centralMap from "../../assets/centralMap.png";
import northeastMap from "../../assets/northeastMap.png";
import northMap from "../../assets/northMap.png";
import southMap from "../../assets/southMap.png";

const data = {
  East: [
    "All East",
    "Andaman & Nicobar Island",
    "Bihar",
    "Jharkhand",
    "Odisha",
  ],
  West: [
    "All West",
    "Dadra and Nagar Haveli and Daman and Diu",
    "Goa",
    "Gujrat",
    "Maharastra",
  ],
  Central: ["All Central", "Chhattisgarh", "Madhyapradesh"],
  "North East": [
    "All North East",
    "Arunachal Pradesh",
    "Assam",
    "Manipur",
    "Meghalaya",
    "Mizoram",
    "Nagaland",
    "Sikkim",
    "Tripura",
  ],
  North: [
    "All North",
    "Chandigarh",
    "Delhi",
    "Haryana",
    "Himachal Pradesh",
    "Jammu & Kashmir",
    "Ladakh",
    "Uttar Pradesh",
    "Uttarakhand",
    "Rajasthan",
    "Punjab",
  ],
  South: [
    "All South",
    "Karnataka",
    "Andhra Pradesh",
    "Kerala",
    "Lakshadweep",
    "Puducherry",
    "Telangana",
    "Tamilnadu",
  ],
};

const images = {
  East: eastMap,
  West: westMap,
  Central: centralMap,
  "North East": northeastMap,
  North: northMap,
  South: southMap,
};

const StateSection = ({ onApply }) => {
  const [checked, setChecked] = useState({});

  const handleCheck = (key, region, index) => {
    const isAll = index === 0;

    if (isAll) {
      const regionItems = data[region];
      const shouldCheck = !checked[key];
      const updated = { ...checked };
      regionItems.forEach((item) => {
        updated[`${region}-${item}`] = shouldCheck;
      });
      setChecked(updated);
      return;
    }

    setChecked((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleClear = () => setChecked({});

  const handleApply = () => {
    const selected = Object.keys(checked).filter((k) => checked[k]);
    if (onApply) onApply(selected); // ✅ trigger parent callback
  };
  return (
    <div className="states-container">
      <h1 className="states-title">States</h1>

      <div className="states-grid">
        {Object.keys(data).map((region) => (
          <div key={region} className="state-card">
            <div className="state-map-div">
              <img src={images[region]} alt={region} className="state-map" />
            </div>

            <h3 className="region-title">{region}</h3>

            <div className="checkbox-list">
              {data[region].map((item, index) => {
                const key = `${region}-${item}`;
                return (
                  <label key={key} className="check-item">
                    <input
                      type="checkbox"
                      checked={checked[key] || false}
                      onChange={() => handleCheck(key, region, index)}
                    />
                    {item}
                  </label>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="btn-row">
        <button className="apply-btn" onClick={handleApply}>
          Apply
        </button>
        <button className="clear-btn" onClick={handleClear}>
          Clear
        </button>
      </div>
    </div>
  );
};

export default StateSection;
