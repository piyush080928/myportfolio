import React from "react";

function Rprojects() {
  return (
    <section className="w-full px-4 sm:px-6 py-20 bg-gradient-to-br from-black via-gray-900 to-black text-white">
      {/* Heading */}
      <h2 className="text-3xl sm:text-4xl font-light text-center underline underline-offset-8 mb-14 sm:mb-16">
        My Recent Projects
      </h2>

      {/* Project 1 */}
      <div className="flex flex-col md:flex-row items-center bg-[#777] rounded-2xl overflow-hidden mb-12">
        {/* Image */}
        <div
          className="w-full md:w-1/3 h-52 sm:h-56 md:h-64 bg-cover shadow-md shadow-black/50 bg-center"
          style={{
            backgroundImage: "url(/images/wall.png)",
          }}
        />

        {/* Content */}
        <div className="flex-1 p-6 sm:p-8 relative">
          <p className="text-base sm:text-lg leading-relaxed">
            A Clean And Simple QR Code Generator Designed For Ease Of Use,
            Allowing Users To Quickly Generate And Download QR Codes Through
            An Intuitive Interface.
          </p>

          <p className="mt-8 sm:mt-10 text-sm opacity-80">
            Designed & Developed By Me
          </p>

          <span className="block mt-6 sm:absolute sm:bottom-6 sm:right-8 transition duration-300 ease-in-out hover:underline cursor-pointer hover:text-sky-300">
            <a href="/ui/work">Read more →</a>
          </span>
        </div>
      </div>

      {/* Project 2 */}
      <div className="flex flex-col md:flex-row-reverse items-center bg-[#777] rounded-2xl overflow-hidden">
        {/* Image */}
        <div
          className="w-full md:w-1/3 h-52 sm:h-56 md:h-64 bg-cover shadow-md shadow-black/50 bg-center"
          style={{
            backgroundImage: "url(/images/LOGO_2.png)",
          }}
        />

        {/* Content */}
        <div className="flex-1 p-6 sm:p-8 relative">
          <p className="text-base sm:text-lg leading-relaxed">
            A Game-Based Interface Where Users Can Buy And Sell Properties
            Through An Interactive And Engaging User Experience.
          </p>

          <p className="mt-8 sm:mt-10 text-sm opacity-80">
            Designed & Developed By Me
          </p>

          <span className="block mt-6 sm:absolute sm:bottom-6 sm:left-8 transition duration-300 ease-in-out hover:underline cursor-pointer hover:text-sky-300">
            <a href="/ui/work">Read more →</a>
          </span>
        </div>
      </div>
    </section>
  );
}

export default Rprojects;
