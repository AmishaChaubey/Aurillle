import { Phone } from "lucide-react";
import { motion } from "framer-motion";

const CTASection = () => {
  return (
    <section className="py-24 px-6 bg-[#3B1C59] text-center text-white">
      <h2 className="text-4xl font-bold mb-6">
        Ready to Transform Your Space?
      </h2>

      <motion.button
        whileHover={{ scale: 1.1 }}
        className="px-12 py-5 rounded-full bg-gradient-to-r from-yellow-400 to-purple-500 inline-flex items-center gap-3"
      >
        <Phone />
        Book Your Vastu Consultation
      </motion.button>
    </section>
  );
};

export default CTASection;
