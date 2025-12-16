import React from "react";
import { Routes, Route } from "react-router-dom";
import './App.css'
import Navbar from "./components/Navbar";

// ✅ Page Components

import Shop from "./pages/Shop";
import Collections from "./pages/collections/AboutPage";

import Blog from "./pages/Blog";
import Contact from "./pages/Contact";
import Hero from "./pages/home/Hero";
import Category from "./pages/home/Category";
import BestSeller from "./pages/home/BestSeller";
import Promotion from "./pages/home/Promotion";
import CollectionsSection from "./pages/home/CollectionsSection";
import WhyChooseUs from "./pages/home/WhyChooseUs";
import Testimonials from "./pages/home/Testimonials";
import NewsletterSignup from "./pages/home/NewsletterSignup";
import Footer from "./pages/home/Footer";
import AboutHeader from "./pages/about/AboutHeader";
import AboutIntro from "./pages/about/AboutIntro";
import AboutPhilosophy from "./pages/about/AboutPhilosophy";
import AboutDifference from "./pages/about/AboutDifference";
import  AboutStory from "./pages/about/AboutStory";
import AboutValues from "./pages/about/AboutValues";
import AboutCTA from "./pages/about/AboutCTA";
import AurielleShop from "./pages/Shop";
// import AboutPage from "./pages/collections/AboutPage";
import AboutPagee from "./pages/Blog";
import BlogList from "./pages/blog/Blog";
import BlogDetail from "./pages/blog/BlogDetails";
import Certificate from "./pages/Certificate";



const App = () => {
  return (
    <>
      {/* Global Navbar (always visible) */}
      <Navbar />

      {/* Define all your routes here */}
      <Routes>
        <Route path="/" element=
         <div>
              <Hero/>
            <Category/>
            <BestSeller/>
            <Promotion/>
            <CollectionsSection/>
            <WhyChooseUs/>
            <Testimonials/>
            <NewsletterSignup/>
             
            </div>
         />
        <Route path="/shop" element={<AurielleShop/>} />
        <Route path="/collections" element={<AboutPagee/>} />
        {/* <Route path="/about" element=
        <div>
          <AboutHeader/>
          <AboutIntro/>
          <AboutPhilosophy/>
          <AboutDifference/>
          <AboutStory/>
          <AboutValues/>
          <AboutCTA/>
        </div> */}
        {/* /> */}

        <Route path="/blog" element={<Blog />} />
        {/* <Route path="/contact" element={<Contact />} /> */}
        \<Route path="/contact" element={<BlogList />} />
          <Route path="/contact/:id" element={<BlogDetail />} />

            <Route path="/certificate" element={<Certificate/>} />
      </Routes>
      <Footer/>
    </>
  );
};

export default App;
