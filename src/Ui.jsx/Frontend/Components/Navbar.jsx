import { NavLink, useNavigate } from "react-router-dom";
import { FaLinkedin } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
import { IoIosArrowRoundBack } from "react-icons/io";
import React from "react";


function Navbar()  {
  const navigate = useNavigate();

  

  return (
    <nav className="w-full px-10 pt-6 flex items-center justify-between">
      
      {/* Left: Back + Logo */}
      <div className="flex items-center gap-4">
        
        {/* Back Button */}
       <IoIosArrowRoundBack onClick={() => navigate("/")} className="text-white cursor-pointer text-[30px]"></IoIosArrowRoundBack>
        {/* Logo */}
        <h1 className="text-gray-400 text-xl tracking-wide">
          Designer<span className="text-white font-semibold">Piyush</span>
        </h1>
      </div>

      {/* Right: Menu */}
      <div className="flex items-center gap-6 border border-white/30 rounded-full px-6 py-2">
        
        <NavLink
          to="/ui"
          end
          className={({isActive}) => 
          isActive ? "bg-white cursor-pointer duration-300 underline transition-all ease-in-out  hover:shadow-lg text-black px-4 py-1 rounded-full" : "text-white/70 hover:text-white"}
        >
          Designer
        </NavLink>

        <NavLink
          to="/ui/approach"
          className={({isActive}) => 
          isActive ? "bg-white cursor-pointer duration-300 underline transition-all ease-in-out  hover:shadow-lg text-black px-4 py-1 rounded-full" : "text-white/70 hover:text-white"}
        >
          My Approach
        </NavLink>

        <NavLink
          to="/ui/work"
          className={({isActive}) => 
          isActive ? "bg-white cursor-pointer underline duration-300 transition-all ease-in-out hover:shadow-lg text-black px-4 py-1 rounded-full" : "text-white/70 hover:text-white"}
        >
          Selected Work
        </NavLink>

        <NavLink
          to="/ui/credentials"
          className={({isActive}) => 
          isActive ? "bg-white cursor-pointer underline duration-300 transition-all ease-in-out hover:shadow-lg text-black px-4 py-1 rounded-full" : "text-white/70 hover:text-white"}
        >
         Credentials
        </NavLink>

        <NavLink
          to="/ui/contact"
          className={({isActive}) => 
          isActive ? "bg-white cursor-pointer underline duration-300 transition-all ease-in-out hover:shadow-lg text-black px-4 py-1 rounded-full" : "text-white/70 hover:text-white"}
        >
          Let's Talk
        </NavLink>

        <a href="www.linkedin.com/in/piyush-choudhary-ab85a73a2"><FaLinkedin className="text-white duration-300 transition-all ease-in-out cursor-pointer hover:text-sky-200"></FaLinkedin></a>
        <a href="https://github.com/piyush080928"><FaGithub className="text-white duration-300 transition-all ease-in-out cursor-pointer hover:text-white/50"></FaGithub></a>

      </div>
    </nav>
  );
};

export default Navbar;
