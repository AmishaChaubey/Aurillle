import React from "react";
import { motion } from "framer-motion";
import { Eye, Target, Sparkles, Star, Zap } from "lucide-react";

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

/* ===== VISION/MISSION CARD COMPONENT ===== */
const VisionMissionCard = ({ icon: Icon, title, description, delay, accentColor, iconBg }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: delay === 0 ? -50 : 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: delay * 0.2 }}
      whileHover={{ scale: 1.03, y: -8 }}
      className="relative backdrop-blur-sm bg-white/10 rounded-3xl p-10 shadow-2xl hover:shadow-purple-500/30 transition-all duration-300 border border-white/20 group overflow-hidden"
    >
      {/* Animated cosmic gradient background */}
      <motion.div 
        className={`absolute inset-0 bg-gradient-to-br ${accentColor} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
        animate={{
          backgroundPosition: ['0% 0%', '100% 100%'],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          repeatType: "reverse"
        }}
      />
      
      {/* Decorative corner glow */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-400/20 to-transparent rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500" />
      
      {/* Floating particles on hover */}
      {Array.from({ length: 3 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 bg-white/40 rounded-full opacity-0 group-hover:opacity-100"
          style={{
            left: `${30 + i * 20}%`,
            top: `${20 + i * 15}%`,
          }}
          animate={{
            y: [0, -20, 0],
          }}
          transition={{
            duration: 2 + i * 0.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.3
          }}
        />
      ))}

      <motion.div
        whileHover={{ scale: 1.02 }}
        className="relative z-10"
      >
        {/* Icon */}
        <motion.div
          whileHover={{ rotate: 360, scale: 1.1 }}
          transition={{ duration: 0.6 }}
          className={`w-20 h-20 bg-gradient-to-br ${iconBg} rounded-2xl flex items-center justify-center mb-6 shadow-2xl shadow-purple-500/50 group-hover:shadow-pink-500/50 transition-all duration-300`}
        >
          <Icon className="text-white" size={36} />
        </motion.div>
        
        {/* Title */}
        <h3 className="text-3xl font-bold text-white mb-4 flex items-center gap-2" style={{ fontFamily: 'Poppins, sans-serif' }}>
          {title}
          <motion.span
            animate={{ 
              scale: [1, 1.2, 1],
              rotate: [0, 180, 360]
            }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <Sparkles className="text-yellow-300 w-6 h-6" />
          </motion.span>
        </h3>
        
        {/* Description */}
        <p className="text-purple-200 leading-relaxed text-lg">
          {description}
        </p>

        {/* Decorative bottom accent */}
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: "80px" }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className={`h-1 bg-gradient-to-r ${accentColor.replace('from-', 'from-').replace('to-', 'to-')} rounded-full mt-6`}
        />
      </motion.div>
      
      {/* Corner star decoration */}
      <motion.div
        className="absolute bottom-4 right-4"
        animate={{ 
          rotate: 360,
          scale: [1, 1.2, 1]
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
      >
        <Star className="text-yellow-300/30 fill-yellow-300/30 w-8 h-8" />
      </motion.div>
    </motion.div>
  );
};

/* ===== MAIN VISION MISSION SECTION ===== */
const VisionMission = () => {
  return (
    <section className="py-24 px-6 bg-[#3B1C59] text-white relative overflow-hidden">
      
      {/* Animated Background */}
      <div className="absolute inset-0">
        <AnimatedStarsBackground />
        <CosmicParticles />
      </div>

      {/* Animated Planets */}
      <AnimatedPlanet 
        size={100} 
        color="from-purple-400 to-blue-500" 
        position={{ top: '20%', left: '10%' }}
        delay={1}
      />
      <AnimatedPlanet 
        size={90} 
        color="from-pink-400 to-red-500" 
        position={{ bottom: '10%', right: '15%' }}
        delay={3}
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
            initial={{ scale: 0, rotate: -180 }}
            whileInView={{ scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, type: "spring" }}
            className="inline-flex items-center gap-3 mb-4"
          >
            <Zap className="text-yellow-300 w-10 h-10" />
            <Sparkles className="text-purple-300 w-8 h-8" />
            <Zap className="text-yellow-300 w-10 h-10" />
          </motion.div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Our Vision & Mission
          </h2>
          
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "150px" }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="h-1 bg-gradient-to-r from-yellow-400 via-purple-400 to-pink-400 rounded-full mx-auto shadow-lg shadow-purple-500/50"
          />
          
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="text-xl text-purple-200 mt-6 max-w-2xl mx-auto"
          >
            Guiding you towards harmony, prosperity, and spiritual awakening
          </motion.p>
        </motion.div>

        {/* Vision & Mission Cards Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          <VisionMissionCard
            icon={Eye}
            title="Our Vision"
            description="To become the most trusted name in KP Vastu consultancy, helping millions experience the transformative power of energy balance and cosmic alignment in their lives, creating spaces of harmony and prosperity."
            delay={0}
            accentColor="from-blue-500/20 to-purple-500/20"
            iconBg="from-blue-500 to-purple-600"
          />
          
          <VisionMissionCard
            icon={Target}
            title="Our Mission"
            description="To provide accurate, scientific, and practical Vastu solutions that empower individuals and businesses to achieve success, health, and happiness through energy harmonization and non-destructive remedies."
            delay={1}
            accentColor="from-pink-500/20 to-orange-500/20"
            iconBg="from-pink-500 to-orange-600"
          />
        </div>

        {/* Core Values Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-16"
        >
          <h3 className="text-3xl font-bold text-center text-white mb-8">
            Our Core Values
          </h3>
          
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { icon: Star, label: "Excellence", color: "from-yellow-400 to-orange-500" },
              { icon: Sparkles, label: "Authenticity", color: "from-purple-400 to-pink-500" },
              { icon: Zap, label: "Innovation", color: "from-blue-400 to-cyan-500" },
              { icon: Target, label: "Results", color: "from-green-400 to-emerald-500" }
            ].map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 + index * 0.1 }}
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:border-white/40 transition-all text-center group"
              >
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className={`w-16 h-16 bg-gradient-to-br ${value.color} rounded-xl flex items-center justify-center mb-4 mx-auto shadow-lg group-hover:shadow-2xl transition-shadow`}
                >
                  <value.icon className="text-white" size={28} />
                </motion.div>
                <p className="text-white font-semibold text-lg">{value.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Commitment Statement */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="mt-16 relative"
        >
          <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 backdrop-blur-md rounded-3xl p-10 border border-white/20 relative overflow-hidden">
            
            {/* Animated glow */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-purple-500/10 via-pink-500/10 to-purple-500/10"
              animate={{
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "linear"
              }}
              style={{ backgroundSize: '200% 200%' }}
            />

            <div className="relative z-10 text-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="inline-block mb-4"
              >
                <Sparkles className="text-yellow-300 w-12 h-12" />
              </motion.div>
              
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                Our Commitment to You
              </h3>
              
              <p className="text-xl text-purple-100 leading-relaxed max-w-3xl mx-auto">
                We are dedicated to providing transformative Vastu solutions that respect your space, 
                honor ancient wisdom, and deliver measurable results. Your success, happiness, 
                and peace are at the heart of everything we do.
              </p>
              
              {/* Decorative stars */}
              <div className="flex justify-center gap-4 mt-6">
                {[...Array(5)].map((_, i) => (
                  <motion.div
                    key={i}
                    animate={{
                      scale: [1, 1.3, 1],
                      opacity: [0.5, 1, 0.5]
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: i * 0.2
                    }}
                  >
                    <Star className="text-yellow-300 fill-yellow-300 w-5 h-5" />
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default VisionMission;