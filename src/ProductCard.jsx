import React from "react";
import "./ProductCard.css";
import { useState } from "react";

function ProductCard({
  image,
  title,
  colour,
  price,
  description1,
  description2,
  description3,
  category,
  tags,
}) {
  const [quantity, setQuantity] = useState(0);

  return (
    <div className="container">
      <div className="card-container">
        <div className="image-container">
          <img src={image} alt={title} className="img" />
        </div>
        <div className="details-container">
          <div className="title-desc-container">
            <div className="title">
              <h2>{title}</h2>
              <p>{colour}</p>
            </div>
            <div className="price">
              <p>${price}</p>
            </div>
            <div className="descriptions">
              <div className="description">
                <p>• {description1}</p>
              </div>
              <div className="description">
                <p>• {description2}</p>
              </div>
              <div className="description">
                <p>• {description3}</p>
              </div>
            </div>
          </div>
          <div className="button-container">
            <div className="cart-quantity">
              <button onClick={() => setQuantity(Math.max(0, quantity - 1))}>
                -
              </button>
              <input
                type="text"
                value={quantity}
                onChange={(e) => setQuantity(parseInt(e.target.value) || 0)}
              />
              <button onClick={() => setQuantity(quantity + 1)}>+</button>
            </div>
            <div className="cart-button">
              <button>Add to Cart</button>
            </div>
          </div>
          <div className="cat-tags-container">
            <div>CATEGORY: {category}</div>
            <div>TAGS: {tags.join(", ")}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
