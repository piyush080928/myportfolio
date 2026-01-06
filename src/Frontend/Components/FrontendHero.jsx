import React from "react";

const FrontendHero = () => {
  return (
    <section className="w-full min-h-screen px-4 sm:px-6 lg:px-20 py-20 sm:py-24 text-white flex items-center">
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

        {/* ===== Left Content ===== */}
        <div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-light leading-tight">
            Hi, I am <br />
            <span className="text-5xl sm:text-6xl lg:text-7xl font-semibold">
              Piyush
            </span>
          </h1>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-light mt-4">
            I am a <span className="font-medium">Frontend Developer</span>
          </h2>

          <p className="mt-4 sm:mt-6 max-w-xl text-sm sm:text-base opacity-80 leading-relaxed">
            A frontend developer focused on building modern, responsive web experiences. 
            I specialize in converting UI designs into high-quality code while ensuring smooth interactions, performance, and cross-device compatibility.
          </p>

          
        </div>

        {/* ===== Right Image ===== */}
        <div className="flex justify-center lg:justify-end mt-10 lg:mt-0">
          <div
            className="w-60 h-80 sm:w-72 sm:h-96 lg:w-80 lg:h-[440px] rounded-2xl border border-white/40 bg-cover bg-center relative overflow-hidden"
            style={{
              backgroundImage: "url(coderphoto.png)",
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

export default FrontendHero;
