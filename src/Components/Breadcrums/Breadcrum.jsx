import React from "react";
import "./Breadcrum.css";
const Breadcrum = (props) => {
  const { product } = props;
  return (
    <div className="breadcrum">
      HOME{" "}
      <i class="fa-solid fa-house">
        {product.category} SHOP<i class="fa-solid fa-arrow-left"></i>{" "}
      </i>
    </div>
  );
};

export default Breadcrum;
