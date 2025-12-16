import { motion } from "framer-motion";

const stats = [
  { value: "23+", label: "Years Experience" },
  { value: "5000+", label: "Happy Clients" },
  { value: "98%", label: "Accuracy Rate" },
];

const ExperienceTrust = () => {
  return (
    <section className="py-24 px-6 bg-[#3B1C59] text-white">
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10 text-center">
        {stats.map((s, i) => (
          <motion.div
            key={i}
            initial={{ scale: 0.6, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
          >
            <div className="text-6xl font-bold text-yellow-300">{s.value}</div>
            <p className="text-purple-200 mt-2">{s.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default ExperienceTrust;
