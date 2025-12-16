// import React, { useState } from 'react';
// import { ShoppingCart, Search, User, Heart, Menu, Star } from 'lucide-react';

// const AurielleShop = () => {
//   const [activeTab, setActiveTab] = useState('all');

//   const categories = [
//     { name: 'Skin care', image: 'src/assets/products-img/most.png' },
//     { name: 'Body care', image: 'src/assets/products-img/body-lotion.png' },
//     { name: 'Lip care', image: 'src/assets/products-img/lip-care.png' },
//     { name: 'Vitamin C Serum', image: 'src/assets/products-img/vit-C2.png' },
//     { name: 'Moisturizing Cream', image: 'src/assets/products-img/most.png' },
//     { name: 'Toner', image: 'src/assets/products-img/toner.png' }
//   ];

//   const trendingProducts = [
//     { 
//       id: 1, 
//       name: 'Vitamin C Serum', 
//       price: 22, 
//       image: 'src/assets/products-img/vit-C4.png',
//       badge: 'Sale' 
//     },
//     { 
//       id: 2, 
//       name: 'Moisturizing Cream', 
//       price: 128, 
//       image: 'src/assets/products-img/most3.png',
//       badge: 'New' 
//     },
//     { 
//       id: 3, 
//       name: 'Lip care', 
//       price: 115, 
//       image: 'src/assets/products-img/lip-care5.png'
//     },
//     { 
//       id: 4, 
//       name: 'Toner', 
//       price: 330, 
//       image: 'src/assets/products-img/toner3.png'
//     }
//   ];

//   const bestSellers = [
//     { 
//       id: 1, 
//       name: 'Vitamin C Serum', 
//       price: 17, 
//       rating: 5, 
//       image: 'src/assets/products-img/vit-C3.png'
//     },
//     { 
//       id: 2, 
//       name: 'Moisturizing Cream', 
//       price: 25, 
//       rating: 5, 
//       image: 'src/assets/products-img/most3.png'
//     },
//     { 
//       id: 3, 
//       name: 'UV Shield Sunscreen SPF 50', 
//       price: 87, 
//       rating: 5, 
//       image: 'src/assets/products-img/sunscreen3.png'
//     },
//     { 
//       id: 4, 
//       name: 'RoseGlow Toner Mist', 
//       price: 65, 
//       rating: 5, 
//       image: 'src/assets/products-img/toner3.png'
//     }
//   ];

//   const topRated = [
//     { 
//       id: 1, 
//       name: 'Night-Cream', 
//       price: 17, 
//       rating: 5, 
//       image: 'src/assets/products-img/night-cream3.png'
//     },
//     { 
//       id: 2, 
//       name: 'Hair care', 
//       price: 25, 
//       rating: 5, 
//       image: 'src/assets/products-img/hair4.png'
//     },
//     { 
//       id: 3, 
//       name: 'Face-Cleanser', 
//       price: 87, 
//       rating: 5, 
//       image: 'src/assets/products-img/face-cleanser3.png'
//     },
//     { 
//       id: 4, 
//       name: 'Body-Lotion', 
//       price: 65, 
//       rating: 5, 
//       image: 'src/assets/products-img/body-lotion5.png'
//     }
//   ];

//   return (
//     <div className="min-h-screen bg-white mt-15">
//       {/* Header */}
   

//       {/* Hero Section */}
//       <section className="bg-gradient-to-r from-pink-50 to-pink-100 py-16 px-4">
//         <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8 items-center">
//           <div>
//             <p className="text-[#B87A60] font-semibold mb-2">Sale Up To 50% On</p>
//             <h1 className="text-5xl font-bold text-[#4C3F36] mb-6 leading-tight">Clean Matte Liquid Foundation</h1>
//             <button className="bg-[#B87A60] text-white px-8 py-3 rounded-full hover:bg-[#4C3F36] transition transform hover:scale-105">
//               Shop Now
//             </button>
//           </div>
//           <div className="relative h-96 rounded-2xl overflow-hidden">
//             <img 
//               src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&h=600&fit=crop" 
//               alt="Hero Beauty Products" 
//               className="w-full h-full object-cover"
//             />
//           </div>
//         </div>
//       </section>

//       {/* Shop By Categories */}
//       <section className="py-16 px-4">
//         <div className="max-w-7xl mx-auto">
//           <h2 className="text-4xl font-bold text-center text-[#4C3F36] mb-12 font-serif">Shop By Categories</h2>
//           <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
//             {categories.map((cat, idx) => (
//               <div key={idx} className="text-center group cursor-pointer">
//                 <div className="w-34 h-34 mx-auto bg-gray-100 rounded-full overflow-hidden mb-4 group-hover:scale-110 group-hover:shadow-lg transition duration-300">
//                   <img 
//                     src={cat.image} 
//                     alt={cat.name}
//                     className="w-full h-full object-cover"
//                   />
//                 </div>
//                 <p className="text-[#4C3F36] font-medium text-sm">{cat.name}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Promo Banners */}
//       <section className="py-8 px-4">
//         <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-6">
      
//        <div className="h-full w-full overflow-hidden rounded-2xl">
//           <img 
//             src="/src/assets/banner-img/img0.png" 
//             alt=""
//             className="w-full h-full object-cover"
//           />
//         </div>

//         {/* Right Side Full Image */}
//         <div className="h-full w-full overflow-hidden rounded-2xl">
//           <img 
//             src="/src/assets/banner-img/imn.png" 
//             alt=""
//             className="w-full h-full object-cover"
//           />
//         </div>
//         </div>
//       </section>

//       {/* Trending Products */}
//       <section className="py-16 px-4 bg-gray-50">
//         <div className="max-w-7xl mx-auto">
//           <h2 className="text-4xl font-bold text-center text-[#4C3F36] mb-8 font-serif">Trending Product</h2>
          
//           {/* Tabs */}
//           <div className="flex justify-center gap-6 mb-12 flex-wrap">
//             {['All', 'For Face', 'For Hair', 'For Body', 'For Skin Care'].map((tab) => (
//               <button
//                 key={tab}
//                 onClick={() => setActiveTab(tab.toLowerCase())}
//                 className={`px-6 py-2 rounded-full transition text-sm font-medium ${
//                   activeTab === tab.toLowerCase()
//                     ? 'bg-[#B87A60] text-white'
//                     : 'text-[#4C3F36] hover:bg-gray-200'
//                 }`}
//               >
//                 {tab}
//               </button>
//             ))}
//           </div>

//           {/* Products Grid */}
//           <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
//             {trendingProducts.map((product) => (
//               <div key={product.id} className="bg-white rounded-2xl overflow-hidden hover:shadow-xl transition group">
//                 <div className="relative">
//                   {product.badge && (
//                     <span className="absolute top-3 left-3 bg-[#B87A60] text-white text-xs px-3 py-1 rounded-full z-10 font-semibold">
//                       {product.badge}
//                     </span>
//                   )}
//                   <img 
//                     src={product.image} 
//                     alt={product.name}
//                     className="w-full h-56 object-cover group-hover:scale-105 transition duration-300"
//                   />
//                   <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2 flex gap-2 opacity-0 group-hover:opacity-100 transition">
//                     <button className="w-9 h-9 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-[#B87A60] hover:text-white transition">
//                       <Heart className="w-4 h-4" />
//                     </button>
//                     <button className="w-9 h-9 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-[#B87A60] hover:text-white transition">
//                       <ShoppingCart className="w-4 h-4" />
//                     </button>
//                   </div>
//                 </div>
//                 <div className="p-4">
//                   <h4 className="text-[#4C3F36] font-semibold mb-2 text-sm line-clamp-2">{product.name}</h4>
//                   <p className="text-[#B87A60] font-bold text-lg">${product.price}</p>
//                 </div>
//               </div>
//             ))}
//           </div>

//           <div className="text-center">
//             <button className="text-[#B87A60] font-semibold hover:underline text-lg">
//               Shop All Products →
//             </button>
//           </div>
//         </div>
//       </section>

//       {/* Shop All Products Section - Grid Layout */}
//     <section className="py-16 px-4">
//   <div className="max-w-7xl mx-auto">
    
//     <div className="grid md:grid-cols-3 gap-6 mb-6">

//       {/* Left Big Image */}
//       <div className="md:row-span-2 rounded-2xl overflow-hidden min-h-[500px]">
//         <img 
//           src="/src/assets/banner-img/img1.png" 
//           alt=""
//           className="w-full h-full object-cover"
//         />
//       </div>

//       {/* Top Right Image */}
//       <div className="md:col-span-2 rounded-2xl overflow-hidden h-60">
//         <img 
//           src="/src/assets/banner-img/img5.png" 
//           alt=""
//           className="w-full h-full object-cover"
//         />
//       </div>

//       {/* Bottom Right Image */}
//       <div className="md:col-span-2 rounded-2xl overflow-hidden h-60">
//         <img 
//           src="/src/assets/banner-img/img8.png" 
//           alt=""
//           className="w-full h-full object-cover"
//         />
//       </div>
//     </div>

//   </div>
// </section>


//       {/* Best Seller */}
//       <section className="py-16 px-4 bg-gray-50">
//         <div className="max-w-7xl mx-auto">
//           <h2 className="text-4xl font-bold text-center text-[#4C3F36] mb-12 font-serif">Best Seller</h2>
//           <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
//             {bestSellers.map((product) => (
//               <div key={product.id} className="bg-white rounded-2xl overflow-hidden hover:shadow-xl transition group cursor-pointer">
//                 <div className="relative overflow-hidden">
//                   <img 
//                     src={product.image} 
//                     alt={product.name}
//                     className="w-full h-56 object-cover group-hover:scale-110 transition duration-300"
//                   />
//                 </div>
//                 <div className="p-4">
//                   <h4 className="text-[#4C3F36] text-sm mb-2 line-clamp-2">{product.name}</h4>
//                   <div className="flex items-center gap-1 mb-2">
//                     {[...Array(5)].map((_, i) => (
//                       <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
//                     ))}
//                   </div>
//                   <p className="text-[#B87A60] font-bold text-lg">${product.price}</p>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Top Rated */}
//       <section className="py-16 px-4">
//         <div className="max-w-7xl mx-auto">
//           <h2 className="text-4xl font-bold text-center text-[#4C3F36] mb-12 font-serif">Top Rated</h2>
//           <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
//             {topRated.map((product) => (
//               <div key={product.id} className="bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-xl transition group cursor-pointer">
//                 <div className="relative overflow-hidden">
//                   <img 
//                     src={product.image} 
//                     alt={product.name}
//                     className="w-full h-56 object-cover group-hover:scale-110 transition duration-300"
//                   />
//                 </div>
//                 <div className="p-4">
//                   <h4 className="text-[#4C3F36] text-sm mb-2 line-clamp-2">{product.name}</h4>
//                   <div className="flex items-center gap-1 mb-2">
//                     {[...Array(5)].map((_, i) => (
//                       <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
//                     ))}
//                   </div>
//                   <p className="text-[#B87A60] font-bold text-lg">${product.price}</p>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

 
//     </div>
//   );
// };

// export default AurielleShop;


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
      title: "Book Photoshoot",
      detail: "+91 9958138641",
      subdDetail: "Available 24/7",
    },
    {
      icon: Mail,
      title: "Email Us",
      detail: "Kpstudioandphotoframing@gmail.com",
      subdDetail: "We reply within 24 hrs",
    },
    {
      icon: MapPin,
      title: "Studio Location",  
      detail: "Gate No - 4, Parmukh Market, Shop-3, Bisrakh Rd,opposite STELLAR JEEVAN",
      subdDetail: "Greater Noida, Uttar Pradesh 201306",
    },
  ];

const faqs = [
  {
    question: "How can I book a KP Astrology or Vastu consultation?",
    answer:
      "You can book a consultation by filling out the contact form or calling our consultation number. Our team will connect with you within 24 hours to confirm your appointment.",
  },
  {
    question: "Do you provide online consultations?",
    answer:
      "Yes, we offer both online and in-person consultations. You can consult from anywhere via phone or video call with the same accuracy and guidance.",
  },
  {
    question: "What details are required for KP Astrology consultation?",
    answer:
      "For accurate KP predictions, we require your date of birth, time of birth, and place of birth. All information is kept strictly confidential.",
  },
  {
    question: "How does Modern Vastu differ from traditional Vastu?",
    answer:
      "Modern Vastu focuses on practical, non-demolition solutions that align with today's lifestyle, while still following core Vastu principles for positive energy balance.",
  },
  {
    question: "How long does it take to see results after Vastu corrections?",
    answer:
      "Results vary based on individual situations, but many clients start experiencing positive changes within a few weeks after implementing the suggested remedies.",
  },
  {
    question: "Do you offer Vastu solutions without structural changes?",
    answer:
      "Yes, we specialize in non-destructive Vastu remedies that do not require breaking walls or major reconstruction.",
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

  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Hero Section with Image */}
      <div className="relative bg-[#3d1c59] text-white overflow-hidden h-[90vh] flex items-center justify-center">
        <div
          className="absolute inset-0 bg-cover bg-center animate-zoom"
          style={{
            backgroundImage: "url('/banner1.jfif')",
            transform: `translateY(${offsetY}px)`,
          }}
        ></div>
        <div className="absolute inset-0 bg-black/30"></div>

        <div className="relative text-center z-10 max-w-6xl px-6">
          <h1 className="text-5xl md:text-6xl font-bold mb-4 font-serif text-white">
            Let's Create Magic Together
          </h1>
          <p className="text-lg text-white/90">
            Have a photoshoot idea in mind? Reach out and let's make it happen.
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

      {/* Subtle Background for Rest of Page */}
      <div className="relative">
        <div
          className="fixed inset-0 bg-cover bg-center bg-no-repeat opacity-10"
          style={{
            backgroundImage: "url('/background.png')",
          }}
        ></div>
        
        {/* Info Cards - Glassmorphism Style */}
        <div className="relative max-w-5xl mx-auto px-6 py-20">
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8 text-center">
            {contactInfo.map((info, index) => {
              const Icon = info.icon;
              return (
                <div
                  key={index}
                  className="relative group backdrop-blur-md bg-white/80 border border-[#3d1c59]/20 rounded-2xl p-8 transition-all duration-700 hover:scale-105 hover:shadow-2xl hover:bg-white/90"
                >
                  <div className="relative flex flex-col items-center">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-[#3d1c59] rounded-xl mb-5">
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="font-bold text-[#3d1c59] text-lg mb-2">
                      {info.title}
                    </h3>
                    <p className="text-sm font-semibold text-[#3d1c59]/90 mb-1">
                      {info.detail}
                    </p>
                    <p className="text-sm text-gray-700">{info.subdDetail}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Form + Map - Glassmorphism Style */}
        <div className="relative py-16">
          <div className="relative max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-10 z-10">
            {/* Form */}
            <div className="relative backdrop-blur-md bg-white/80 border border-[#3d1c59]/20 rounded-2xl p-8 transition-all duration-500 hover:bg-white/90">
              <h2 className="text-3xl font-bold mb-6 text-[#3d1c59]">
                Send Us a Message
              </h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                {[
                  { label: "Full Name", name: "name", icon: User, type: "text" },
                  { label: "Email", name: "email", icon: Mail, type: "email" },
                  {
                    label: "Phone Number",
                    name: "phone",
                    icon: PhoneCall,
                    type: "tel",
                  },
                  {
                    label: "Subject",
                    name: "subject",
                    icon: MessageSquare,
                    type: "text",
                  },
                ].map((field, i) => {
                  const Icon = field.icon;
                  return (
                    <div key={i}>
                      <label className="block text-sm font-semibold mb-2 text-[#3d1c59]">
                        {field.label}
                      </label>
                      <div className="relative">
                        <Icon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#3d1c59]/50" />
                        <input
                          type={field.type}
                          name={field.name}
                          value={formData[field.name]}
                          onChange={handleInputChange}
                          className="w-full pl-10 pr-4 py-3 bg-white/50 backdrop-blur-md text-[#3d1c59] border border-[#3d1c59]/30 rounded-lg focus:ring-2 focus:ring-[#3d1c59] focus:border-transparent placeholder-[#3d1c59]/50 outline-none transition-all"
                          placeholder={`Enter your ${field.label.toLowerCase()}`}
                          required
                        />
                      </div>
                    </div>
                  );
                })}

                <div>
                  <label className="block text-sm font-semibold mb-2 text-[#3d1c59]">
                    Message
                  </label>
                  <div className="relative">
                    <MessageSquare className="absolute left-3 top-3 w-5 h-5 text-[#3d1c59]/50" />
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      rows="4"
                      className="w-full pl-10 pr-4 py-3 bg-white/50 backdrop-blur-md text-[#3d1c59] border border-[#3d1c59]/30 rounded-lg focus:ring-2 focus:ring-[#3d1c59] placeholder-[#3d1c59]/50 outline-none transition-all"
                      placeholder="Your message..."
                      required
                    ></textarea>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#3d1c59] text-white py-3 px-6 rounded-lg font-semibold hover:bg-[#3d1c59]/90 transition-all transform hover:scale-[1.03] flex items-center justify-center gap-2 shadow-lg"
                >
                  <Send className="w-5 h-5" /> Send Message
                </button>
              </form>
            </div>

            {/* Map - Glassmorphism Style */}
            <div className="relative backdrop-blur-md bg-white/80 border border-[#3d1c59]/20 rounded-2xl overflow-hidden transition-all duration-500 hover:bg-white/90">
              <iframe
                title="Studio Map"
                className="w-full h-full min-h-[400px] transform transition-transform duration-500 hover:scale-95"
                src="https://www.google.com/maps/embed?pb=!1m23!1m12!1m3!1d529153.2451992526!2d77.32019303488845!3d28.493852918194584!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m8!3e6!4m0!4m5!1s0x390cefeb1c19ffad%3A0xf989fc42fb6f281!2sGate%20No%20-%204%2C%20Parmukh%20Market%2C%20Shop-3%2C%20Bisrakh%20Rd%2C%20opposite%20STELLAR%20JEEVAN%2C%20Greater%20Noida%2C%20Uttar%20Pradesh%20201306!3m2!1d28.565932399999998!2d77.4483253!5e0!3m2!1sen!2sin!4v1764148183184!5m2!1sen!2sin"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>

        {/* FAQ - Glassmorphism Style */}
        <div className="relative max-w-7xl mx-auto px-6 py-16 sm:py-20">
          <div className="text-center mb-16">
            <h2
              className="text-4xl md:text-5xl font-bold mb-4 text-[#3d1c59]"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Frequently Asked{" "}
              <span
                className="text-transparent bg-clip-text"
                style={{ 
                  backgroundImage: "linear-gradient(to right, #3d1c59, #6b3a8a)",
                  fontFamily: "'Playfair Display', serif" 
                }}
              >
                question
              </span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[#3d1c59] to-transparent mx-auto mb-6 rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="backdrop-blur-md bg-white/80 border border-[#3d1c59]/20 rounded-2xl shadow-lg overflow-hidden transition-all duration-500 hover:bg-white/90"
              >
                <button
                  className="w-full p-4 flex justify-between items-center text-left"
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                >
                  <h3 className="font-semibold text-[#3d1c59]">{faq.question}</h3>
                  <ChevronDown
                    className={`w-5 h-5 text-[#3d1c59] transition-transform ${
                      openFaq === index ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <div
                  className={`px-4 pb-4 text-gray-700 transition-all duration-300 ${
                    openFaq === index
                      ? "max-h-96 opacity-100"
                      : "max-h-0 opacity-0 overflow-hidden"
                  }`}
                >
                  {faq.answer}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}