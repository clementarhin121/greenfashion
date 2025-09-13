import React, { useContext } from "react";
import "./CSS/ShopCategory.css";
import { ShopContext } from "../Context/ShopContext";
import Item from "../Components/Items/Item";

const ShopCategory = (props) => {
  const { all_products } = useContext(ShopContext);

  return (
    <>
      <div className="shop-category">
        <img
          className="shopcategory-banner"
          width="40%"
          src="https://img.freepik.com/free-photo/portrait-handsome-fashion-stylish-hipster-model-dressed-warm-overcoat-posing-studio_158538-11453.jpg?semt=ais_hybrid&w=740&q=80"
          alt=""
        />
        <div className="shopcategory-indexSort">
          <p>
            <span>Showing 1-12</span>
            Out of 36 PRODUCTS
          </p>
          <div className="shopcategory-sort">
            sort by
            <i class="fa-solid fa-caret-down"></i>
          </div>
          <div className="shopcategory-products">
            {all_products.map((item, i) => {
              if (props.category === item.category) {
                return (
                  <Item
                    key={i}
                    id={item.id}
                    name={item.name}
                    image={item.image}
                    new_price={item.new_price}
                    old_price={item.old_price}
                  />
                );
              } else {
                return null;
              }
            })}
          </div>
        </div>
        <div className="shopcategory-loadmore">Explore More</div>
      </div>
    </>
  );
};

export default ShopCategory;
