import React, { useState } from 'react';
import { Award, Star, Sparkles, Shield, CheckCircle, Calendar, Eye, TrendingUp, Clock, Users, BookOpen, Trophy, Quote, ArrowRight, PlayCircle, Zap, Globe, Heart, Target, Lightbulb, Book, MessageSquare, ThumbsUp } from 'lucide-react';

export default function CertificatesPage() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [hoveredCard, setHoveredCard] = useState(null);
  const [activeTab, setActiveTab] = useState('certifications');
  const [activeJourneyTab, setActiveJourneyTab] = useState('education');

  // Replace these URLs with your actual certificate and achievement images
  const mainCertificate = {
    url: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&h=600&fit=crop",
    title: "Professional Astrology Certification",
    issuedBy: "International Astrology Association",
    year: "2023",
    description: "Comprehensive certification in Vedic and Western astrology systems, covering planetary transits, birth chart analysis, and predictive techniques.",
    highlights: [
      "Advanced Birth Chart Reading",
      "Planetary Transit Analysis",
      "Predictive Astrology Techniques",
      "Remedial Measures & Solutions"
    ]
  };

  const achievements = [
    {
      url: "https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?w=400&h=300&fit=crop",
      title: "Excellence in Vedic Astrology",
      year: "2023",
      issuedBy: "Vedic Academy",
      category: "Vedic"
    },
    {
      url: "https://images.unsplash.com/photo-1591085686350-798c0f9faa7f?w=400&h=300&fit=crop",
      title: "Advanced Horoscope Analysis",
      year: "2022",
      issuedBy: "Astrology Institute",
      category: "Western"
    },
    {
      url: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=300&fit=crop",
      title: "Numerology Specialist",
      year: "2022",
      issuedBy: "Numerology Council",
      category: "Numerology"
    },
    {
      url: "https://images.unsplash.com/photo-1609096458733-95b38583ac4e?w=400&h=300&fit=crop",
      title: "Tarot Reading Master",
      year: "2021",
      issuedBy: "Tarot Association",
      category: "Tarot"
    },
    {
      url: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop",
      title: "Planetary Transit Analysis",
      year: "2021",
      issuedBy: "Celestial Studies",
      category: "Vedic"
    },
    {
      url: "https://images.unsplash.com/photo-1532153955177-f59af40d6472?w=400&h=300&fit=crop",
      title: "Birth Chart Specialist",
      year: "2020",
      issuedBy: "Astrological Society",
      category: "Western"
    }
  ];

  const stats = [
    { icon: Trophy, value: "15+", label: "Certifications" },
    { icon: Users, value: "2000+", label: "Satisfied Clients" },
    { icon: Clock, value: "10+", label: "Years Experience" },
    { icon: BookOpen, value: "50+", label: "Courses Completed" }
  ];

  const testimonials = [
    {
      name: "Priya Sharma",
      role: "Client",
      content: "The astrological guidance provided was incredibly accurate and helped me navigate a difficult career decision. The expertise demonstrated through these certifications truly shows in the consultations.",
      rating: 5
    },
    {
      name: "Michael Chen",
      role: "Colleague",
      content: "I've witnessed the dedication to mastering various astrological systems firsthand. The depth of knowledge is truly impressive and has been validated by numerous prestigious certifications.",
      rating: 5
    },
    {
      name: "Sarah Williams",
      role: "Client",
      content: "The birth chart reading was incredibly detailed and insightful. It's clear that years of study and practice have gone into developing this level of expertise.",
      rating: 5
    }
  ];

  const journeyData = {
    education: [
      { year: "2010", title: "Introduction to Astrology", institution: "Basic Astrology Institute", description: "First steps into the world of astrology, learning fundamental concepts" },
      { year: "2013", title: "Advanced Vedic Studies", institution: "Vedic Academy", description: "Deep dive into ancient Vedic astrology techniques and principles" },
      { year: "2016", title: "Western Astrology Mastery", institution: "Astrology Institute", description: "Comprehensive study of Western astrological systems and applications" },
      { year: "2020", title: "Specialization in Predictive Techniques", institution: "International Astrology Association", description: "Advanced certification in predictive astrology and remedial measures" }
    ],
    practice: [
      { year: "2011", title: "First Professional Consultation", institution: "Private Practice", description: "Began offering professional astrological guidance to clients" },
      { year: "2014", title: "Workshop Facilitator", institution: "Astrology Community Center", description: "Started conducting workshops on basic astrology concepts" },
      { year: "2017", title: "Columnist for Astrology Magazine", institution: "Celestial Insights Magazine", description: "Regular contributor writing about planetary influences and predictions" },
      { year: "2021", title: "International Conference Speaker", institution: "World Astrology Congress", description: "Presented research on cross-cultural astrological systems" }
    ],
    recognition: [
      { year: "2015", title: "Excellence in Horoscope Analysis", institution: "Astrological Society", description: "Awarded for outstanding accuracy in predictive readings" },
      { year: "2018", title: "Best Astrology Blog", institution: "Digital Astrology Awards", description: "Recognized for quality educational content about astrology" },
      { year: "2019", title: "Featured in Documentary", institution: "Mystic Sciences Productions", description: "Interviewed for documentary on modern astrology practices" },
      { year: "2022", title: "Lifetime Achievement Award", institution: "International Astrology Association", description: "Honored for contributions to the field of astrology" }
    ]
  };

  const continuingEducation = [
    {
      title: "Advanced Mundane Astrology",
      provider: "Global Astrology Institute",
      status: "In Progress",
      progress: 65,
      nextMilestone: "Module 4: Political Astrology"
    },
    {
      title: "Medical Astrology Certification",
      provider: "Health & Astrology Academy",
      status: "Starting Next Month",
      progress: 0,
      nextMilestone: "Enrollment opens July 2023"
    },
    {
      title: "Horary Astrology Mastery",
      provider: "Specialized Astrology School",
      status: "Completed",
      progress: 100,
      nextMilestone: "Final certification pending"
    }
  ];

  const openModal = (image) => {
    setSelectedImage(image);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  const filteredAchievements = activeTab === 'all' 
    ? achievements 
    : achievements.filter(achievement => 
        activeTab === 'certifications' ? true : achievement.category === activeTab
      );

  const renderStars = (rating) => {
    return Array.from({ length: 5 }).map((_, i) => (
      <Star key={i} className={`w-4 h-4 ${i < rating ? 'text-yellow-400 fill-yellow-400' : 'text-white/30'}`} />
    ));
  };

  return (
    <div className="min-h-screen text-white relative overflow-hidden mt-15">
      {/* Banner Section with Image */}
      <div className="relative h-96 overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1920&h=600&fit=crop" 
          alt="Astrology Banner" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/70 to-[#3b1c59]"></div>
        
        <div className="relative z-10 container mx-auto px-4 h-full flex items-center">
          <div className="w-full md:w-1/2 text-center md:text-left">
            <div className="inline-flex items-center justify-center md:justify-start mb-6 bg-white/10 backdrop-blur-md rounded-full px-6 py-3 border border-white/20">
              <Sparkles className="w-5 h-5 text-purple-500 mr-2" />
              <span className="text-sm font-semibold tracking-wider uppercase">Credentials & Recognition</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-white via-purple-200 to-purple-200 bg-clip-text text-transparent">
              Certifications & Achievements
            </h1>
            <p className="text-lg text-white/90 leading-relaxed">
              Recognized expertise in astrology, backed by professional certifications and years of dedicated practice
            </p>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-[#3b1c59] py-10">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="bg-white/10 backdrop-blur-md rounded-full p-4 w-16 h-16 mx-auto mb-3 flex items-center justify-center border border-white/20">
                  <stat.icon className="w-7 h-7 text-purple-400" />
                </div>
                <div className="text-2xl font-bold">{stat.value}</div>
                <div className="text-sm text-white/70">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content with Background Image */}
      <div className="relative bg-[#3b1c59]" 
           style={{
             backgroundImage: 'url("/background.png")',
             backgroundSize: 'cover',
             backgroundPosition: 'center',
             backgroundAttachment: 'fixed'
           }}>
        
        {/* Decorative Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-yellow-400/5 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-400/5 rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10">
          {/* Main Certificate Section - Two Column Layout */}
          <div className="container mx-auto px-4 py-16">
            <div className="max-w-6xl mx-auto mb-20">
              <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-8 md:p-10 border border-white/20 shadow-2xl hover:shadow-purple-500/20 transition-all duration-500 hover:border-white/30 group">
                <div className="flex items-center mb-8">
                  <div className="bg-purple-400/20 backdrop-blur-sm p-3 rounded-xl border border-purple-400/30">
                    <Award className="w-7 h-7 text-purple-200" />
                  </div>
                  <h2 className="text-3xl font-bold ml-4 transition-colors duration-300">Primary Certification</h2>
                </div>

                <div className="grid md:grid-cols-2 gap-8 items-center">
                  {/* Left Column - Certificate Image */}
                  <div 
                    className="cursor-pointer relative group/img"
                    onClick={() => openModal(mainCertificate)}
                  >
                    <div className="relative overflow-hidden rounded-xl border-2 border-white/20 group-hover/img:border-purple-400/50 transition-all duration-500 shadow-lg">
                      <img
                        src={mainCertificate.url}
                        alt={mainCertificate.title}
                        className="w-full h-auto object-cover transition-transform duration-700 group-hover/img:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-purple-900/80 via-transparent to-transparent opacity-0 group-hover/img:opacity-100 transition-all duration-500"></div>
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/img:opacity-100 transition-opacity duration-500">
                        <div className="bg-white/20 backdrop-blur-md px-6 py-3 rounded-full border border-white/30">
                          <span className="text-white font-semibold flex items-center">
                            <Eye className="w-4 h-4 mr-2" />
                            View Full Size
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right Column - Certificate Details */}
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-2xl md:text-3xl font-bold mb-3 text-white transition-colors duration-300">
                        {mainCertificate.title}
                      </h3>
                      <div className="flex items-center space-x-4 mb-4">
                        <div className="flex items-center text-white">
                          <Shield className="w-5 h-5 mr-2" />
                          <span className="font-semibold">{mainCertificate.issuedBy}</span>
                        </div>
                        <div className="flex items-center text-purple-300">
                          <Calendar className="w-5 h-5 mr-2" />
                          <span>{mainCertificate.year}</span>
                        </div>
                      </div>
                    </div>

                    <p className="text-white/80 leading-relaxed text-base">
                      {mainCertificate.description}
                    </p>

                    <div className="space-y-3 pt-4">
                      <h4 className="font-semibold text-lg text-purple-200 mb-3">Key Specializations:</h4>
                      {mainCertificate.highlights.map((highlight, index) => (
                        <div key={index} className="flex items-start space-x-3 group/item">
                          <div className="mt-1 bg-purple-400/20 rounded-full p-1 group-hover/item:bg-purple-400/30 transition-colors duration-300">
                            <CheckCircle className="w-4 h-4 text-purple-300" />
                          </div>
                          <span className="text-white/90 group-hover/item:text-white transition-colors duration-300">{highlight}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Journey Section */}
            <div className="max-w-6xl mx-auto mb-20">
              <div className="text-center mb-12">
                <h2 className="text-4xl font-bold mb-4">My Journey to Expertise</h2>
                <div className="w-24 h-1 bg-gradient-to-r from-transparent via-purple-500 to-transparent mx-auto"></div>
              </div>

              {/* Journey Tab Navigation */}
              <div className="flex flex-wrap justify-center mb-10 gap-2">
                <button
                  onClick={() => setActiveJourneyTab('education')}
                  className={`px-6 py-2 rounded-full transition-all duration-300 ${activeJourneyTab === 'education' 
                    ? 'bg-purple-500 text-white' 
                    : 'bg-white/10 text-white/80 hover:bg-white/20'}`}
                >
                  Education
                </button>
                <button
                  onClick={() => setActiveJourneyTab('practice')}
                  className={`px-6 py-2 rounded-full transition-all duration-300 ${activeJourneyTab === 'practice' 
                    ? 'bg-purple-500 text-white' 
                    : 'bg-white/10 text-white/80 hover:bg-white/20'}`}
                >
                  Practice
                </button>
                <button
                  onClick={() => setActiveJourneyTab('recognition')}
                  className={`px-6 py-2 rounded-full transition-all duration-300 ${activeJourneyTab === 'recognition' 
                    ? 'bg-purple-500 text-white' 
                    : 'bg-white/10 text-white/80 hover:bg-white/20'}`}
                >
                  Recognition
                </button>
              </div>

              {/* Journey Timeline */}
              <div className="relative">
                <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-purple-400/30"></div>
                {journeyData[activeJourneyTab].map((item, index) => (
                  <div key={index} className={`relative flex items-center mb-8 ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                    <div className={`w-5/12 ${index % 2 === 0 ? 'text-right pr-8' : 'text-left pl-8'}`}>
                      <div className="bg-white/10 backdrop-blur-xl rounded-xl p-6 border border-white/20 hover:border-purple-400/50 transition-all duration-500">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-purple-300 font-semibold">{item.year}</span>
                          {activeJourneyTab === 'education' && <Book className="w-5 h-5 text-purple-400" />}
                          {activeJourneyTab === 'practice' && <Target className="w-5 h-5 text-purple-400" />}
                          {activeJourneyTab === 'recognition' && <Trophy className="w-5 h-5 text-purple-400" />}
                        </div>
                        <h3 className="text-xl font-bold mb-1">{item.title}</h3>
                        <p className="text-sm text-purple-300 mb-2">{item.institution}</p>
                        <p className="text-white/70 text-sm">{item.description}</p>
                      </div>
                    </div>
                    <div className="w-2/12 flex justify-center">
                      <div className="w-6 h-6 bg-purple-500 rounded-full border-4 border-[#3b1c59] z-10"></div>
                    </div>
                    <div className="w-5/12"></div>
                  </div>
                ))}
              </div>
            </div>

            {/* Achievements Section with Tabs */}
            <div className="max-w-6xl mx-auto mb-20">
              <div className="text-center mb-12">
                <h2 className="text-4xl font-bold mb-4">Additional Achievements</h2>
                <div className="w-24 h-1 bg-gradient-to-r from-transparent via-purple-500 to-transparent mx-auto"></div>
              </div>

              {/* Tab Navigation */}
              <div className="flex flex-wrap justify-center mb-10 gap-2">
                <button
                  onClick={() => setActiveTab('all')}
                  className={`px-6 py-2 rounded-full transition-all duration-300 ${activeTab === 'all' 
                    ? 'bg-purple-500 text-white' 
                    : 'bg-white/10 text-white/80 hover:bg-white/20'}`}
                >
                  All
                </button>
                <button
                  onClick={() => setActiveTab('Vedic')}
                  className={`px-6 py-2 rounded-full transition-all duration-300 ${activeTab === 'Vedic' 
                    ? 'bg-purple-500 text-white' 
                    : 'bg-white/10 text-white/80 hover:bg-white/20'}`}
                >
                  Vedic
                </button>
                <button
                  onClick={() => setActiveTab('Western')}
                  className={`px-6 py-2 rounded-full transition-all duration-300 ${activeTab === 'Western' 
                    ? 'bg-purple-500 text-white' 
                    : 'bg-white/10 text-white/80 hover:bg-white/20'}`}
                >
                  Western
                </button>
                <button
                  onClick={() => setActiveTab('Numerology')}
                  className={`px-6 py-2 rounded-full transition-all duration-300 ${activeTab === 'Numerology' 
                    ? 'bg-purple-500 text-white' 
                    : 'bg-white/10 text-white/80 hover:bg-white/20'}`}
                >
                  Numerology
                </button>
                <button
                  onClick={() => setActiveTab('Tarot')}
                  className={`px-6 py-2 rounded-full transition-all duration-300 ${activeTab === 'Tarot' 
                    ? 'bg-purple-500 text-white' 
                    : 'bg-white/10 text-white/80 hover:bg-white/20'}`}
                >
                  Tarot
                </button>
              </div>

              {/* Achievements Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredAchievements.map((achievement, index) => (
                  <div
                    key={index}
                    className="bg-white/10 backdrop-blur-xl rounded-xl overflow-hidden border border-white/20 hover:border-purple-400/50 transition-all duration-500 cursor-pointer group shadow-lg hover:shadow-purple-500/20 hover:-translate-y-2"
                    onClick={() => openModal(achievement)}
                    onMouseEnter={() => setHoveredCard(index)}
                    onMouseLeave={() => setHoveredCard(null)}
                  >
                    <div className="relative overflow-hidden h-56">
                      <img
                        src={achievement.url}
                        alt={achievement.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-125"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#3b1c59] via-[#3b1c59]/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500"></div>
                      <div className="absolute top-3 right-3 bg-purple-500 text-[#3b1c59] px-4 py-1.5 rounded-full text-sm font-bold shadow-lg">
                        {achievement.year}
                      </div>
                      <div className="absolute top-3 left-3 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-semibold">
                        {achievement.category}
                      </div>
                      <div className={`absolute inset-0 flex items-center justify-center transition-opacity duration-500 ${hoveredCard === index ? 'opacity-100' : 'opacity-0'}`}>
                        <div className="bg-white/20 backdrop-blur-md px-4 py-2 rounded-full border border-white/30">
                          <span className="text-white text-sm font-semibold">View Certificate</span>
                        </div>
                      </div>
                    </div>
                    <div className="p-5">
                      <h3 className="text-lg font-bold mb-2 group-hover:text-purple-400 transition-colors duration-300 min-h-[3.5rem]">
                        {achievement.title}
                      </h3>
                      <div className="flex items-center text-sm text-white/70">
                        <Shield className="w-4 h-4 mr-2 text-purple-300" />
                        <span>{achievement.issuedBy}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Testimonials Section */}
            <div className="max-w-6xl mx-auto mb-20">
              <div className="text-center mb-12">
                <h2 className="text-4xl font-bold mb-4">Client & Colleague Testimonials</h2>
                <div className="w-24 h-1 bg-gradient-to-r from-transparent via-purple-500 to-transparent mx-auto"></div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {testimonials.map((testimonial, index) => (
                  <div key={index} className="bg-white/10 backdrop-blur-xl rounded-xl p-6 border border-white/20 hover:border-purple-400/50 transition-all duration-500">
                    <div className="flex items-center mb-4">
                      <div className="bg-purple-400/20 rounded-full p-3 mr-3">
                        <MessageSquare className="w-5 h-5 text-purple-300" />
                      </div>
                      <div>
                        <h3 className="font-bold">{testimonial.name}</h3>
                        <p className="text-sm text-purple-300">{testimonial.role}</p>
                      </div>
                    </div>
                    <div className="flex mb-3">
                      {renderStars(testimonial.rating)}
                    </div>
                    <p className="text-white/80 italic">"{testimonial.content}"</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Continuing Education Section */}
            <div className="max-w-6xl mx-auto mb-20">
              <div className="text-center mb-12">
                <h2 className="text-4xl font-bold mb-4">Continuing Education</h2>
                <div className="w-24 h-1 bg-gradient-to-r from-transparent via-purple-500 to-transparent mx-auto"></div>
                <p className="text-white/70 mt-4">Always learning, always growing - my commitment to expanding astrological knowledge</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {continuingEducation.map((course, index) => (
                  <div key={index} className="bg-white/10 backdrop-blur-xl rounded-xl p-6 border border-white/20 hover:border-purple-400/50 transition-all duration-500">
                    <div className="flex items-center justify-between mb-4">
                      <div className="bg-purple-400/20 rounded-full p-3">
                        <BookOpen className="w-5 h-5 text-purple-300" />
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        course.status === "Completed" 
                          ? "bg-green-400/20 text-green-300" 
                          : course.status === "In Progress" 
                            ? "bg-yellow-400/20 text-yellow-300" 
                            : "bg-blue-400/20 text-blue-300"
                      }`}>
                        {course.status}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold mb-2">{course.title}</h3>
                    <p className="text-sm text-purple-300 mb-4">{course.provider}</p>
                    
                    <div className="mb-4">
                      <div className="flex justify-between text-sm mb-1">
                        <span>Progress</span>
                        <span>{course.progress}%</span>
                      </div>
                      <div className="w-full bg-white/10 rounded-full h-2">
                        <div 
                          className="bg-gradient-to-r from-purple-400 to-purple-600 h-2 rounded-full transition-all duration-500" 
                          style={{ width: `${course.progress}%` }}
                        ></div>
                      </div>
                    </div>
                    
                    <div className="flex items-center text-sm text-white/70">
                      <Zap className="w-4 h-4 mr-2 text-purple-400" />
                      <span>{course.nextMilestone}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Credentials Note */}
            <div className="max-w-3xl mx-auto mt-20 pb-16">
              <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-8 border border-white/20 shadow-xl text-center">
                <div className="inline-flex items-center justify-center mb-4 bg-yellow-400/20 backdrop-blur-sm p-3 rounded-full border border-yellow-400/30">
                  <Star className="w-6 h-6 text-purple-400" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Verified & Recognized</h3>
                <p className="text-white/80 leading-relaxed">
                  All certifications are verified and recognized by international astrology bodies. 
                  Each achievement represents dedication to mastering the ancient science of astrology 
                  and commitment to providing accurate guidance to seekers.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal for Full Image View - Slightly Larger Size */}
      {selectedImage && (
        <div 
          className="fixed inset-0 bg-black/95 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={closeModal}
        >
          <div className="relative max-w-4xl w-full h-[32rem] animate-fadeIn">
            <button
              onClick={closeModal}
              className="absolute -top-8 right-0 text-white hover:text-purple-400 transition-colors duration-300 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full border border-white/20 hover:border-yellow-400/50 text-xs font-semibold"
            >
              ✕ Close
            </button>
            <div className="bg-white/10 backdrop-blur-2xl rounded-lg p-4 border border-white/30 shadow-2xl h-full overflow-hidden">
              <div className="h-4/5 overflow-hidden rounded-md">
                <img
                  src={selectedImage.url}
                  alt={selectedImage.title}
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="mt-3 text-center">
                <h3 className="text-lg font-bold mb-1">{selectedImage.title}</h3>
                {selectedImage.issuedBy && (
                  <div className="flex items-center justify-center text-purple-400 mb-1">
                    <Shield className="w-3 h-3 mr-1" />
                    <span className="font-semibold text-xs">{selectedImage.issuedBy}</span>
                  </div>
                )}
                {selectedImage.year && (
                  <p className="text-purple-300 font-semibold mb-1 text-xs">{selectedImage.year}</p>
                )}
                {selectedImage.description && (
                  <p className="text-white/80 text-xs max-w-2xl mx-auto mb-2">{selectedImage.description}</p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}