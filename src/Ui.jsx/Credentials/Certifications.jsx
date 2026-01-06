import React from "react";

export default function Credentials() {
  return (
    <section className="w-full min-h-screen px-4 sm:px-10 py-20 text-white bg-black">

      {/* HEADING */}
      <h1 className="text-3xl sm:text-4xl md:text-5xl font-light underline underline-offset-8 mb-14">
        Certifications And Learning Milestones
      </h1>

      {/* CERTIFICATION CARD */}
      <div className="bg-[#4f4f4f] rounded-2xl p-5 sm:p-6 md:p-8 flex flex-col gap-6 max-w-6xl">

        {/* Certificate Image */}
        <div className="rounded-xl overflow-hidden border border-white/20">
          <img
            src="/images/uicertificate.png"
            alt="IBM UI UX Certificate"
            className="w-full object-cover"
          />
        </div>

        {/* Content */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">

          <div>
            <h2 className="text-xl sm:text-2xl font-semibold underline underline-offset-6 mb-3">
              IBM – UI/UX Design Certification
            </h2>

            <p className="text-sm opacity-90 max-w-3xl leading-relaxed">
              Completed a UI/UX Design certification from IBM, focusing on
              user-centered design principles, usability, interaction design
              and design thinking methodologies.
            </p>
          </div>

          {/* Right */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6">
            <img
              src="/images/ibmlogo.png"
              alt="IBM Logo"
              className="h-8 object-contain"
            />

            <a
              href="https://www.coursera.org/account/accomplishments/verify/NXWBWJ4KJIZ5"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-2 rounded-full bg-white text-black text-sm hover:underline hover:bg-gray-200 transition text-center"
            >
              View
            </a>
          </div>
        </div>
      </div>

      {/* ONGOING LEARNING */}
      <div className="mt-20 sm:mt-24">

        <h2 className="text-3xl sm:text-4xl font-light underline underline-offset-8 mb-8">
          Ongoing Learning
        </h2>

        <p className="text-sm opacity-80 mb-8">
          Google — UI/UX & Digital Design
        </p>

        <div className="flex flex-col md:flex-row items-start gap-8 md:gap-10">

          {/* Google Logo */}
          <div className="bg-[#e5e5e5] p-5 sm:p-6 rounded-xl">
            <img
              src="/images/googlelogo.png"
              alt="Google"
              className="h-14 sm:h-16 object-contain"
            />
          </div>

          {/* Description */}
          <div className="border border-white/40 rounded-xl p-5 sm:p-6 max-w-xl">
            <p className="text-sm leading-relaxed opacity-90">
              Currently expanding my skills through upcoming certifications
              from Google, with a strong focus on UI/UX design principles,
              digital product experience and real-world design problem solving.
            </p>
          </div>

        </div>
      </div>

    </section>
  );
}
