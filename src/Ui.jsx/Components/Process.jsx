import React from "react";

function Process() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden">
      
      {/* Top white strip */}
      <div className="w-full bg-white mt-4 py-3 sm:py-4">
        <div className="flex justify-center text-xs sm:text-sm tracking-widest font-medium text-black">
          {/* future text / divider */}
        </div>
      </div>

      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-600 via-black to-black"></div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-[calc(100vh-64px)] px-4 sm:px-6 text-white text-center">
        
        {/* PROCESS box */}
        <div className="border border-white/70 px-8 sm:px-12 md:px-16 py-3 sm:py-4 mb-8 sm:mb-10">
          <h2 className="text-2xl sm:text-3xl tracking-widest font-light">
            PROCESS
          </h2>
        </div>

        {/* Description */}
        <p className="max-w-xl sm:max-w-2xl md:max-w-3xl text-base sm:text-lg italic text-white/90 leading-relaxed text-center md:text-left">
          I'm a UI/UX Designer who focuses on creating simple, intuitive and
          user-centered digital experiences, with designs that are easy to use
          and easy to build.
        </p>

      </div>
    </section>
  );
}

export default Process;
