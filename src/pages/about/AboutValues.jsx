// AboutValues.jsx
import React from "react";

const AboutValues = () => {
  const values = [
    { icon: "🌿", label: "Clean Beauty" },
    { icon: "💧", label: "Dermatologically Gentle" },
    { icon: "🐰", label: "Cruelty Free" },
    { icon: "♻️", label: "Eco-Friendly Mindset" },
  ];

  return (
    <section className="py-20 px-6 bg-[#F8F4F2]">
      <h2
        className="text-3xl md:text-4xl text-[#B87A60] font-semibold text-center mb-12"
        style={{ fontFamily: "'Playfair Display', serif" }}
      >
        Our Values
      </h2>

      <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        {values.map((v, i) => (
          <div key={i}>
            <div className="text-4xl mb-3">{v.icon}</div>
            <p
              className="text-[#4C3F36] text-lg"
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              {v.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default AboutValues;
