import React from "react";

const Hero = () => {
  return (
    <section className="w-full min-h-screen px-4 sm:px-6 lg:px-20 py-16 sm:py-24 text-white flex items-center">
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

        {/* ===== Left Content ===== */}
        <div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-light leading-tight">
            Hi , I am <br />
            <span className="text-5xl sm:text-6xl lg:text-7xl font-semibold">
              Piyush
            </span>
          </h1>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-light mt-4">
            I am a <span className="font-medium">Digital Marketer</span>
          </h2>

          <p className="mt-4 sm:mt-6 max-w-xl text-sm sm:text-base opacity-80 leading-relaxed">
            I’m a digital marketer with experience in creating and optimizing campaigns that improve brand visibility, engagement, and conversions across digital platforms.
          </p>

          
        </div>

        {/* ===== Right Image ===== */}
        <div className="flex justify-center lg:justify-end mt-8 lg:mt-0">
          <div
            className="w-56 h-72 sm:w-64 sm:h-80 lg:w-80 lg:h-96 rounded-2xl border border-white/40 bg-cover bg-center relative overflow-hidden"
            style={{
              backgroundImage: "url(/images/img.png)",
            }}
          >
            {/* overlay */}
            <div className="absolute inset-0 bg-black/20" />
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;
