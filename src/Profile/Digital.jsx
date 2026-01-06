import React from "react";
import Navbar from "../Digital/Components/Navbar";
import Hero from "../Digital/Components/Hero";
import Services from "../Digital/Components/Services";
import Footer from "../Digital/Footer/Footer";

function Digital() {
  return (
    <div className="
      min-h-screen 
      w-full 
      overflow-x-hidden 
      bg-gradient-to-br 
      from-gray-700 
      via-black 
      to-gray-800
    ">
      {/* max-width wrapper for all devices */}
      <div className="max-w-[1440px] mx-auto">
        <Navbar />
        <Hero />
        <Services />
        <Footer />
      </div>
    </div>
  );
}

export default Digital;
