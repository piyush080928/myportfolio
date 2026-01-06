import React from "react";

const servicesData = [
  {
    title: "Social Media Marketing",
    image: "/images/smm.png",
  },
  {
    title: "Social Media Optimisation",
    image: "/images/smo.png",
  },
  {
    title: "Email Marketing",
    image: "/images/email.png",
  },
  {
    title: "Content Strategist",
    image: "/images/content.png",
  },
];

function Services() {
  return (
    <section className="w-full px-4 sm:px-6 lg:px-20 py-16 sm:py-24 text-white">
      {/* Heading */}
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-center underline underline-offset-8">
        Services
      </h2>

      {/* Card */}
      <div className="mt-12 sm:mt-16 max-w-6xl mx-auto bg-[#1c1c1c] rounded-2xl p-8 sm:p-12 border border-white/30 shadow-[0_0_40px_rgba(255,255,255,0.15)]">
        
        <h3 className="text-2xl sm:text-3xl lg:text-4xl text-center mb-10 sm:mb-14 font-light">
          What I Do?
        </h3>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-12 sm:gap-y-16 gap-x-8 sm:gap-x-20 place-items-center">
          {servicesData.map((service, index) => (
            <div
              key={index}
              className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 text-center sm:text-left"
            >
              <img
                src={service.image}
                alt={service.title}
                className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-md hover:shadow-white/60 object-cover border border-white/30"
              />
              <p className="text-lg sm:text-xl font-medium mt-2 sm:mt-0">
                {service.title}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
