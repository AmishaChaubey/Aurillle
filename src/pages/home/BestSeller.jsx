import React from "react";

const BestSeller = () => {
  const products = [
    {
      name: " Vitamin C Serum",
      price: "₹899",
      image: "src/assets/products-img/vit-C2.png",
    },
    {
      name: "Moisturizing Cream",
      price: "₹1099",
      image: "src/assets/products-img/most.png",
    },
    {
      name: "UV Shield Sunscreen SPF 50",
      price: "₹999",
      image: "src/assets/products-img/sunscreen2.png",
    },
    {
      name: "RoseGlow Toner Mist",
      price: "₹749",
      image: "src/assets/products-img/toner.png",
    },
  ];

  return (
    <section className="py-16 px-6 max-w-7xl mx-auto">
      <h2
        className="text-3xl md:text-4xl font-semibold text-center text-[#B87A60] mb-12"
        style={{ fontFamily: "'Playfair Display', serif" }}
      >
        Best Sellers
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
        {products.map((product, index) => (
          <div
            key={index}
            className="group cursor-pointer"
          >
            {/* Image Box */}
            <div className="overflow-hidden rounded-xl shadow-md">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-64 object-cover transform group-hover:scale-110 transition duration-500"
              />
            </div>

            {/* Product Info */}
            <h3
              className="mt-4 text-lg font-medium text-[#4C3F36] group-hover:text-[#B87A60] transition"
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              {product.name}
            </h3>

            <p
              className="text-[#B87A60] text-md font-semibold mt-1"
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              {product.price}
            </p>

            {/* Add to Cart Button */}
            <button
              className="mt-3 w-full bg-[#B87A60] text-white py-2 rounded-md hover:bg-[#A36A55] transition"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default BestSeller;
