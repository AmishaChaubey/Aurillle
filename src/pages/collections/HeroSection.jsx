import React from "react";
import { motion } from "framer-motion";
import { Compass, Sparkles, Star, Moon, Zap } from "lucide-react";

/* ===== ENHANCED ANIMATION FUNCTIONS ===== */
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

const ShootingStar = ({ delay = 0 }) => (
  <motion.div
    className="absolute w-1 h-1 bg-white rounded-full"
    style={{
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 50}%`,
    }}
    initial={{ opacity: 0, x: 0, y: 0 }}
    animate={{
      opacity: [0, 1, 1, 0],
      x: [0, -100, -200],
      y: [0, 100, 200],
    }}
    transition={{
      duration: 2,
      repeat: Infinity,
      delay: delay,
      repeatDelay: 8,
    }}
  >
    <div className="absolute w-20 h-0.5 bg-gradient-to-r from-white to-transparent -rotate-45" />
  </motion.div>
);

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

const FloatingIcon = ({ Icon, delay = 0, position, color = "text-purple-300" }) => (
  <motion.div
    className={`absolute ${color}`}
    style={position}
    animate={{
      y: [0, -30, 0],
      rotate: [0, 360],
    }}
    transition={{
      duration: 20,
      repeat: Infinity,
      ease: "linear",
      delay
    }}
  >
    <Icon size={80} className="opacity-20" />
    <motion.div
      className="absolute inset-0 blur-2xl bg-current opacity-40 rounded-full"
      animate={{
        scale: [1, 1.3, 1],
      }}
      transition={{
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut"
      }}
    />
  </motion.div>
);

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

/* ===== ENHANCED HERO SECTION ===== */
const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-[#3B1C59] text-white overflow-hidden">
      
      {/* Animated Universe Background */}
      <AnimatedStarsBackground />
      <CosmicParticles />
      
      {/* Shooting Stars */}
      <ShootingStar delay={0} />
      <ShootingStar delay={3} />
      <ShootingStar delay={6} />
      <ShootingStar delay={9} />
      
      {/* Floating Cosmic Icons */}
      <FloatingIcon 
        Icon={Compass} 
        position={{ top: '15%', left: '10%' }}
        delay={0}
        color="text-blue-400"
      />
      <FloatingIcon 
        Icon={Sparkles} 
        position={{ top: '25%', right: '15%' }}
        delay={2}
        color="text-yellow-400"
      />
      <FloatingIcon 
        Icon={Star} 
        position={{ bottom: '20%', left: '20%' }}
        delay={4}
        color="text-purple-400"
      />
      <FloatingIcon 
        Icon={Moon} 
        position={{ bottom: '30%', right: '10%' }}
        delay={6}
        color="text-pink-400"
      />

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
      <AnimatedPlanet 
        size={60} 
        color="from-pink-400 to-purple-500" 
        position={{ top: '50%', right: '8%' }}
        delay={4}
      />

      {/* Cosmic Nebula Effect */}
      <div className="absolute inset-0 overflow-hidden opacity-30">
        <motion.div
          className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-gradient-to-br from-purple-500 via-pink-500 to-transparent rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "linear"
          }}
        />
        <motion.div
          className="absolute -bottom-40 -right-40 w-[600px] h-[600px] bg-gradient-to-tl from-blue-500 via-purple-500 to-transparent rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [90, 0, 90],
          }}
          transition={{
            duration: 35,
            repeat: Infinity,
            ease: "linear"
          }}
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 text-center max-w-7xl px-6">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <span className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium tracking-wide border border-white/30 shadow-lg shadow-purple-500/20 mt-10">
            <Sparkles className="w-4 h-4 text-yellow-300" />
            Welcome to AlokGautamKPVastu
            <Sparkles className="w-4 h-4 text-yellow-300" />
          </span>
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6"
          style={{ fontFamily: 'Poppins, sans-serif' }}
        >
          <span className="block mb-4 drop-shadow-2xl">
         
          </span>
          <motion.span 
            className="block bg-gradient-to-r from-yellow-200 via-purple-200 to-pink-200 bg-clip-text text-transparent"
            animate={{
              backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "linear"
            }}
            style={{
              backgroundSize: '200% 200%'
            }}
          >
              Transforming Lives Through KP Vastu
          </motion.span>
          <span className="block mt-4 text-4xl md:text-5xl lg:text-6xl drop-shadow-2xl">
            & Energy Balance
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="text-xl md:text-2xl text-purple-100 mt-8 max-w-3xl mx-auto leading-relaxed drop-shadow-lg"
          style={{ fontFamily: 'Inter, sans-serif' }}
        >
          Harness the power of ancient Vastu wisdom combined with 
          <span className="text-yellow-300 font-semibold"> Krishnamurti Paddhati </span>
          for prosperity, peace, and positive transformation.
        </motion.p>

        {/* Animated Icons */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-12 flex justify-center items-center gap-8"
        >
          <motion.div
            animate={{ 
              rotate: [0, 360],
              scale: [1, 1.2, 1]
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="relative"
          >
            <Sparkles className="text-yellow-300 w-10 h-10" />
            <motion.div
              className="absolute inset-0 blur-xl bg-yellow-300/50 rounded-full"
              animate={{ scale: [1, 1.5, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </motion.div>
          
          <motion.div
            animate={{ 
              y: [0, -15, 0],
              rotate: [0, 180, 360]
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="relative"
          >
            <Star className="text-purple-200 w-10 h-10" />
            <motion.div
              className="absolute inset-0 blur-xl bg-purple-200/50 rounded-full"
              animate={{ scale: [1, 1.5, 1] }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
            />
          </motion.div>
          
          <motion.div
            animate={{ 
              rotate: [0, -360],
              scale: [1, 1.3, 1]
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "linear"
            }}
            className="relative"
          >
            <Compass className="text-blue-300 w-10 h-10" />
            <motion.div
              className="absolute inset-0 blur-xl bg-blue-300/50 rounded-full"
              animate={{ scale: [1, 1.5, 1] }}
              transition={{ duration: 2, repeat: Infinity, delay: 1 }}
            />
          </motion.div>

          <motion.div
            animate={{ 
              scale: [1, 1.2, 1],
              opacity: [0.7, 1, 0.7]
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="relative"
          >
            <Moon className="text-pink-300 w-10 h-10" />
            <motion.div
              className="absolute inset-0 blur-xl bg-pink-300/50 rounded-full"
              animate={{ scale: [1, 1.5, 1] }}
              transition={{ duration: 2, repeat: Infinity, delay: 1.5 }}
            />
          </motion.div>

          <motion.div
            animate={{ 
              rotate: [0, 180, 0],
              scale: [1, 1.1, 1]
            }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="relative"
          >
            <Zap className="text-yellow-400 w-10 h-10" />
            <motion.div
              className="absolute inset-0 blur-xl bg-yellow-400/50 rounded-full"
              animate={{ scale: [1, 1.5, 1] }}
              transition={{ duration: 2, repeat: Infinity, delay: 2 }}
            />
          </motion.div>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="mt-12 flex flex-col sm:flex-row gap-6 justify-center items-center"
        >
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: "0 20px 60px rgba(255, 255, 255, 0.3)" }}
            whileTap={{ scale: 0.95 }}
            className="px-10 py-4 bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-500 text-white text-lg font-semibold rounded-full shadow-2xl hover:shadow-pink-500/50 transition-all relative overflow-hidden group"
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-purple-500 via-pink-500 to-yellow-400"
              animate={{ x: ['-100%', '100%'] }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            />
            <span className="relative z-10 flex items-center gap-2">
              <Sparkles className="w-5 h-5" />
              Book Consultation
              <motion.span
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                →
              </motion.span>
            </span>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-10 py-4 bg-white/10 backdrop-blur-md border-2 border-white/30 text-white text-lg font-semibold rounded-full hover:bg-white/20 transition-all"
          >
            Learn More
          </motion.button>
        </motion.div>

        {/* Trust Badge */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="mt-16 flex items-center justify-center gap-2 text-purple-200"
        >
          <Star className="w-5 h-5 text-yellow-300 fill-yellow-300" />
          <span className="text-sm">Trusted by 5000+ satisfied clients worldwide</span>
          <Star className="w-5 h-5 text-yellow-300 fill-yellow-300" />
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2 backdrop-blur-sm">
          <motion.div 
            className="w-1 h-3 bg-white rounded-full"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;