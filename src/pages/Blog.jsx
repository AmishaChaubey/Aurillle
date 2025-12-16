import React, { useState, useEffect } from "react";
import {
  Star,
  Award,
  Users,
  TrendingUp,
  Heart,
  Shield,
  Sparkles,
  Target,
  Eye,
  Zap,
  CheckCircle,
  Globe,
  Clock,
} from "lucide-react";
import CTA from "./Cta";
//import CircularSection from './circle';

export default function AboutPage() {
  const [isVisible, setIsVisible] = useState(false);
  const [counts, setCounts] = useState({
    clients: 0,
    experience: 0,
    accuracy: 0,
    consultations: 0,
  });
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    setIsVisible(true);

    const duration = 2000;
    const steps = 60;
    const interval = duration / steps;

    const targets = {
      clients: 5000,
      experience: 23,
      accuracy: 98,
      consultations: 10000,
    };
    let step = 0;

    const timer = setInterval(() => {
      step++;
      setCounts({
        clients: Math.floor((targets.clients / steps) * step),
        experience: Math.floor((targets.experience / steps) * step),
        accuracy: Math.floor((targets.accuracy / steps) * step),
        consultations: Math.floor((targets.consultations / steps) * step),
      });

      if (step >= steps) clearInterval(timer);
    }, interval);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden bg-black">
      {/* Background Image - Replaced video with image */}
      <div className="fixed inset-0 w-full h-full z-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url(/background.png)", 
          }}
        />
        <div className="absolute inset-0 bg-black/20"></div>
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Banner Section */}
<section className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 py-12 sm:py-16 md:py-20 overflow-hidden">
  {/* Fixed Background Image - Responsive */}
  <div className="absolute inset-0 z-0">
    <div
      className="absolute inset-0 bg-no-repeat bg-center"
      style={{
        backgroundImage: "url(/b.png)",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    />
    {/* Overlay for better text visibility */}
    <div className="absolute inset-0 bg-gradient-to-b from-black-900/70 via-black-900/50 to-black-900/30" />
  </div>

  <div className="max-w-4xl md:max-w-5xl lg:max-w-7xl mx-auto w-full relative z-10">
    <div
      className={`transform transition-all duration-1000 text-center ${
        isVisible
          ? "translate-y-0 opacity-100"
          : "translate-y-20 opacity-0"
      }`}
    >
      <div className="inline-block mb-4 sm:mb-6">
        <div className="bg-pink-500/10 backdrop-blur-xl rounded-full px-4 sm:px-6 md:px-8 py-2 sm:py-3 border border-pink-500/40">
          <span className="text-pink-200 font-semibold text-sm sm:text-base md:text-lg">
            ✨ Divine Guidance & Cosmic Wisdom
          </span>
        </div>
      </div>
      
      <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 text-white font-serif">
        AlokGautamKPVastu
      </h1>
      
      <p className="text-lg sm:text-xl md:text-2xl text-white max-w-2xl md:max-w-3xl mx-auto mb-6 sm:mb-8">
        Illuminating Paths Through Ancient Vedic Wisdom & Modern Insights
      </p>
      
      <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 md:gap-6 justify-center items-center">
        <button className="bg-pink-500/10 backdrop-blur-xl rounded-lg sm:rounded-xl px-4 sm:px-6 py-2 sm:py-2.5 w-auto max-w-xs hover:bg-pink-500/20 transition-all">
          <span className="text-pink-200 font-semibold text-sm sm:text-base">
            Get Consultation
          </span>
        </button>

        <button className="bg-white/10 backdrop-blur-xl text-white px-4 sm:px-6 py-2 sm:py-2.5 rounded-lg sm:rounded-xl font-semibold hover:bg-white/20 transition-all w-auto max-w-xs">
          <span className="text-sm sm:text-base">Learn More</span>
        </button>
      </div>
    </div>
  </div>
</section>

        {/* About Section */}
<section className="py-12 sm:py-16 md:py-20 lg:py-24 px-4 sm:px-6 md:px-8 lg:px-12">
  <div className="max-w-7xl mx-auto">
    <div className="text-center mb-12 sm:mb-14 md:mb-16">
      <div className="inline-block bg-purple-500/10 backdrop-blur-xl text-purple-300 px-4 sm:px-5 md:px-6 py-1.5 sm:py-2 rounded-full font-semibold mb-3 sm:mb-4 border border-purple-500/30">
        <span className="text-sm sm:text-base">About Us</span>
      </div>
      <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-3 sm:mb-4 font-serif">
        Know Your Astrologer
      </h2>
      <div className="w-16 sm:w-20 md:w-24 h-0.5 sm:h-1 bg-purple-500 mx-auto"></div>
    </div>

    <div className="grid md:grid-cols-2 gap-8 md:gap-10 lg:gap-12 items-stretch">
      {/* Left Side - Content (First on all screens) */}
      <div
        className={`transform transition-all duration-1000 delay-200 order-1 md:order-1 ${
          isVisible
            ? "translate-x-0 opacity-100"
            : "-translate-x-20 opacity-0"
        }`}
      >
        <div className="bg-white/5 backdrop-blur-xl rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-10 border border-purple-500/20 h-full flex flex-col">
          <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-white mb-4 sm:mb-6 font-serif leading-tight">
            Master of K.P Astrology' & 'Modern Vaastu
          </h2>
          
          <div className="space-y-3 sm:space-y-4 md:space-y-5">
            <p className="text-gray-300 text-sm sm:text-base md:text-lg leading-relaxed">
              Alok Gautam is a distinguished expert in{" "}
              <strong className="text-purple-300">K.P. Astrology</strong> and{" "}
              <strong className="text-purple-300">Modern Vaastu</strong> with over 23 years of
              professional experience. He is known for his precise,
              scientific, and non-invasive methods that create harmony and
              positive transformation.
            </p>

            <p className="text-gray-300 text-sm sm:text-base md:text-lg leading-relaxed">
              Since 2002, he has been teaching Basic and Advanced courses
              through online classes for Indian and overseas students and
              conducting webinars and workshops worldwide.
            </p>

            <p className="text-gray-300 text-sm sm:text-base md:text-lg leading-relaxed">
              With 30+ years of senior leadership experience in the
              pharmaceutical industry as a former{" "}
              <strong className="text-purple-300">Senior Vice President</strong> and a{" "}
              <strong className="text-purple-300">B.Sc. Honours</strong> graduate, he combines
              analytical expertise with spiritual wisdom to offer
              effective astrology and vaastu solutions without demolition.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mt-6 sm:mt-8">
            <div className="bg-purple-500/10 backdrop-blur-sm rounded-xl p-4 sm:p-5 border border-purple-500/30 hover:bg-purple-500/20 transition-all">
              <Award className="w-8 h-8 sm:w-10 sm:h-10 text-purple-400 mb-2 sm:mb-3" />
              <p className="text-white font-bold text-base sm:text-lg">
                Certified Expert
              </p>
              <p className="text-purple-200 text-xs sm:text-sm">KP Astrology</p>
            </div>
            <div className="bg-purple-500/10 backdrop-blur-sm rounded-xl p-4 sm:p-5 border border-purple-500/30 hover:bg-purple-500/20 transition-all">
              <Sparkles className="w-8 h-8 sm:w-10 sm:h-10 text-purple-400 mb-2 sm:mb-3" />
              <p className="text-white font-bold text-base sm:text-lg">23+ Years</p>
              <p className="text-purple-200 text-xs sm:text-sm">Experience</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Image (Second on all screens) */}
      <div
        className={`transform transition-all duration-1000 delay-400 order-2 md:order-2 ${
          isVisible
            ? "translate-x-0 opacity-100"
            : "translate-x-20 opacity-0"
        }`}
      >
        <div className="relative group h-full min-h-[350px] sm:min-h-[400px] md:min-h-[450px] lg:min-h-[500px]">
          <div className="absolute inset-0 bg-purple-600/30 rounded-2xl sm:rounded-3xl blur-2xl sm:blur-3xl opacity-60 group-hover:opacity-80 transition-opacity"></div>
          <div className="relative bg-white/10 backdrop-blur-xl rounded-2xl sm:rounded-3xl p-1.5 sm:p-2 border border-purple-500/30 h-full flex items-center">
            <img
              src="/profile.jpg"
              alt="Alok Gautam"
              className="w-full h-full object-cover rounded-xl sm:rounded-2xl"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

        {/* Stats Section */}
<section className="py-12 sm:py-16 lg:py-20 px-4">
  <div className="max-w-7xl mx-auto">
    <div className="text-center mb-8 sm:mb-10 lg:mb-12">
      <h2 className="sm:text-2xl   text-4xl md:text-5xl font-bold text-white mb-4 font-serif">
        Our Achievements
      </h2>
      <div className="w-20 sm:w-24 h-1 bg-purple-500 mx-auto"></div>
    </div>
    
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
      {[
        {
          icon: Users,
          label: "Happy Clients",
          value: counts.clients,
          suffix: "+",
        },
        {
          icon: Award,
          label: "Years Experience",
          value: counts.experience,
          suffix: "+",
        },
        {
          icon: TrendingUp,
          label: "Accuracy Rate",
          value: counts.accuracy,
          suffix: "%",
        },
        {
          icon: Star,
          label: "Consultations",
          value: counts.consultations,
          suffix: "+",
        },
      ].map((stat, index) => (
        <div
          key={index}
          className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-2xl p-4 sm:p-6 lg:p-8 border border-purple-500/20 hover:bg-purple-500/10 transition-all duration-500 hover:scale-105 hover:border-purple-500/50 hover:shadow-xl hover:shadow-purple-500/20 group flex flex-col items-center justify-center text-center"
          style={{
            animationDelay: `${index * 100}ms`,
            animation: 'fadeInUp 0.6s ease-out forwards',
            opacity: 0,
            minHeight: '200px'
          }}
        >
          <div className="flex items-center justify-center mb-3 sm:mb-4">
            <stat.icon className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 text-purple-400" />
          </div>
          <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-2">
            <span className="inline-block transform transition-transform duration-300 group-hover:scale-110">
              {stat.value}
              {stat.suffix}
            </span>
          </h3>
          <p className="text-purple-200 text-sm sm:text-base">{stat.label}</p>
        </div>
      ))}
    </div>
  </div>
  
  <style jsx>{`
    @keyframes fadeInUp {
      from {
        opacity: 0;
        transform: translateY(30px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
  `}</style>
</section>

        {/* Why Choose Us */}
   <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6">
  <div className="max-w-7xl mx-auto">
    <div className="text-center mb-10 sm:mb-12 md:mb-16">
      <div className="inline-block bg-purple-500/10 backdrop-blur-xl text-purple-300 px-4 sm:px-6 py-1.5 sm:py-2 rounded-full font-semibold mb-3 sm:mb-4 border border-purple-500/30 text-sm sm:text-base">
        Why Choose Us
      </div>
      <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-3 sm:mb-4 font-serif">
        What Makes Us Different
      </h2>
      <p className="text-purple-200 text-base sm:text-lg md:text-xl max-w-3xl mx-auto px-2">
        Experience authentic Vedic guidance backed by years of expertise
      </p>
    </div>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
      {[
        {
          icon: Heart,
          title: "Personalized Approach",
          description:
            "Every consultation is tailored to your unique birth chart and life circumstances for precise guidance.",
          features: [
            "Custom Birth Chart Analysis",
            "Individual Life Reading",
            "Personal Remedy Solutions",
            "One-on-One Guidance",
          ],
        },
        {
          icon: Shield,
          title: "Proven Accuracy",
          description:
            "KP system predictions known for remarkable accuracy with thousands of satisfied clients worldwide.",
          features: [
            "KP System Expertise",
            "98% Prediction Accuracy",
            "Verified Client Results",
            "Time-Tested Methods",
          ],
        },
        {
          icon: Sparkles,
          title: "Holistic Solutions",
          description:
            "Comprehensive solutions combining astrology with Vastu for all life aspects and challenges.",
          features: [
            "Astrology + Vastu Combo",
            "Complete Life Guidance",
            "Health & Wealth Focus",
            "Relationship Harmony",
          ],
        },
      ].map((item, index) => (
        <div
          key={index}
          className="bg-white/10 backdrop-blur-xl rounded-2xl sm:rounded-3xl p-5 sm:p-6 md:p-8 border border-purple-500/20 hover:bg-purple-500/10 transition-all duration-300 hover:border-purple-500/50 focus:outline-none focus:ring-2 focus:ring-purple-500/50"
        >
          <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-xl sm:rounded-2xl bg-purple-500/20 flex items-center justify-center mb-4 sm:mb-6 border border-purple-500/30">
            <item.icon className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-purple-400" />
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4">
            {item.title}
          </h3>
          <p className="text-gray-300 leading-relaxed mb-4 sm:mb-6 text-sm sm:text-base">
            {item.description}
          </p>
          <ul className="space-y-2 sm:space-y-3">
            {item.features.map((feature, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2 sm:gap-3 text-purple-200 text-sm sm:text-base"
              >
                <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-purple-400 mt-0.5 flex-shrink-0" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </div>
</section>

        <CTA/>

        {/* Mission & Vision */}
<section className="py-10 sm:py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-purple-900/20 to-purple-900/20">
  <div className="max-w-7xl mx-auto">
    
    {/* Heading */}
    <div className="text-center mb-8 md:mb-10">
      <div className="inline-block bg-purple-500/10 backdrop-blur-xl text-purple-300 px-4 py-1 rounded-full font-semibold mb-2 border border-purple-500/30 text-xs sm:text-sm">
        Our Core Values
      </div>
      <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-2 font-serif">
        Mission & Vision
      </h2>
      <div className="w-14 sm:w-16 h-1 bg-purple-500 mx-auto"></div>
    </div>

    {/* Main Grid */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
      
      {/* Image */}
      <div className="relative rounded-xl overflow-hidden shadow-lg">
        <img
          src="/img2.png"
          alt="Mission & Vision"
          className="w-full h-[220px] sm:h-[280px] md:h-[350px] object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-purple-900/80 via-purple-900/40 to-transparent"></div>
        <div className="absolute bottom-0 left-0 p-4">
          <h3 className="text-lg sm:text-xl font-bold text-white mb-1">
            Guiding Your Journey
          </h3>
          <p className="text-gray-200 text-sm">
            Ancient wisdom for modern life
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col gap-4">
        
        {/* Mission & Vision */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          
          {/* Mission */}
          <div className="bg-white/10 backdrop-blur-xl rounded-lg p-4 border border-purple-500/20 hover:bg-purple-500/10 transition-all shadow-lg">
            <div className="w-9 h-9 rounded-lg bg-purple-500/20 flex items-center justify-center mb-2 border border-purple-500/30">
              <Target className="w-4 h-4 text-purple-400" />
            </div>
            <h3 className="text-base font-bold text-white mb-1">
              Our Mission
            </h3>
            <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
              Empowering individuals with authentic Vedic wisdom and precise astrological guidance for clarity and confident life decisions.
            </p>
          </div>

          {/* Vision */}
          <div className="bg-white/10 backdrop-blur-xl rounded-lg p-4 border border-purple-500/20 hover:bg-purple-500/10 transition-all shadow-lg">
            <div className="w-9 h-9 rounded-lg bg-purple-500/20 flex items-center justify-center mb-2 border border-purple-500/30">
              <Eye className="w-4 h-4 text-purple-400" />
            </div>
            <h3 className="text-base font-bold text-white mb-1">
              Our Vision
            </h3>
            <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
              A globally trusted name in KP Astrology and Vastu, known for accurate and authentic guidance.
            </p>
          </div>
        </div>

        {/* Values */}
        <div className="bg-white/10 backdrop-blur-xl rounded-lg p-4 border border-purple-500/20 hover:bg-purple-500/10 transition-all shadow-lg">
          <div className="flex gap-3">
            <div className="w-9 h-9 rounded-lg bg-purple-500/20 flex items-center justify-center border border-purple-500/30 flex-shrink-0">
              <svg
                className="w-4 h-4 text-purple-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13"
                />
              </svg>
            </div>
            <div>
              <h3 className="text-lg font-bold text-white mb-1">
                Our Values
              </h3>
              <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                Bridging ancient wisdom with modern living, we make astrology and Vastu practical and relevant—offering clear guidance that brings balance, confidence, and harmony in life.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  </div>
</section>


        <div className="h-20"></div>
      </div>
    </div>
  );
}