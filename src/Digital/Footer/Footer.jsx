import React from "react";
import { FaInstagram, FaLinkedinIn, FaCheck, FaGithub } from "react-icons/fa";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <section className="w-full bg-gradient-to-br from-black via-gray-900 to-black px-4 sm:px-6 lg:px-10 py-16">
      
      {/* Main Card */}
      <div className="w-full max-w-6xl mx-auto rounded-3xl bg-white/10 backdrop-blur-xl border border-white/20 px-6 sm:px-10 py-16 text-center relative">

        {/* Availability Badge */}
        <div className="inline-flex items-center gap-3 px-4 sm:px-6 py-2 border border-white/40 rounded-full text-white/90 mb-8">
          <FaCheck className="text-white" />
          <span className="text-xs sm:text-sm tracking-wide">
            Available for - Remote Jobs, Internship, Full-time
          </span>
        </div>

        {/* Main Text */}
        <h1 className="text-white text-3xl sm:text-4xl md:text-5xl font-semibold leading-tight max-w-4xl mx-auto">
           Let’s work together to <br />
          create impactful digital strategies <br />
          that connect with audiences <br />
          and grow your brand online.

        </h1>

        {/* Hire Me Button */}
        <div className="mt-10 sm:mt-12">
          <Link
            to="/ui/contact"
            className="px-6 sm:px-8 py-3 sm:py-4 rounded-xl cursor-pointer hover:underline bg-white text-black font-semibold hover:scale-105 transition-transform duration-300 shadow-lg inline-block"
          >
            Hire Me Now
          </Link>
        </div>

        {/* Footer Bottom */}
        <div className="mt-12 border-t border-white/20 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-white/70 text-xs sm:text-sm">
          
          {/* Left */}
          <p className="font-medium">DigitalMarketer</p>

          {/* Center Social Icons */}
          <div className="flex gap-4 text-lg">
            <a
              href="https://www.instagram.com/piyush28___/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition duration-300 ease-in-out"
            >
              <FaInstagram />
            </a>
            <a
              href="https://www.linkedin.com/in/piyush-choudhary-ab85a73a2"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-sky-200 transition duration-300 ease-in-out"
            >
              <FaLinkedinIn />
            </a>
            <a
              href="https://github.com/piyush080928"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-sky-200 transition duration-300 ease-in-out"
            >
              <FaGithub />
            </a>
          </div>

          {/* Right */}
          <p>©2025. Piyush. All Rights Reserved.</p>
        </div>

      </div>
    </section>
  );
}

export default Footer;
