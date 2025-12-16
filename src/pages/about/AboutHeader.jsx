// AboutHeader.jsx
import React from "react";

const AboutHeader = () => {
  return (
    <section className="py-20 bg-[#F8F4F2] text-center px-6">
      <h1
        className="text-4xl md:text-5xl font-semibold text-[#B87A60] mb-4"
        style={{ fontFamily: "'Playfair Display', serif" }}
      >
        About Auríelle
      </h1>
      <p
        className="text-[#4C3F36] text-lg max-w-2xl mx-auto"
        style={{ fontFamily: "Inter, sans-serif" }}
      >
        A modern luxury skincare brand crafted to celebrate your natural glow.
      </p>
    </section>
  );
};

export default AboutHeader;
