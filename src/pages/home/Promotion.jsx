import React from "react";

const Promotion = () => {
  return (
    <section className="py-16 px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Image Banner */}
        <div className="relative rounded-xl overflow-hidden shadow-lg">
          <img
            src="src/assets/products-img/pro.png"
            alt="Aurielle Promo Banner"
            className="w-full h-[400px] md:h-[550px] object-cover"
          />

          {/* Overlay Text */}
          <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
            <div className="text-center text-white px-4">
              <h2
                className="text-3xl md:text-5xl font-semibold mb-4"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                GlowBoost Face Oil
              </h2>

              <p
                className="text-md md:text-lg mb-6"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                Experience the luxury of deep nourishment & natural radiance.
              </p>

              <button
                className="px-6 py-3 bg-[#B87A60] text-white rounded-md hover:bg-[#A36A55] transition"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                Shop Now
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Promotion;
