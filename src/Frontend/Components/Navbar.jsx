import { NavLink, useNavigate } from "react-router-dom";
import { FaLinkedin, FaGithub } from "react-icons/fa";
import { IoIosArrowRoundBack } from "react-icons/io";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import React, { useState } from "react";

function Navbar() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const navClass = ({ isActive }) =>
    isActive
      ? "bg-white text-black px-4 py-1 rounded-full underline transition"
      : "text-white/70 hover:text-white transition";

  return (
    <nav className="w-full px-4 sm:px-10 pt-6 flex items-center justify-between relative z-50">
      
      {/* Left */}
      <div className="flex items-center gap-3">
        <IoIosArrowRoundBack
          onClick={() => navigate("/")}
          className="text-white cursor-pointer text-3xl"
        />
        <h1 className="text-gray-400 text-lg sm:text-xl tracking-wide">
          Frontend<span className="text-white font-semibold">Developer</span>
        </h1>
      </div>

      {/* Desktop Menu */}
      <div className="hidden lg:flex items-center gap-6 border border-white/30 rounded-full px-6 py-2">
        <NavLink to="/frontend" end className={navClass}>Dev</NavLink>
        <NavLink to="/frontend/mystack" className={navClass}>My Stack</NavLink>
        <NavLink to="/frontend/project" className={navClass}>Work</NavLink>
        <NavLink to="/frontend/certified" className={navClass}>Certified</NavLink>
        <NavLink to="/frontend/talk" className={navClass}>Let's Talk</NavLink>

        <a href="https://www.linkedin.com/in/piyush-choudhary-ab85a73a2" target="_blank">
          <FaLinkedin className="text-white hover:text-sky-300" />
        </a>
        <a href="https://github.com/piyush080928" target="_blank">
          <FaGithub className="text-white hover:text-white/60" />
        </a>
      </div>

      {/* Mobile Menu Button */}
      <button
        onClick={() => setOpen(!open)}
        className="lg:hidden text-white text-3xl"
      >
        {open ? <HiX /> : <HiMenuAlt3 />}
      </button>

      {/* Mobile Menu */}
      {open && (
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[90%] bg-black/90 backdrop-blur-xl border border-white/20 rounded-2xl p-6 flex flex-col gap-5 text-center lg:hidden">
          <NavLink onClick={() => setOpen(false)} to="/frontend" end className={navClass}>Dev</NavLink>
          <NavLink onClick={() => setOpen(false)} to="/frontend/mystack" className={navClass}>My Stack</NavLink>
          <NavLink onClick={() => setOpen(false)} to="/frontend/project" className={navClass}>Work</NavLink>
          <NavLink onClick={() => setOpen(false)} to="/frontend/certified" className={navClass}>Certified</NavLink>
          <NavLink onClick={() => setOpen(false)} to="/frontend/talk" className={navClass}>Let's Talk</NavLink>

          <div className="flex justify-center gap-6 pt-4">
            <a href="https://www.linkedin.com/in/piyush-choudhary-ab85a73a2" target="_blank">
              <FaLinkedin className="text-white text-xl" />
            </a>
            <a href="https://github.com/piyush080928" target="_blank">
              <FaGithub className="text-white text-xl" />
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
