import React from "react";
import "./infonavbar.css";

const InfoNavbar = () => {
  return (
    <div className="infonavbar-container">
      {/* Left Section */}
      <div className="infonavbar-left">
        <img
          src="data:image/jpeg;base64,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"
          alt="Profile"
          className="profile-image"
        />
        <div>
          <h1 className="infonavbar-name">Sciqus Infotech</h1>
          <div className="infonavbar-info">
            <span>Chetan R. Zade |</span>
            <span>     Jr. Software Engineer       |</span>
            <span>             17th Feb 2025</span>
          </div>
        </div>
      </div>

      {/* Right Section */}
      <div className="infonavbar-right">
        <button className="infonavbar-button">LinkdIN</button>
        <button className="infonavbar-button">Download Resume</button>
        <button className="infonavbar-button">Github</button>
      </div>
    </div>
  );
};

export default InfoNavbar;
