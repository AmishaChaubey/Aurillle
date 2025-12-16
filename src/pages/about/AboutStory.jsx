// AboutStory.jsx
import React from "react";

const AboutStory = () => {
  return (
    <section className="py-20 px-6 bg-[#FFFDFB]">
      <div className="max-w-4xl mx-auto text-center">
        <h2
          className="text-3xl md:text-4xl text-[#B87A60] font-semibold mb-6"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Our Story
        </h2>

        <p
          className="text-[#4C3F36] leading-relaxed text-lg"
          style={{ fontFamily: "Inter, sans-serif" }}
        >
          Auríelle was born from a desire to embrace natural beauty in its
          softest, purest form. We believe every woman carries a unique aura — 
          a glow that deserves to shine effortlessly.  
          Our journey blends botanical purity, scientific innovation, and
          feminine elegance to create skincare that feels like a daily ritual
          of self-love.
        </p>
      </div>
    </section>
  );
};

export default AboutStory;
