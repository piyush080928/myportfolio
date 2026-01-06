import React from "react";

function Hero() {
  return (
    <section className="w-full min-h-[80vh] flex items-center px-4 sm:px-6 md:px-10">
      
      <div className="flex flex-col md:flex-row items-center gap-10 md:gap-20 w-full">
        
        {/* Image */}
        <div className="w-[220px] h-[220px] sm:w-[280px] sm:h-[280px] md:w-[380px] md:h-[380px] rounded-full border-4 border-white overflow-hidden">
          <img
            src="/ui profile.jpeg"
            alt="Piyush"
            className="w-full h-full object-cover grayscale"
          />
        </div>

        {/* Text */}
        <div className="text-center md:text-left">
          <h1 className="text-white text-4xl sm:text-5xl md:text-6xl font-semibold tracking-wide">
            UI/UX DESIGNER
          </h1>

          <div className="w-24 sm:w-32 h-[2px] bg-white mt-4 mb-6 mx-auto md:mx-0"></div>

          <p className="text-gray-300 text-base sm:text-lg max-w-xl mx-auto md:mx-0">
            I design interfaces that are easy to use and easy to build.
          </p>
        </div>

      </div>
    </section>
  );
}

export default Hero;
