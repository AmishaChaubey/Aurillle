// AboutCTA.jsx
import React from "react";

const AboutCTA = () => {
  return (
    <section className="py-20 px-6 text-center bg-[#F3ECE8]">
      <h2
        className="text-3xl md:text-4xl font-semibold text-[#B87A60] mb-4"
        style={{ fontFamily: "'Playfair Display', serif" }}
      >
        Experience the Glow
      </h2>

      <p
        className="text-[#4C3F36] text-lg mb-6 max-w-2xl mx-auto"
        style={{ fontFamily: "Inter, sans-serif" }}
      >
        Discover skincare designed to illuminate your natural beauty.  
        Embrace the elegance of Auríelle — Her Aura. Her Beauty.
      </p>

      <a
        href="/shop"
        className="inline-block bg-[#B87A60] text-white px-6 py-3 rounded-md hover:bg-[#A36A55] transition"
        style={{ fontFamily: "Inter, sans-serif" }}
      >
        Shop Now
      </a>
    </section>
  );
};

export default AboutCTA;
