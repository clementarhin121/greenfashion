import React from "react";
import "./Newsletter.css";

const Newsletter = () => {
  return (
    <div>
      <div className="newsletter">
        <h1>Get Exclusive Offers On Your Email</h1>
        <p>Subscribe to our newsleter and stay updated</p>
        <div>
          <input
            type="email"
            placeholder="Your Emaid id"
          />
          <button>Subscribe</button>
        </div>
      </div>
    </div>
  );
};

export default Newsletter;
