import React from "react";

const WhyChooseUs = () => {
  const features = [
    {
      title: "Natural Ingredients",
      desc: "Made with safe, gentle & nature-powered actives.",
      icon: "🌿",
    },
    {
      title: "Premium Quality",
      desc: "High-performance formulas crafted for luxury skincare.",
      icon: "💎",
    },
    {
      title: "Cruelty Free",
      desc: "No animal testing — ever. Pure ethical beauty.",
      icon: "🐰",
    },
    {
      title: "Fast Delivery",
      desc: "Smooth delivery experience with secure packaging.",
      icon: "🚚",
    },
  ];

  return (
    <section className="py-20 px-6 bg-[#F8F4F2]">
      <div className="max-w-6xl mx-auto text-center">
        
        {/* Heading */}
        <h2
          className="text-3xl md:text-4xl font-semibold text-[#B87A60] mb-12"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Why Choose Auríelle?
        </h2>

        {/* Feature grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition border border-[#E7DAD5]"
            >
              <div className="text-4xl mb-4">{feature.icon}</div>

              <h3
                className="text-xl font-semibold text-[#4C3F36] mb-2"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                {feature.title}
              </h3>

              <p
                className="text-[#7A6A63] text-sm leading-relaxed"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                {feature.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default WhyChooseUs;
