import React from "react";

const NewsletterSignup = () => {
  return (
    <section className="py-20 px-6 bg-[#F8F4F2]">
      <div className="max-w-4xl mx-auto text-center">

        {/* Heading */}
        <h2
          className="text-3xl md:text-4xl font-semibold text-[#B87A60] mb-4"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Join the Auríelle Family
        </h2>

        {/* Subtitle */}
        <p
          className="text-[#4C3F36] text-md md:text-lg mb-8"
          style={{ fontFamily: "Inter, sans-serif" }}
        >
          Get exclusive offers, beauty tips, and early access to new launches.
        </p>

        {/* Input + Button */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full sm:w-[350px] px-4 py-3 rounded-md border border-[#D6CCC8] focus:outline-none focus:ring-2 focus:ring-[#B87A60] bg-white text-[#4C3F36]"
            style={{ fontFamily: "Inter, sans-serif" }}
          />

          <button
            className="px-6 py-3 bg-[#B87A60] text-white rounded-md hover:bg-[#A36A55] transition"
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            Subscribe
          </button>
        </div>

      </div>
    </section>
  );
};

export default NewsletterSignup;
