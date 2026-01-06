import React from "react";

const projectsData = [
  {
    title: "QR Generator",
    image: "/images/wall.png",
    description:
      "A responsive QR code generator with instant preview, download functionality and a clean, user-friendly interface.",
    tech: ["HTML", "CSS", "JS", "REACT", "TAILWIND"],
    link: "#",
  },
  {
    title: "Be A Dealer",
    image: "/images/badimg.png",
    description:
      "A buy-and-sell property game with clear interactions, simple logic and a responsive user interface.",
    tech: ["HTML", "CSS", "JS", "REACT", "TAILWIND"],
    link: "#",
  },
];

function Rprojects() {
  return (
    <section className="w-full px-6 py-24 text-white">
      {/* Heading */}
      <h2 className="text-5xl font-semibold text-center underline underline-offset-8">
        Recent Projects →
      </h2>

      <p className="text-center text-sm opacity-70 mt-4 max-w-3xl mx-auto">
        A showcase of the projects I have worked on, highlighting my skills and
        experience in various technologies
      </p>

      {/* Cards */}
      <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl mx-auto">
        {projectsData.map((project, index) => (
          <div
            key={index}
            className="bg-[#1c1c1c] rounded-2xl p-6 border border-white/30 shadow-[0_0_30px_rgba(255,255,255,0.15)] flex flex-col"
          >
            {/* Image */}
            <div className="rounded-xl overflow-hidden border border-white/20">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-48 object-cover"
              />
            </div>

            {/* Content */}
            <h3 className="text-2xl mt-6 underline underline-offset-4">
              {project.title}
            </h3>

            <p className="text-sm opacity-80 mt-4 leading-relaxed">
              {project.description}
            </p>

            {/* Tech Stack */}
            <div className="flex flex-wrap gap-3 mt-6">
              {project.tech.map((tech, i) => (
                <span
                  key={i}
                  className="px-4 py-1 text-xs rounded-full border border-white/40 bg-black/40 hover:shadow-md hover:shadow-white/70 hover:scale-95"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Button */}
            <a
              href="http://localhost:5173/frontend/project"
              className="mt-8 inline-block text-center cursor-pointer duration-300 ease-in-out hover:underline shadow-md shadow-black/60 hover:shadow-lg hover:scale-90 bg-white text-black py-2 rounded-full text-sm font-medium hover:opacity-90 transition"
            >
              View Project
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Rprojects;
