import React from "react";
import { motion } from "framer-motion";
import { Award, BookOpen, Briefcase, Star, Sparkles, Users } from "lucide-react";

/* ===== BACKGROUND ANIMATIONS ===== */
const AnimatedStarsBackground = () => {
  const stars = Array.from({ length: 150 }, (_, i) => ({
    id: i,
    size: Math.random() * 3 + 1,
    x: Math.random() * 100,
    y: Math.random() * 100,
    duration: Math.random() * 3 + 2,
    delay: Math.random() * 2
  }));

  return (
    <div className="absolute inset-0 overflow-hidden">
      {stars.map((star) => (
        <motion.div
          key={star.id}
          className="absolute rounded-full bg-white"
          style={{
            width: star.size,
            height: star.size,
            left: `${star.x}%`,
            top: `${star.y}%`,
          }}
          animate={{
            opacity: [0.2, 1, 0.2],
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration: star.duration,
            repeat: Infinity,
            delay: star.delay,
          }}
        />
      ))}
    </div>
  );
};

const CosmicParticles = () => {
  const particles = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 4 + 2,
  }));

  return (
    <>
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full bg-purple-300/30"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: particle.size,
            height: particle.size,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.3, 0.8, 0.3],
          }}
          transition={{
            duration: Math.random() * 4 + 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </>
  );
};

const AnimatedPlanet = ({ size = 100, color = "from-purple-400 to-pink-500", position, delay = 0 }) => (
  <motion.div
    className="absolute"
    style={position}
    animate={{
      y: [0, -30, 0],
      rotate: [0, 360],
    }}
    transition={{
      duration: 25,
      repeat: Infinity,
      ease: "linear",
      delay
    }}
  >
    <div
      className={`rounded-full bg-gradient-to-br ${color} shadow-2xl`}
      style={{ width: size, height: size }}
    >
      <div className="absolute inset-0 rounded-full bg-white/10" />
      <motion.div
        className="absolute inset-0 rounded-full"
        animate={{
          boxShadow: [
            `0 0 20px rgba(255,255,255,0.3)`,
            `0 0 40px rgba(255,255,255,0.5)`,
            `0 0 20px rgba(255,255,255,0.3)`
          ]
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
    </div>
  </motion.div>
);

/* ===== STAT CARD COMPONENT ===== */
const StatCard = ({ icon: Icon, number, label, delay }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.8 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    transition={{ delay, duration: 0.6 }}
    whileHover={{ scale: 1.05, y: -5 }}
    className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:border-white/40 transition-all group"
  >
    <div className="flex items-center gap-4">
      <motion.div
        whileHover={{ rotate: 360 }}
        transition={{ duration: 0.6 }}
        className="w-14 h-14 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-yellow-400/50"
      >
        <Icon className="text-white" size={28} />
      </motion.div>
      <div>
        <motion.div 
          className="text-3xl font-bold text-white"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          {number}
        </motion.div>
        <div className="text-purple-200 text-sm">{label}</div>
      </div>
    </div>
  </motion.div>
);

/* ===== MAIN FOUNDER SECTION ===== */
const Founder = () => {
  const expertise = [
    { icon: BookOpen, text: "K.P. Astrology Expert" },
    { icon: Award, text: "Modern Vaastu Specialist" },
    { icon: Briefcase, text: "30+ Years Leadership" },
    { icon: Users, text: "International Mentor" }
  ];

  return (
    <section className="py-24 px-6 bg-[#3B1C59] text-white relative overflow-hidden">
      
      {/* Animated Background */}
      <div className="absolute inset-0">
        <AnimatedStarsBackground />
        <CosmicParticles />
      </div>

      {/* Animated Planets */}
      <AnimatedPlanet 
        size={120} 
        color="from-orange-400 to-red-500" 
        position={{ top: '10%', right: '5%' }}
        delay={0}
      />
      <AnimatedPlanet 
        size={80} 
        color="from-blue-400 to-cyan-500" 
        position={{ bottom: '15%', left: '8%' }}
        delay={2}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, type: "spring" }}
            className="inline-block mb-4"
          >
            <Sparkles className="text-yellow-300 w-12 h-12" />
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Meet Our Founder
          </h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "120px" }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="h-1 bg-gradient-to-r from-yellow-400 via-purple-400 to-pink-400 rounded-full mx-auto shadow-lg shadow-purple-500/50"
          />
        </motion.div>

        {/* Main Content Grid */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="grid md:grid-cols-2 gap-12 items-center mb-16"
        >
          
          {/* Profile Card */}
          <motion.div
            whileHover={{ scale: 1.02, rotate: 1 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="relative group"
          >
            {/* Glow Effect */}
            <motion.div 
              className="absolute inset-0 bg-gradient-to-br from-purple-500 to-pink-500 rounded-3xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity"
              animate={{
                scale: [1, 1.05, 1],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            
            {/* Main Card */}
            <div className="relative bg-gradient-to-br from-purple-400/20 to-pink-400/20 backdrop-blur-sm rounded-3xl p-12 shadow-2xl border border-white/20 overflow-hidden">
              
              {/* Floating particles inside card */}
              {Array.from({ length: 5 }).map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-2 h-2 bg-white/40 rounded-full"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                  }}
                  animate={{
                    y: [0, -20, 0],
                    opacity: [0.3, 1, 0.3],
                  }}
                  transition={{
                    duration: 3 + Math.random() * 2,
                    repeat: Infinity,
                    delay: Math.random() * 2,
                  }}
                />
              ))}

              {/* Initials Circle */}
              <motion.div 
                className="aspect-square bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center text-white text-7xl font-bold shadow-2xl relative overflow-hidden"
                whileHover={{ scale: 1.05 }}
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent"
                  animate={{
                    x: ['-100%', '200%'],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "linear"
                  }}
                />
                <span className="relative z-10">AG</span>
              </motion.div>

              {/* Decorative stars */}
              <motion.div
                className="absolute top-4 right-4"
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              >
                <Star className="text-yellow-300 fill-yellow-300 w-8 h-8" />
              </motion.div>
              <motion.div
                className="absolute bottom-4 left-4"
                animate={{ rotate: -360 }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              >
                <Sparkles className="text-purple-300 w-6 h-6" />
              </motion.div>
            </div>
          </motion.div>

          {/* Content */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="text-4xl md:text-5xl font-bold text-white mb-6" style={{ fontFamily: 'Poppins, sans-serif' }}>
                Alok Gautam
              </h3>
              
              {/* Title Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-yellow-400/20 border border-yellow-400/40 rounded-full mb-8">
                <Award className="w-5 h-5 text-yellow-300" />
                <span className="text-yellow-200 font-semibold">Founder & Master Consultant</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-6 text-purple-100 text-lg leading-relaxed"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              <p>
                Alok Gautam is a renowned expert in{" "}
                <span className="font-semibold text-yellow-300">K.P. Astrology</span> and{" "}
                <span className="font-semibold text-yellow-300">Modern Vaastu</span> with over{" "}
                <span className="font-bold text-white">23 years</span> of professional experience.
              </p>

              <p>
                Since 2002, he has been teaching Basic & Advanced courses through online
                classes, webinars, and workshops for Indian and international students,
                transforming countless lives with his profound knowledge.
              </p>

              <p>
                With <span className="font-bold text-white">30+ years</span> of leadership experience as a former{" "}
                <span className="font-semibold text-purple-200">Senior Vice President</span> in the pharmaceutical industry,
                he uniquely blends scientific thinking with spiritual wisdom.
              </p>
            </motion.div>

            {/* Expertise Tags */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="flex flex-wrap gap-3 mt-8"
            >
              {expertise.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  whileHover={{ scale: 1.1, rotate: 2 }}
                  className="flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full hover:bg-white/20 transition-all"
                >
                  <item.icon className="w-4 h-4 text-yellow-300" />
                  <span className="text-sm text-purple-100">{item.text}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="grid md:grid-cols-3 gap-6"
        >
          <StatCard 
            icon={Award}
            number="23+"
            label="Years of Expertise"
            delay={0.4}
          />
          <StatCard 
            icon={Users}
            number="5000+"
            label="Happy Clients"
            delay={0.5}
          />
          <StatCard 
            icon={BookOpen}
            number="100+"
            label="Workshops Conducted"
            delay={0.6}
          />
        </motion.div>

        {/* Quote Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-16 relative"
        >
          <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 backdrop-blur-md rounded-3xl p-10 border border-white/20 relative overflow-hidden">
            
            {/* Quote decoration */}
            <motion.div
              className="absolute top-4 left-4 text-6xl text-yellow-300/20 font-serif"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              "
            </motion.div>
            
            <p className="text-xl md:text-2xl text-center text-white leading-relaxed italic relative z-10">
              "Blending ancient wisdom with modern science to create harmonious spaces and transform lives through the power of cosmic energy."
            </p>
            
            <motion.div
              className="absolute bottom-4 right-4 text-6xl text-yellow-300/20 font-serif"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              "
            </motion.div>

            {/* Signature */}
            <div className="mt-6 text-center">
              <div className="text-yellow-300 font-semibold text-lg">— Alok Gautam</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Founder;