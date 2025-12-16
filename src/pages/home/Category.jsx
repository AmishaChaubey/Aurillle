import React from "react";
import { Link } from "react-router-dom";

const Category = () => {
  const categories = [
    {
      name: "Skincare",
      image:
        "src/assets/products-img/most.png", 
      link: "/shop?category=skincare",
    },
    {
      name: "Body Care",
      image:
        "src/assets/products-img/body-lotion.png",
      link: "/shop?category=bodycare",
    },
    {
      name: "Lip Care",
      image:
        "src/assets/products-img/lip-care.png",
      link: "/shop?category=lipcare",
    },
    {
      name: "Combo Sets",
      image:
        "src/assets/products-img/combo-set.png",
      link: "/shop?category=combos",
    },
  ];

  return (
    <section className="py-16 px-6 max-w-7xl mx-auto">
      <h2
        className="text-3xl md:text-4xl font-semibold text-center text-[#B87A60] mb-12"
        style={{ fontFamily: "'Playfair Display', serif" }}
      >
        Shop by Category
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        {categories.map((cat, index) => (
          <Link
            key={index}
            to={cat.link}
            className="group block cursor-pointer"
          >
            {/* Image */}
            <div className="overflow-hidden rounded-xl shadow-md">
              <img
                src={cat.image}
                alt={cat.name}
                className="w-full h-56 object-cover transform group-hover:scale-110 transition duration-500"
              />
            </div>

            {/* Name */}
            <h3
              className="text-xl font-medium text-center mt-4 text-[#4C3F36] group-hover:text-[#B87A60] transition"
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              {cat.name}
            </h3>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default Category;
