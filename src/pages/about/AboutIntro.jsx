// AboutIntro.jsx
import React from "react";

const AboutIntro = () => {
  return (
    <section className="py-20 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Image */}
        <div className="rounded-xl overflow-hidden shadow-lg">
          <img
            src="/src/assets/products-img/about-img.png"
            alt="Aurielle Brand"
            className="w-full h-[350px] md:h-[450px] object-cover"
          />
        </div>

        {/* Text */}
        <div>
          <h2
            className="text-3xl text-[#B87A60] font-semibold mb-5"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Crafted for Gentle, Natural Radiance
          </h2>

          <p
            className="text-[#4C3F36] leading-relaxed text-lg"
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            Auríelle blends nature’s pure botanicals with science-backed
            formulations to enhance your skin’s aura — softly, naturally,
            beautifully. Each of our products is thoughtfully crafted using
            gentle plant extracts, nourishing oils, soothing actives, and clean
            beauty principles to deliver visible results without irritation. We
            believe skincare should feel luxurious yet effortless. That’s why
            every Auríelle formula is designed to hydrate, brighten, repair, and
            restore the skin’s natural radiance while maintaining complete
            comfort. Whether you're seeking deep hydration, a youthful glow, or
            a smoother, healthier complexion, Auríelle offers modern,
            high-performing skincare made for all skin types. Our commitment to
            purity, elegance, and effectiveness ensures that your daily routine
            becomes more than self-care — it becomes a ritual of confidence,
            calmness, and timeless beauty.
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutIntro;
