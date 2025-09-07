import React from "react";
import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import Features from "./Components/Features";
import Pricing from "./Components/Pricing";
import Footer from "./Components/Footer";
import Comparision from "./Components/Comparision";
import Works from "./Components/Works";
import Testimonials from "./Components/Testimonials";
import LeadCRMIntegration from "./Components/LeadCRMIntegration";
import HeroSection from "./Components/HeroSection";
import SwiperFeature from "./Components/SwiperFeature"

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <SwiperFeature/>
      <Comparision />
      <Works />
      <Testimonials />
      <Features />
      <LeadCRMIntegration />
      <Pricing />
      <HeroSection />
      <Footer />
    </>
  );
}

export default App;
