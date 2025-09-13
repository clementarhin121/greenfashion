import React from "react";
import "./Hero.css";

const Hero = () => {
  return (
    <div className="hero">
      <div className="hero-left">
        <h2>NEW ARRIVALS ONLY</h2>
        <div>
          <div className="hero-hand-icon">
            <p>new</p>
            <p id="icon">👋</p>
          </div>
          <p>Collections</p>
          <p>for everyone</p>
        </div>
        <div className="hero-latest-btn">
          <div>Latest Collection</div>
          <i className="fa-solid fa-arrow-right"></i>
        </div>
      </div>
      <div className="hero-right">
        <img
          src="https://stylerave.com/wp-content/uploads/2025/02/adut-akeh.jpg"
          alt="hero model"
        />
      </div>
    </div>
  );
};

export default Hero;
