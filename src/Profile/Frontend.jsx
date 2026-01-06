import React from "react";
import Navbar from "../Frontend/Components/Navbar";
import FrontendHero from "../Frontend/Components/FrontendHero";
import Skills from "../Frontend/Components/Skills";
import Rprojects from "../Frontend/Components/Rprojects";
import Footer from "../Frontend/Footer/Footer";

function Frontend() {
  return (
    <div
      className="
        min-h-screen 
        w-full 
        overflow-x-hidden 
        bg-gradient-to-br 
        from-gray-700 
        via-black 
        to-gray-800
      "
    >
      {/* Responsive container for all devices */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <Navbar />
        <FrontendHero />
        <Skills />
        <Rprojects />
        <Footer />
      </div>
    </div>
  );
}

export default Frontend;
