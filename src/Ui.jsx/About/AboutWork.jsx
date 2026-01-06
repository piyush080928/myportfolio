import React from "react";

function AboutWork() {
  return (
    <section className="w-full min-h-screen bg-gradient-to-br from-black via-gray-900 to-black px-4 sm:px-6 md:px-10 pt-20 sm:pt-24">
      
      {/* Top Banner */}
      <div
        className="relative w-full h-[180px] sm:h-[200px] md:h-[220px] rounded-md overflow-hidden border border-white/40"
        style={{
          backgroundImage: "url(/images/uibg.png)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/60"></div>

        {/* Title */}
        <div className="relative z-10 h-full flex items-center px-4 sm:px-6 md:px-10">
          <h2 className="text-white text-3xl sm:text-4xl md:text-5xl font-medium underline underline-offset-8">
            My Work & Approach
          </h2>
        </div>
      </div>

      {/* Content Text */}
      <div className="max-w-5xl mt-10 sm:mt-14 text-white/90 text-base sm:text-lg leading-relaxed">
        <p className="mb-5 sm:mb-6">
          My approach to design starts with understanding the problem and the users behind it.
          Before jumping into visuals, I focus on structure, user flow and clarity.
          I design interfaces that guide users naturally and reduce confusion.
        </p>

        <p className="mb-5 sm:mb-6">
          I follow a simple design process — understanding the goal, creating user flows,
          wireframes and then moving to visual design.
          I pay close attention to spacing, typography and consistency to ensure a clean and usable interface.
        </p>

        <p>
          With a background in frontend development, I design with implementation in mind.
          This helps in creating designs that are practical, scalable and easy to translate into real products.
          My goal is to build experiences that are not only visually appealing but also functional and effective.
        </p>
      </div>

    </section>
  );
}

export default AboutWork;
