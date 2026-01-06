import React, { useState } from "react";
import { Link } from "react-router-dom";

import Ui from "../assets/uiux sqaure.png";
import Frontend from "../assets/frontend dev sqaure.png";
import Digital from "../assets/digital marketer sqaure .png";

import UiBg from "../assets/ui bg img.png";
import FrontendBg from "../assets/frontend bg.png";
import DigitalBg from "../assets/digital marketer bg.png";

function Profiles() {
  const [active, setActive] = useState(null);

  const backgrounds = {
    ui: UiBg,
    frontend: FrontendBg,
    digital: DigitalBg,
  };

  return (
    <section
      className="relative min-h-screen w-full flex items-start transition-all duration-500 ease-in-out"
      style={{
        backgroundImage: active ? `url(${backgrounds[active]})` : undefined,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Default gradient */}
      {!active && (
        <div className="absolute inset-0 bg-gradient-to-br from-gray-700 via-black to-gray-800" />
      )}

      {/* Dark overlay */}
      {active && <div className="absolute inset-0 bg-black/60" />}

      {/* CONTENT */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-8 pt-12 sm:pt-20">
        {/* Heading */}
        <h1 className="text-white text-3xl sm:text-5xl font-semibold tracking-wide">
          PIYUSH
        </h1>

        <p className="text-gray-300 mt-2 sm:ml-8 text-base sm:text-lg">
          See me as
        </p>

        {/* Profiles */}
        <div className="mt-8 sm:mt-12 flex flex-col gap-6 sm:gap-10">
          
          {/* UI/UX */}
          <Link to="/ui">
            <div
              onMouseEnter={() => setActive("ui")}
              onMouseLeave={() => setActive(null)}
              className="flex items-center gap-4 sm:gap-6 cursor-pointer"
            >
              <img
                src={Ui}
                className="
                  w-32 h-20
                  sm:w-44 sm:h-28
                  rounded-lg
                  object-cover
                  border border-white/20
                  hover:border-white
                  transition-all
                "
                alt="UI UX"
              />

              <p
                className={`
                  text-white text-base sm:text-xl font-semibold tracking-wide
                  transition-all duration-300
                  ${active === "ui" ? "opacity-100 translate-x-0" : "opacity-0 sm:opacity-0 sm:-translate-x-2"}
                `}
              >
                UI/UX DESIGNER
              </p>
            </div>
          </Link>

          {/* Frontend */}
          <Link to="/frontend">
            <div
              onMouseEnter={() => setActive("frontend")}
              onMouseLeave={() => setActive(null)}
              className="flex items-center gap-4 sm:gap-6 cursor-pointer"
            >
              <img
                src={Frontend}
                className="
                  w-32 h-20
                  sm:w-44 sm:h-28
                  rounded-lg
                  object-cover
                  border border-white/20
                  hover:border-white
                  transition-all
                "
                alt="Frontend"
              />

              <p
                className={`
                  text-white text-base sm:text-xl font-semibold tracking-wide
                  transition-all duration-300
                  ${active === "frontend" ? "opacity-100 translate-x-0" : "opacity-0 sm:opacity-0 sm:-translate-x-2"}
                `}
              >
                FRONTEND DEVELOPER
              </p>
            </div>
          </Link>

          {/* Digital */}
          <Link to="/digital">
            <div
              onMouseEnter={() => setActive("digital")}
              onMouseLeave={() => setActive(null)}
              className="flex items-center gap-4 sm:gap-6 cursor-pointer"
            >
              <img
                src={Digital}
                className="
                  w-32 h-20
                  sm:w-44 sm:h-28
                  rounded-lg
                  object-cover
                  border border-white/20
                  hover:border-white
                  transition-all
                "
                alt="Digital"
              />

              <p
                className={`
                  text-white text-base sm:text-xl font-semibold tracking-wide
                  transition-all duration-300
                  ${active === "digital" ? "opacity-100 translate-x-0" : "opacity-0 sm:opacity-0 sm:-translate-x-2"}
                `}
              >
                DIGITAL MARKETER
              </p>
            </div>
          </Link>

        </div>
      </div>
    </section>
  );
}

export default Profiles;
