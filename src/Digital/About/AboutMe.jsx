import React from "react";

function AboutMe() {
  return (
    <section className="w-full px-4 sm:px-6 lg:px-20 py-16 sm:py-20 text-white">
      <div className="max-w-7xl mx-auto">
        {/* Card */}
        <div className="relative rounded-2xl overflow-hidden border border-white/30 shadow-[0_0_40px_rgba(255,255,255,0.15)]">

          {/* Background Image */}
          <div
            className="absolute inset-0 bg-cover bg-center grayscale"
            style={{
              backgroundImage: "url(/images/digitalsquare.png)",
            }}
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-black/60" />

          {/* Content */}
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 p-6 md:p-16 items-center">
            
            {/* Left */}
            <div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold underline underline-offset-8 mb-4 sm:mb-6">
                About Me
              </h2>
            </div>

            {/* Right */}
            <div className="text-sm sm:text-base md:text-lg leading-relaxed opacity-90">
              <p className="mb-4 sm:mb-6">
                I’m a Digital Marketer with a strong interest in Social Media Marketing ,
                Social Media Optimization and Email Marketing .
                I enjoy
                working on real-world marketing where strategies and marketing valued .
              </p>

              <p>
                I focus on writing structured content, improving visibility to audience and
                continuously learning modern Social Media Tricks .
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutMe;
