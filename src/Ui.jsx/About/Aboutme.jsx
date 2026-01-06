import React from "react";

function Aboutme() {
  return (
    <section className="min-h-screen w-full bg-gradient-to-br from-black via-gray-900 to-black px-4 sm:px-6 md:px-10 pt-24 sm:pt-28 md:pt-32">
      
      {/* Heading */}
      <h2 className="text-white text-3xl sm:text-4xl font-medium underline underline-offset-8 text-center mb-14 sm:mb-20">
        About Me
      </h2>

      {/* Content */}
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12 md:gap-16">
        
        {/* Left Image */}
        <div className="w-[260px] h-[340px] sm:w-[300px] sm:h-[400px] md:w-[320px] md:h-[420px] rounded-xl overflow-hidden border border-white/20">
          <img
            src="/aboutme p.png"
            alt="Profile"
            className="w-full h-full object-cover grayscale"
          />
        </div>

        {/* Right Glass Card */}
        <div className="flex-1 w-full bg-white/10 backdrop-blur-xl border border-white/30 rounded-2xl p-6 sm:p-8 md:p-10">
          <p className="text-white/90 text-base sm:text-lg leading-relaxed underline underline-offset-4 decoration-white/40">
            <span className="block mb-4">
              Hey everyone, I’m a UI/UX Designer who enjoys creating simple and intuitive digital experiences.
            </span>

            <span className="block mb-4">
              I focus on understanding user needs and designing interfaces that feel clear, practical and easy to use.
            </span>

            <span className="block">
              I believe good design is a balance between usability and visual clarity.
            </span>
          </p>
        </div>

      </div>
    </section>
  );
}

export default Aboutme;
