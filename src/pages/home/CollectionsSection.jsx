import React from "react";
import { Link } from "react-router-dom";

const CollectionsSection = () => {
  const collections = [
    {
      title: "Glow Collection",
      image:
        "src/assets/products-img/vit-C.png",
      link: "/collections/glow",
    },
     {
      title: "Night Repair Collection",
      image:
        "src/assets/products-img/night-cream2.png",
      link: "/collections/night",
    },
    {
      title: "Hydration Collection",
      image:
        "src/assets/products-img/most.png",
      link: "/collections/hydration",
    },
   
  ];

  return (
    <section className="py-16 px-6 max-w-7xl mx-auto">
      <h2
        className="text-3xl md:text-4xl font-semibold text-center text-[#B87A60] mb-12"
        style={{ fontFamily: "'Playfair Display', serif" }}
      >
        Our Collections
      </h2>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {collections.map((col, index) => (
          <Link
            key={index}
            to={col.link}
            className="group block cursor-pointer"
          >
            {/* Image */}
            <div className="relative overflow-hidden rounded-xl shadow-lg">
              <img
                src={col.image}
                alt={col.title}
                className="w-full h-64 md:h-80 object-cover transform group-hover:scale-110 transition duration-500"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                <p
                  className="text-white text-lg md:text-xl font-medium"
                  style={{ fontFamily: "Inter, sans-serif" }}
                >
                  View Collection →
                </p>
              </div>
            </div>

            {/* Title */}
            <h3
              className="text-xl font-medium text-center mt-4 text-[#4C3F36] group-hover:text-[#B87A60] transition"
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              {col.title}
            </h3>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default CollectionsSection;
