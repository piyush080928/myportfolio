import React from "react";

const servicesData = [
  {
    title: "UI/UX Design",
    image: "/images/uisqaure.png",
  },
  {
    title: "Digital Marketing Support",
    image: "/images/digitalsquare.png",
  },
  {
    title: "Frontend Development",
    image: "/images/frontendsqaure.png",
  },
  {
    title: "Responsive Web Design",
    image: "/images/frontendbg.png",
  },
];

function Services() {
  return (
    <section className="w-full px-4 sm:px-6 lg:px-20 py-16 sm:py-24 text-white">
      {/* Heading */}
      <h2 className="text-4xl sm:text-5xl font-semibold text-center underline underline-offset-8">
        Services
      </h2>

      {/* Card */}
      <div className="mt-12 sm:mt-16 max-w-6xl mx-auto bg-[#1c1c1c] rounded-2xl p-6 sm:p-12 border border-white/30 shadow-[0_0_40px_rgba(255,255,255,0.15)]">
        
        <h3 className="text-3xl sm:text-4xl text-center mb-10 sm:mb-14 font-light">
          What I Do ?
        </h3>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-12 sm:gap-y-16 gap-x-10 sm:gap-x-20 place-items-center">
          {servicesData.map((service, index) => (
            <div
              key={index}
              className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6 text-center sm:text-left"
            >
              <img
                src={service.image}
                alt={service.title}
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl transition-transform duration-300 ease-in-out hover:scale-90 hover:shadow-md hover:shadow-white/60 object-cover border border-white/30"
              />
              <p className="text-lg sm:text-xl font-medium">{service.title}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
