import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Ambulance, Calendar, User, Clock } from "lucide-react";
import { blogData } from "./data";
import { IoBookOutline } from "react-icons/io5";

export default function BlogList() {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    setIsVisible(true);
    window.scrollTo(0, 0);
    
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#3b1c59]">
      {/* Header with parallax effect */}
      <div className="relative overflow-hidden text-white mt-16 h-96 md:h-[500px]">
        {/* Background Image with Parallax Effect */}
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ 
            backgroundImage: "url(/banner11.png)",
            transform: `translateY(${scrollY * 0.5}px)`
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-[#3b1c59]/95 via-[#3b1c59]/70 to-transparent"></div>
        </div>

        <div
          className={`relative max-w-7xl mx-auto px-6 h-full flex items-center transform transition-all duration-1000 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <div className="w-full text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-white/10 backdrop-blur-sm rounded-full mb-6 border border-white/20">
              <IoBookOutline className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-4 font-serif leading-tight drop-shadow-lg">
              Our Blog
            </h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto mb-10 drop-shadow">
              Explore medical stories, health tips, and ambulance service updates.
            </p>
          </div>
        </div>
      </div>

      {/* Blog Grid with Glassmorphism */}
      <main className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogData.map((blog, index) => (
            <article
              key={blog.id}
              className={`bg-white/10 backdrop-blur-md rounded-xl shadow-lg overflow-hidden transform hover:scale-105 transition-all duration-300 border border-white/20 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="relative">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-56 object-cover"
                />
                <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm rounded-full px-3 py-1 text-sm font-medium text-white border border-white/30">
                  {blog.category || "Health"}
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center text-sm text-white/80 mb-3">
                  <Calendar className="w-4 h-4 mr-1" />
                  <span className="mr-4">{blog.date || "March 15, 2023"}</span>
                  <User className="w-4 h-4 mr-1" />
                  <span>{blog.author || "Admin"}</span>
                </div>
                <h3 className="text-xl font-bold text-white mb-3 line-clamp-2 drop-shadow-md">
                  {blog.title}
                </h3>
                <p className="text-white/90 mb-4 line-clamp-3 drop-shadow-sm">
                  {blog.excerpt}
                </p>
                <button
                  onClick={() => navigate(`/blog/${blog.id}`)}
                  className="inline-flex items-center text-white font-semibold hover:text-white/80 transition bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg border border-white/20"
                >
                  Read More
                  <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </button>
              </div>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}