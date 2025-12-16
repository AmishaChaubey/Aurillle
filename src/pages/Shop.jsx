import React, { useState, useEffect } from "react";
import {
  Phone,
  Mail,
  MapPin,
  Send,
  User,
  MessageSquare,
  PhoneCall,
  ChevronDown,
  Clock,
  Star,
  Calendar,
  Award,
  Home,
  Sparkles,
} from "lucide-react";

export default function ContactPage() {
  const [openFaq, setOpenFaq] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [offsetY, setOffsetY] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);

    const handleScroll = () => setOffsetY(window.scrollY * 0.5);
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const contactInfo = [
    {
      icon: Phone,
      title: "Consultation",
      detail: "+91 9958138641",
    },
    {
      icon: Mail,
      title: "Email",
      detail: "Kpstudioandphotoframing@gmail.com",
    },
    {
      icon: MapPin,
      title: "Location",  
      detail: "Gate No - 4, Parmukh Market, Shop-3, Bisrakh Rd",
    },
  ];

  const faqs = [
    {
      question: "What is KP Astrology?",
      answer:
        "KP (Krishnamurti Paddhati) Astrology uses precise calculations and sub-lords for highly accurate predictions with specific timing of events.",
    },
    {
      question: "How can Modern Vastu help without structural changes?",
      answer:
        "Modern Vastu focuses on energy balancing through simple remedies like color therapy, mirror placement, and furniture rearrangement.",
    },
    {
      question: "What information is needed for KP Astrology reading?",
      answer:
        "For precise KP predictions, we require your exact date of birth, time of birth (to the minute), and place of birth.",
    },
    {
      question: "Can Vastu remedies help resolve financial issues?",
      answer:
        "Yes, Modern Vastu addresses energy imbalances that may be blocking financial growth through simple remedies.",
    },
    {
      question: "How often should one consult for astrology guidance?",
      answer:
        "An annual consultation is recommended for general guidance, with additional sessions for specific issues as needed.",
    },
    {
      question: "Do you provide remedies for relationship problems?",
      answer:
        "Both KP Astrology and Vastu offer solutions for relationship harmony through compatibility analysis and space corrections.",
    },
    {
      question: "Are online consultations as effective as in-person sessions?",
      answer:
        "Yes, online consultations are equally effective with detailed video/phone consultations and personalized remedies.",
    },
    {
      question: "What is the duration of a consultation session?",
      answer:
        "A standard consultation lasts 45-60 minutes, including analysis, predictions, and personalized remedies.",
    },
  ];

  const handleInputChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        "https://.in/backend/send-mail.php",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: formData.name,
            phone: formData.phone,
            email: formData.email,
            subject: formData.subject,
            message: formData.message,
          }),
        }
      );

      const data = await response.json();
      console.log("API Response:", data);

      if (data.success) {
        alert("Message sent successfully!");

        setFormData({
          name: "",
          email: "",
          phone: "",
          subject: "",
          message: "",
        });
      } else {
        alert("Failed: " + data.message);
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Something went wrong. Try again.");
    }
  };

  // Toggle FAQ function
  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-[#3b1c59] text-white mt-15">
      {/* Background Image */}
      <div
        className="fixed inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/background.png')",
        }}
      ></div>

      {/* Hero Section with Image */}
      <div className="relative text-white overflow-hidden h-[60vh] md:h-[65vh] flex items-center justify-center">
        <div
          className="absolute inset-0 bg-cover bg-center animate-zoom"
          style={{
            backgroundImage: "url('/banner1.jfif')",
            transform: `translateY(${offsetY}px)`,
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#3b1c59]/20 to-[#3b1c59]"></div>

        <div className="relative text-center z-10 max-w-6xl px-4 sm:px-6">
          <div className="mb-4">
            <span className="inline-flex items-center bg-white/20 backdrop-blur-md rounded-full px-4 sm:px-6 py-2 text-xs sm:text-sm font-semibold">
              <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 mr-2" />
              KP Astrology & Modern Vastu Expert
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 font-serif text-white drop-shadow-lg">
            Connect for Cosmic Guidance
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-white/90 max-w-2xl mx-auto px-4">
            Unlock the secrets of your destiny with precise KP Astrology and harmonize your space with Modern Vastu solutions
          </p>
        </div>

        <style>{`
          @keyframes zoom {
            0% { transform: scale(1); }
            50% { transform: scale(1.05); }
            100% { transform: scale(1); }
          }
          .animate-zoom { animation: zoom 15s infinite ease-in-out; }
        `}</style>
      </div>

      {/* Info Cards Overlapping Banner */}
      <div className="relative -mt-10 sm:-mt-2 z-20 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
            {contactInfo.map((info, index) => {
              const Icon = info.icon;
              return (
                <div
                  key={index}
                  className="backdrop-blur-md bg-white/10 border border-white/20 rounded-xl sm:rounded-2xl p-4 sm:p-6 transition-all duration-700 hover:scale-105 hover:shadow-xl hover:bg-white/20"
                >
                  <div className="flex flex-col items-center text-center">
                    <div className="inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 bg-white/20 backdrop-blur-sm rounded-full mb-3 sm:mb-4 border border-white/30">
                      <Icon className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                    </div>
                    <h3 className="font-bold text-white text-sm sm:text-base mb-1">
                      {info.title}
                    </h3>
                    <p className="text-xs sm:text-sm font-semibold text-white/90 text-center">
                      {info.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Get in Touch Info + Form Section */}
      <div className="relative py-10 sm:py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Left Side - Get in Touch Information */}
          <div className="space-y-6 sm:space-y-8">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold mb-3 sm:mb-6 text-white">
                Get in Touch
              </h2>
              <p className="text-white/80 mb-6 text-sm sm:text-base">
                Discover the path to harmony and success through ancient wisdom adapted for modern life.
              </p>
            </div>

            {/* Consultation Types */}
            <div className="space-y-4 sm:space-y-6">
              <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-xl sm:rounded-2xl p-4 sm:p-6">
                <div className="flex items-start space-x-3 sm:space-x-4">
                  <div className="bg-white/20 rounded-full p-2 sm:p-3 flex-shrink-0">
                    <Calendar className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white mb-1 sm:mb-2 text-sm sm:text-base">KP Astrology</h3>
                    <p className="text-white/70 text-xs sm:text-sm">
                      Get precise predictions about your career, relationships, health, and finances.
                    </p>
                  </div>
                </div>
              </div>

              <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-xl sm:rounded-2xl p-4 sm:p-6">
                <div className="flex items-start space-x-3 sm:space-x-4">
                  <div className="bg-white/20 rounded-full p-2 sm:p-3 flex-shrink-0">
                    <Home className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white mb-1 sm:mb-2 text-sm sm:text-base">Modern Vastu</h3>
                    <p className="text-white/70 text-xs sm:text-sm">
                      Transform your living and working spaces without demolition using practical remedies.
                    </p>
                  </div>
                </div>
              </div>

              <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-xl sm:rounded-2xl p-4 sm:p-6">
                <div className="flex items-start space-x-3 sm:space-x-4">
                  <div className="bg-white/20 rounded-full p-2 sm:p-3 flex-shrink-0">
                    <Award className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white mb-1 sm:mb-2 text-sm sm:text-base">Combined Services</h3>
                    <p className="text-white/70 text-xs sm:text-sm">
                      Experience integrated astrological and Vastu guidance for comprehensive solutions.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Working Hours */}
            <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-xl sm:rounded-2xl p-4 sm:p-6">
              <h3 className="font-bold text-white mb-3 sm:mb-4 flex items-center text-sm sm:text-base">
                <Clock className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                Working Hours
              </h3>
              <div className="space-y-1 sm:space-y-2 text-white/80 text-xs sm:text-sm">
                <div className="flex justify-between">
                  <span>Mon - Sat</span>
                  <span>9:00 AM - 8:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday</span>
                  <span>10:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Emergency</span>
                  <span>Available 24/7</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Form */}
          <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-xl sm:rounded-2xl p-6 sm:p-8">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6 text-white">
              Book Your Consultation
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-2 text-white">
                    Full Name
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-white/50" />
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full pl-9 sm:pl-10 pr-4 py-2 sm:py-3 bg-white/10 backdrop-blur-md text-white border border-white/30 rounded-lg focus:ring-2 focus:ring-white/50 focus:border-transparent placeholder-white/50 outline-none transition-all text-sm"
                      placeholder="Your name"
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2 text-white">
                    Email
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-white/50" />
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full pl-9 sm:pl-10 pr-4 py-2 sm:py-3 bg-white/10 backdrop-blur-md text-white border border-white/30 rounded-lg focus:ring-2 focus:ring-white/50 focus:border-transparent placeholder-white/50 outline-none transition-all text-sm"
                      placeholder="Your email"
                      required
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2 text-white">
                  Phone Number
                </label>
                <div className="relative">
                  <PhoneCall className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-white/50" />
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full pl-9 sm:pl-10 pr-4 py-2 sm:py-3 bg-white/10 backdrop-blur-md text-white border border-white/30 rounded-lg focus:ring-2 focus:ring-white/50 focus:border-transparent placeholder-white/50 outline-none transition-all text-sm"
                    placeholder="Your phone number"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2 text-white">
                  Service Type
                </label>
                <div className="relative">
                  <MessageSquare className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-white/50" />
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    className="w-full pl-9 sm:pl-10 pr-4 py-2 sm:py-3 bg-white/10 backdrop-blur-md text-white border border-white/30 rounded-lg focus:ring-2 focus:ring-white/50 focus:border-transparent outline-none transition-all appearance-none text-sm"
                    required
                  >
                    <option value="" className="bg-[#3b1c59]">Select a service</option>
                    <option value="KP Astrology" className="bg-[#3b1c59]">KP Astrology</option>
                    <option value="Modern Vastu" className="bg-[#3b1c59]">Modern Vastu</option>
                    <option value="Combined Services" className="bg-[#3b1c59]">Combined Services</option>
                    <option value="Other" className="bg-[#3b1c59]">Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2 text-white">
                  Your Query
                </label>
                <div className="relative">
                  <MessageSquare className="absolute left-3 top-3 w-4 h-4 sm:w-5 sm:h-5 text-white/50" />
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows="3"
                    className="w-full pl-9 sm:pl-10 pr-4 py-2 sm:py-3 bg-white/10 backdrop-blur-md text-white border border-white/30 rounded-lg focus:ring-2 focus:ring-white/50 placeholder-white/50 outline-none transition-all text-sm"
                    placeholder="Describe your concerns..."
                    required
                  ></textarea>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-white text-[#3b1c59] py-2 sm:py-3 px-6 rounded-lg font-semibold hover:bg-gray-100 transition-all transform hover:scale-[1.03] flex items-center justify-center gap-2 shadow-lg text-sm sm:text-base"
              >
                <Send className="w-4 h-4 sm:w-5 sm:h-5" /> Book Consultation
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* FAQ + Map Section */}
    <div className="relative py-10 sm:py-12 lg:py-16">
  <div className="max-w-7xl mx-auto px-4 sm:px-6">
    <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 h-full">
      {/* FAQ Section */}
      <div className="flex flex-col h-full">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-3 sm:mb-4 text-white">
            Frequently Asked Questions
          </h2>
          <div className="w-20 sm:w-24 h-1 bg-white mx-auto rounded-full"></div>
        </div>

        <div className="flex-grow backdrop-blur-md bg-white/10 border border-white/20 rounded-xl sm:rounded-2xl overflow-hidden">
          <div className="h-full overflow-y-auto">
            <div className="space-y-3 sm:space-y-4 p-4 sm:p-6">
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className={`backdrop-blur-md bg-white/10 border border-white/20 rounded-xl sm:rounded-2xl overflow-hidden transition-all duration-500 hover:bg-white/20 ${
                    openFaq === index ? 'ring-2 ring-white/30' : ''
                  }`}
                >
                  <button
                    className="w-full p-4 sm:p-6 flex justify-between items-center text-left group"
                    onClick={() => toggleFaq(index)}
                  >
                    <h3 className="font-semibold text-white pr-4 group-hover:text-white/90 transition-colors text-sm sm:text-base">
                      {faq.question}
                    </h3>
                    <ChevronDown
                      className={`w-4 h-4 sm:w-5 sm:h-5 text-white transition-all duration-300 flex-shrink-0 ${
                        openFaq === index ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <div
                    className={`transition-all duration-300 ease-in-out ${
                      openFaq === index
                        ? "max-h-96 opacity-100 px-4 sm:px-6 pb-4 sm:pb-6"
                        : "max-h-0 opacity-0 overflow-hidden"
                    }`}
                  >
                    <p className="text-white/80 leading-relaxed text-sm sm:text-base">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Map Section */}
      <div className="flex flex-col h-full">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-3 sm:mb-4 text-white">
            Visit Our Center
          </h2>
          <div className="w-20 sm:w-24 h-1 bg-white mx-auto rounded-full"></div>
        </div>

        <div className="flex-grow backdrop-blur-md bg-white/10 border border-white/20 rounded-xl sm:rounded-2xl overflow-hidden">
          <iframe
            title="Office Map"
            className="w-full h-full"
            src="https://www.google.com/maps/embed?pb=!1m23!1m12!1m3!1d529153.2451992526!2d77.32019303488845!3d28.493852918194584!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m8!3e6!4m0!4m5!1s0x390cefeb1c19ffad%3A0xf989fc42fb6f281!2sGate%20No%20-%204%2C%20Parmukh%20Market%2C%20Shop-3%2C%20Bisrakh%20Rd%2C%20opposite%20STELLAR%20JEEVAN%2C%20Greater%20Noida%2C%20Uttar%20Pradesh%20201306!3m2!1d28.565932399999998!2d77.4483253!5e0!3m2!1sen!2sin!4v1764148183184!5m2!1sen!2sin"
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </div>
  </div>
</div>

  
    </div>
  );
}