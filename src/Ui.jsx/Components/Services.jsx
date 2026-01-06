import React from "react";
import { FiLayout, FiPenTool, FiSmartphone } from "react-icons/fi";

function Services() {
  return (
    <section className="relative min-h-screen w-full flex flex-col items-center justify-center px-4 sm:px-6 lg:px-10 py-20">
      
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-600 via-black to-black"></div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-6xl">
        
        {/* Heading */}
        <h2 className="text-white text-3xl sm:text-4xl text-center mb-12 sm:mb-16">
          <span className="border-b-2 border-white pb-2">
            My Services In UI/UX
          </span>
        </h2>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12">
          
          {/* Web Design */}
          <div className="bg-white/10 backdrop-blur-md border border-white/40 rounded-xl p-6 sm:p-8 text-white shadow-md shadow-black/70 hover:shadow-lg hover:scale-[0.97] transition">
            <div className="flex items-center gap-3 mb-4">
              <FiLayout size={26} />
              <h3 className="text-xl sm:text-2xl font-semibold">
                Web Design
              </h3>
            </div>
            <p className="text-white/80 leading-relaxed text-sm sm:text-base">
              I design modern, responsive and visually clean websites focused
              on clarity, usability and conversion. Every design is created to
              deliver a smooth user experience across all devices.
            </p>
          </div>

          {/* UI/UX Design */}
          <div className="bg-white/10 backdrop-blur-md border border-white/40 rounded-xl p-6 sm:p-8 text-white shadow-md shadow-black/70 hover:shadow-lg hover:scale-[0.97] transition">
            <div className="flex items-center gap-3 mb-4">
              <FiPenTool size={26} />
              <h3 className="text-xl sm:text-2xl font-semibold">
                UI/UX Design
              </h3>
            </div>
            <p className="text-white/80 leading-relaxed text-sm sm:text-base">
              I create user-centered interfaces by focusing on user flows,
              usability and simplicity. My goal is to design experiences that
              feel intuitive, functional and easy to navigate.
            </p>
          </div>

          {/* App Design */}
          <div className="md:col-span-2 flex justify-center">
            <div className="bg-white/10 backdrop-blur-md border border-white/40 rounded-xl p-6 sm:p-8 text-white shadow-md shadow-black/70 hover:shadow-lg hover:scale-[0.97] transition max-w-xl w-full">
              <div className="flex items-center gap-3 mb-4">
                <FiSmartphone size={26} />
                <h3 className="text-xl sm:text-2xl font-semibold">
                  App Design
                </h3>
              </div>
              <p className="text-white/80 leading-relaxed text-sm sm:text-base">
                I design clean and intuitive mobile app interfaces with a strong
                focus on user experience, consistency and accessibility.
                Designs are crafted to be practical and scalable.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Services;
