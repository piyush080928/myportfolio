import React from "react";

function AboutWork() {
  return (
    <section className="w-full min-h-screen bg-gradient-to-br from-black via-gray-900 to-black px-4 sm:px-6 lg:px-20 pt-20 sm:pt-24">
      
      {/* Top Banner */}
      <div
        className="relative w-full h-48 sm:h-56 md:h-64 rounded-md overflow-hidden border border-white/40"
        style={{
          backgroundImage: "url(/images/frontendbg.png)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/60"></div>

        {/* Title */}
        <div className="relative z-10 h-full flex items-center px-6 sm:px-10">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-medium underline underline-offset-8">
            My Work & Approach
          </h2>
        </div>
      </div>

      {/* Content Text */}
      <div className="max-w-5xl mx-auto mt-10 sm:mt-14 text-white/90 text-sm sm:text-base md:text-lg leading-relaxed space-y-4">
        <p>
          My work focuses on turning UI designs into functional and interactive web experiences. I pay close attention to layout, responsiveness and smooth user interactions.
        </p>

        <p>
          I’ve worked on projects involving website development, UI design and basic digital marketing,
        </p>

        <p>
          giving me a broader understanding of how products are built and presented online.
        </p>
      </div>

    </section>
  );
}

export default AboutWork;
