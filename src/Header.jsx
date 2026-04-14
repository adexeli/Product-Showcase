import React, { useState } from "react";
import "./Header.css";
import { FiSearch, FiUser, FiShoppingCart } from "react-icons/fi";

function Header() {
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = ["All", "Mobile Phones", "Laptops", "Gadgets"];

  return (
    <div className="container-main">
      <header className="header-container">
        <div className="header-main">
          <div className="logo">ElectroMart</div>

          <div className="search-bar">
            <FiSearch className="search-icon" />
            <input
              type="text"
              placeholder="Search essentials, groceries and more..."
            />
          </div>

          <div className="header-actions">
            <button className="action-btn">
              <FiUser className="action-icon" />
              <span className="action-text">Sign Up/Sign In</span>
            </button>

            <div className="divider"></div>

            <button className="action-btn">
              <FiShoppingCart className="action-icon" />
              <span className="action-text">Cart</span>
            </button>
          </div>
        </div>

        <div className="header-categories">
          {categories.map((category) => (
            <button
              key={category}
              className={`category-pill ${activeCategory === category ? "active" : ""}`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </header>
    </div>
  );
}

export default Header;
