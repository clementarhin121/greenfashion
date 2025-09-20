import React from "react";
import "./ProductDisplay.css";

const ProductDisplay = (props) => {
  const { product } = props;

  return (
    <div>
      <div className="productdisplay">
        <div className="productdisplay-left">
          <div className="productdisplay-img-list">
            <img
              src={product.image}
              alt=""
            />
            <img
              src={product.image}
              alt=""
            />
            <img
              src={product.image}
              alt=""
            />
            <img
              src={product.image}
              alt=""
            />
            <img
              src={product.image}
              alt=""
            />
            <img
              src={product.image}
              alt=""
            />
          </div>
          <div className="productdisplay-img">
            <img
              className="prodcutdisplay-main-img"
              src={product.image}
              alt=""
            />
          </div>
        </div>
        <div className="productdisplay-right">
          <h1>{product.name}</h1>
          <div className="productdisplay-right-star">
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i> <p>(1222)</p>
          </div>
          <div className="productdisplay-right-prices">
            <div className="productdisplay-right-prices-old">
              {product.old_price}
            </div>
            <div className="productdisplay-right-prices-new">
              {product.new_price}
            </div>
            <div className="productdisplay-right-description">
              Cool men jeans that would keep you warm in the winter
            </div>
            <div className="productdisplay-right-size">
              <h1>Select Size</h1>{" "}
              <div className="productdisplay-right-size">
                <div>S</div>
                <div>M</div>
                <div>L</div>
                <div>XL</div>
              </div>
              <button>ADD TO CART</button>
              <p className="productdisplay-right-category">
                <span>
                  Category: <span>Women, T-shirt, Crop Top</span>
                </span>
              </p>
              <p className="productdisplay-right-category">
                <span>
                  <span>Moden, Latest</span>
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDisplay;
