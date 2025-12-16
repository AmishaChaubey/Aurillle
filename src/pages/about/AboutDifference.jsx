// AboutDifference.jsx
import React from "react";

const AboutDifference = () => {
  const points = [
    "Botanical + Scientific Formulas",
    "Dermatologist-Inspired Approach",
    "Cruelty-Free, Clean Beauty",
    "Elegant, Minimal Luxury Packaging",
    "Designed for Modern, Everyday Skincare",
  ];

  return (
    <section className="py-20 px-6 max-w-6xl mx-auto">
      <h2
        className="text-3xl md:text-4xl text-[#B87A60] font-semibold text-center mb-12"
        style={{ fontFamily: "'Playfair Display', serif" }}
      >
        What Makes Auríelle Different?
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {points.map((p, i) => (
          <div
            key={i}
            className="bg-white shadow-md border border-[#E5D7D2] rounded-xl p-6 text-center hover:shadow-xl transition"
          >
            <p
              className="text-[#4C3F36] text-lg"
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              {p}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default AboutDifference;
