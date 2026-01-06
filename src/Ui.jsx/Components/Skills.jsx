import React from "react";

function Skills() {
  return (
    <section className="relative min-h-screen w-full flex items-center justify-center px-4 sm:px-6 lg:px-10 py-20">
      
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-600 via-black to-black"></div>

      <div className="relative z-10 w-full max-w-7xl">
        
        {/* Heading */}
        <h2 className="text-white text-3xl sm:text-4xl text-center mb-16 sm:mb-20">
          <span className="border-b-2 border-white pb-2">
            UI/UX Design – Skills
          </span>
        </h2>

        {/* Layout */}
        <div className="flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-20">
          
          {/* Core UX Skills */}
          <div className="w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-full bg-white/10 backdrop-blur-md border border-white/40 flex flex-col justify-center px-6 sm:px-8 lg:px-10 text-white shadow-lg hover:scale-[0.97] transition">
            <h3 className="text-lg sm:text-xl font-semibold mb-4 sm:mb-6 flex items-center gap-2">
              🧠 Core UX Skills
            </h3>
            <ul className="space-y-2 sm:space-y-3 text-sm sm:text-base text-white/85">
              <li>• User-centered design</li>
              <li>• User flows & information architecture</li>
              <li>• Wireframing (low & mid fidelity)</li>
              <li>• Usability-focused layouts</li>
            </ul>
          </div>

          {/* Center Tools */}
          <div className="text-center text-white">
            <h3 className="text-xl sm:text-2xl font-semibold flex items-center justify-center gap-2 mb-2 sm:mb-4">
              🛠 Tools
            </h3>
            <p className="text-base sm:text-lg text-white/80">
              Figma
            </p>
          </div>

          {/* UI Design Skills */}
          <div className="w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-full bg-white/10 backdrop-blur-md border border-white/40 flex flex-col justify-center px-6 sm:px-8 lg:px-10 text-white shadow-lg hover:scale-[0.97] transition">
            <h3 className="text-lg sm:text-xl font-semibold mb-4 sm:mb-6 flex items-center gap-2">
              🎨 UI Design Skills
            </h3>
            <ul className="space-y-2 sm:space-y-3 text-sm sm:text-base text-white/85">
              <li>• Visual hierarchy</li>
              <li>• Typography & spacing</li>
              <li>• Color systems</li>
              <li>• Component-based UI</li>
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Skills;
