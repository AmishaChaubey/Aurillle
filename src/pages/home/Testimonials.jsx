import React from "react";

const Testimonials = () => {
  const reviews = [
    {
      name: "Ananya Sharma",
      text: "Auríelle products have completely transformed my skincare routine. My skin feels smoother, brighter, and healthier!",
      image: "https://via.placeholder.com/100x100?text=A",
    },
    {
      name: "Ritika Verma",
      text: "The GlowBoost Face Oil is magic! It gives an instant glow without feeling heavy. Absolutely love this brand.",
      image: "https://via.placeholder.com/100x100?text=R",
    },
    {
      name: "Priya Singh",
      text: "I adore the packaging and the quality. The Hydraglow Cream is my daily essential now. Highly recommended!",
      image: "https://via.placeholder.com/100x100?text=P",
    },
  ];

  return (
    <section className="py-20 px-6 bg-[#FFFDFB]">
      <div className="max-w-6xl mx-auto text-center">

        {/* Heading */}
        <h2
          className="text-3xl md:text-4xl font-semibold text-[#B87A60] mb-12"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          What Our Customers Say
        </h2>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {reviews.map((review, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition border border-[#E7DAD5]"
            >
              {/* Profile Image */}
              <div className="flex justify-center mb-4">
                <img
                  src={review.image}
                  alt={review.name}
                  className="w-20 h-20 rounded-full object-cover border-2 border-[#B87A60]"
                />
              </div>

              {/* Review Text */}
              <p
                className="text-[#4C3F36] text-sm leading-relaxed mb-4"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                “{review.text}”
              </p>

              {/* Name */}
              <h3
                className="text-lg font-semibold text-[#B87A60]"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                {review.name}
              </h3>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Testimonials;
