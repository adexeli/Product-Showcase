import React from "react";
import ProductCard from "./ProductCard";

import image1 from "./assets/laptop.png";
import image2 from "./assets/phone.png";
import image3 from "./assets/headphone.png";

function ProductList() {
  return (
    <div>
      <ProductCard
        image={image1}
        title="Apple MacBook Pro 14-inch (M5 Pro, 2026) / 1TB"
        colour="Space Black"
        price={19.99}
        description1="Powered by the next-gen M5 Pro chip for extreme performance and AI-driven workflows"
        description2="14.2-inch Liquid Retina XDR display with ultra-high brightness"
        description3="Up to 4x faster AI processing and significantly improved GPU performance"
        category="Laptops & Computers"
        tags={["Apple", "MacBook", "Laptop"]}
      />
      <ProductCard
        image={image2}
        title="Samsung Galaxy S26 Ultra / 512GB / 16GB RAM"
        colour="Titanium Black"
        price={999.99}
        description1="6.9-inch Dynamic AMOLED 2X display with 144Hz refresh rate"
        description2="Snapdragon 8 Gen 4 for Galaxy, built for next-level AI performance and efficiency"
        description3="Privacy screen and Samsung Knox for enhanced security"
        category="Cell Phones & Tablets"
        tags={["Samsung", "Smartphone", "Android"]}
      />
      <ProductCard
        image={image3}
        title="Sony WH-1000XM6 Wireless Noise Cancelling Headphones"
        colour="Black"
        price={329.99}
        description1="Industry-leading noise cancellation powered by HD Noise Cancelling Processor QN3"
        description2="Premium studio-quality sound."
        description3="12-microphone system with intelligent beamforming."
        category=" Audio & Headphones"
        tags={["Sony", "Headphones", "Noise Cancelling"]}
      />
    </div>
  );
}

export default ProductList;
