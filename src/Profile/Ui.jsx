import React from "react";

import UiuxNavbar from "../Ui.jsx/Components/UiuxNavbar";
import UiuxHero from "../Ui.jsx/Components/Hero";
import Process from "../Ui.jsx/Components/Process";
import Services from "../Ui.jsx/Components/Services";
import Skills from "../Ui.jsx/Components/Skills";
import Footer from "../Ui.jsx/Footer/Footer";

function Ui() {
  return (
    <div
      className="
        min-h-screen
        w-full
        overflow-x-hidden
        bg-gradient-to-br from-gray-700 via-black to-gray-800
      "
    >
      {/* Navbar stays fixed across pages */}
      <UiuxNavbar />

      {/* Main content */}
      <main className="flex flex-col gap-24 sm:gap-32">
        <UiuxHero />
        <Process />
        <Services />
        <Skills />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default Ui;
