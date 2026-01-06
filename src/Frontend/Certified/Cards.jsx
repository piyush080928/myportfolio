import React from "react";

function Cards() {
  const certificates = [
    {
      id: 1,
      title: "GETTING STARTED WITH FRONTEND",
      description:
        "Learned user-centered design principles, usability testing and design thinking fundamentals.",
      link: "https://www.coursera.org/account/accomplishments/verify/NTEBMS1SPNRW",
      img: "/images/frontendstart.png",
    },
    {
      id: 2,
      title: "DEVELOPING FRONTEND APPS WITH REACT",
      description:
        "Gained hands-on experience in React. Developed many apps with React + Vite.",
      link: "https://www.coursera.org/account/accomplishments/verify/V9ZTFMOSSFO4",
      img: "/images/frontendapps.png",
    },
    {
      id: 3,
      title: "INTRODUCTION TO SOFTWARE ENGINEERING",
      description: "Covered SOFTWARE ENGINEERING Fundamentals.",
      link: "https://www.coursera.org/account/accomplishments/verify/30IYX2F0HT2S",
      img: "/images/software.png",
    },
    {
      id: 4,
      title: "Developing Websites and Front-Ends with Bootstrap",
      description:
        "Built component-based UIs using React with hooks and routing concepts.",
      link: "https://www.coursera.org/account/accomplishments/verify/KSHIBN5ZXOVR",
      img: "/images/bootstrap.png",
    },
  ];

  return (
    <section className="w-full px-4 sm:px-6 lg:px-20 py-16 sm:py-24 text-white">
      {/* Heading */}
      <h2 className="text-3xl sm:text-4xl lg:text-5xl text-center underline underline-offset-8 mb-12 sm:mb-16">
        Credentials
      </h2>

      {/* Learning Milestones */}
      <div className="max-w-6xl mx-auto">
        <h3 className="text-2xl sm:text-3xl mb-8 sm:mb-10 underline underline-offset-4">
          Learning Milestones
        </h3>

        {/* Certificates Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {certificates.map((cert) => (
            <div
              key={cert.id}
              className="border border-white/30 rounded-2xl p-4 sm:p-6 bg-black/40 shadow-md shadow-white/20 hover:shadow-lg transition-all duration-500"
            >
              {/* Image */}
              <div className="bg-white rounded-lg p-4 mb-4 flex justify-center items-center">
                <img
                  src={cert.img}
                  alt={cert.title}
                  className="w-24 sm:w-28 md:w-32 transition-transform duration-500 ease-in-out hover:scale-90 cursor-pointer"
                />
              </div>

              {/* Title */}
              <h4 className="font-semibold mb-2 text-sm sm:text-base">{cert.title}</h4>

              {/* Description */}
              <p className="text-xs sm:text-sm opacity-80 mb-4 sm:mb-6">
                {cert.description}
              </p>

              {/* View Button */}
              <a
                href={cert.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block text-center px-4 sm:px-6 py-1 sm:py-2 rounded-full bg-white text-black text-xs sm:text-sm font-medium hover:bg-gray-200 hover:underline transition-all duration-300 ease-in-out"
              >
                View
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* Ongoing Learning */}
      <div className="max-w-6xl mx-auto mt-16 sm:mt-24">
        <h3 className="text-2xl sm:text-3xl underline underline-offset-4 mb-6 sm:mb-10">
          Ongoing Learning
        </h3>

        <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-10">
          {/* Meta Logo */}
          <div className="bg-[#e5e5e5] p-6 sm:p-10 rounded-xl flex-shrink-0">
            <img src="/images/metalogo.png" alt="Meta" className="w-32 sm:w-40" />
          </div>

          {/* Description */}
          <div className="border border-white/30 rounded-xl p-4 sm:p-6 flex-1">
            <p className="text-xs sm:text-sm opacity-90 leading-relaxed">
              Currently expanding my skills through upcoming certifications from
              Meta, with a strong focus on frontend development and digital
              product experience. All courses are hands-on and project-based.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Cards;
