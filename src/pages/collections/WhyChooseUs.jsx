import { Award, Compass, Heart, Shield, Users, Star } from "lucide-react";
import { motion } from "framer-motion";

const features = [
  { icon: Award, title: "Expert KP Vastu", desc: "23+ years of expertise" },
  { icon: Compass, title: "Scientific Approach", desc: "Logic based remedies" },
  { icon: Heart, title: "Personalized Solutions", desc: "Tailored guidance" },
  { icon: Shield, title: "Non-Destructive", desc: "No demolition" },
  { icon: Users, title: "Trusted Clients", desc: "Thousands benefited" },
  { icon: Star, title: "Astro Integration", desc: "Vastu + Astrology" },
];

const WhyChooseUs = () => {
  return (
    <section className="py-24 px-6 bg-[#3B1C59] text-white">
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8">
        {features.map((f, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.05 }}
            className="bg-white/10 p-8 rounded-2xl"
          >
            <f.icon className="text-yellow-300 mb-4" size={32} />
            <h4 className="text-xl font-semibold mb-2">{f.title}</h4>
            <p className="text-purple-200">{f.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default WhyChooseUs;
