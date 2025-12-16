// AboutPhilosophy.jsx
import React from "react";

const AboutPhilosophy = () => {
  return (
    <section className="py-16 px-6 bg-[#F3ECE8]">
      <div className="max-w-4xl mx-auto text-center">
        <h2
          className="text-3xl md:text-4xl text-[#B87A60] font-semibold mb-6"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Our Philosophy
        </h2>

        <p
          className="text-[#4C3F36] leading-relaxed text-lg"
          style={{ fontFamily: "Inter, sans-serif" }}
        >
          “Beauty should feel like comfort, not pressure.”  
          At Auríelle, every formula reflects purity, luxury, and radiance. We
          focus on clean ingredients, gentle textures, and timeless elegance —
          because your skin deserves nothing less.
        </p>
      </div>
    </section>
  );
};

export default AboutPhilosophy;
