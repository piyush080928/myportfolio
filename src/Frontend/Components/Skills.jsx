import React from "react";

const skillsData = [
  {
    title: "Frontend",
    items: [
      { name: "HTML", logo: "/images/htmlogo.png" },
      { name: "CSS", logo: "/images/css.png" },
      { name: "JS", logo: "/images/jslogo.png" },
      { name: "REACT JS", logo: "/images/reactlogo.png" },
      { name: "REDUX", logo: "/images/reduxlogo.png" },
      { name: "TAILWIND", logo: "/images/tailwindlogo.png" },
      { name: "BOOTSTRAP", logo: "/images/bootstraplogo.png" },
    ],
  },
  {
    title: "Languages",
    items: [
      { name: "JavaScript", logo: "/images/jslogo.png" },
      { name: "TypeScript", logo: "/images/tslogo.png" },
    ],
  },
  {
    title: "Tools",
    items: [
      { name: "GitHub", logo: "/images/githublogo.png" },
      { name: "VS Code", logo: "/images/vscodelogo.png" },
      { name: "Vercel", logo: "/images/vercellogo.png" },
      { name: "Figma", logo: "/images/figmalogo.png" },
    ],
  },
];

function Skills() {
  return (
    <section className="w-full px-4 sm:px-6 lg:px-20 py-16 sm:py-24 text-white">
      {/* Heading */}
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-center underline underline-offset-8">
        SKILLS
      </h2>

      <p className="text-center text-xs sm:text-sm lg:text-base opacity-70 mt-4 max-w-2xl mx-auto">
        A collection of my technical skills and expertise honed through various projects and experiences
      </p>

      {/* Cards */}
      <div className="mt-12 sm:mt-16 space-y-8 sm:space-y-12 max-w-5xl mx-auto">
        {skillsData.map((section, i) => (
          <div
            key={i}
            className="bg-[#1c1c1c] rounded-2xl p-6 sm:p-10 border border-white/30 shadow-[0_0_20px_rgba(255,255,255,0.15)]"
          >
            <h3 className="text-2xl sm:text-3xl text-center mb-6 sm:mb-10 font-light">
              {section.title}
            </h3>

            <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
              {section.items.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-2 sm:gap-3 px-4 sm:px-6 py-2 sm:py-3 rounded-full border border-white/40 bg-black/40 hover:bg-white hover:text-black hover:scale-105 transition transform duration-300"
                >
                  <img
                    src={item.logo}
                    alt={item.name}
                    className="w-5 h-5 sm:w-6 sm:h-6 object-contain"
                  />
                  <span className="text-xs sm:text-sm font-medium">{item.name}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
