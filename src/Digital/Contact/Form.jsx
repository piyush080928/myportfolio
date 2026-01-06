import React from "react";
import { FaLinkedin, FaGithub, FaWhatsapp } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

export default function Form() {
  return (
    <section className="w-full min-h-screen px-4 sm:px-10 py-20 text-white bg-gradient-to-br from-black via-gray-900 to-black">

      {/* HERO CARD */}
      <div
        className="relative max-w-6xl mx-auto rounded-2xl overflow-hidden border border-white/30 mb-16"
        style={{
          backgroundImage: "url(/images/wall_2.jpg)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="bg-black/60 p-6 sm:p-10 md:p-14">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-light underline underline-offset-8 mb-6 text-right">
            Let’s Talk
          </h1>

          <p className="text-base sm:text-lg opacity-90 max-w-2xl">
            Open for freelance, collaborations, project work, internships,
            remote job.
          </p>
        </div>
      </div>

      {/* GET IN TOUCH */}
      <div className="text-center mb-16">
        <h2 className="text-3xl sm:text-4xl font-light underline underline-offset-8">
          Get In Touch
        </h2>
        <p className="mt-2 text-sm opacity-80">Hire Me</p>
      </div>

      {/* CONTENT GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-14 max-w-6xl mx-auto">

        {/* LEFT CONTACTS */}
        <div className="space-y-5">

          {[
            {
              icon: <FaLinkedin />,
              text: "Let’s connect professionally",
              link: "https://www.linkedin.com/in/piyush-choudhary-ab85a73a2",
              btn: "Connect",
            },
            {
              icon: <FaGithub />,
              text: "View my projects & code",
              link: "https://github.com/piyush080928",
              btn: "View Profile",
            },
            {
              icon: <FaWhatsapp />,
              text: "Quick discussion & queries",
              link: "https://wa.me/919319786965?text=Hello%20I%20want%20to%20discuss%20a%20project",
              btn: "Chat",
            },
            {
              icon: <MdEmail />,
              text: "For detailed project inquiries",
              link: "mailto:piyush20080828@gmail.com?subject=Project%20Inquiry",
              btn: "Send Email",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="flex flex-col sm:flex-row gap-3 sm:gap-0 items-start sm:items-center justify-between bg-[#2f2f2f] p-4 rounded-xl border border-white/20"
            >
              <span className="flex items-center gap-2 text-sm sm:text-base">
                {item.icon}
                {item.text}
              </span>

              <a
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white text-black px-4 py-1 rounded-full text-sm hover:underline hover:bg-white/90 shadow-md shadow-black/50 w-full sm:w-auto text-center"
              >
                {item.btn}
              </a>
            </div>
          ))}

          <p className="text-xs opacity-70 mt-4">
            Phone Number : +91 9319786965 <br />
            Direct Call For Quick Discussion
          </p>
        </div>

        {/* RIGHT INFO */}
        <div>
          <h3 className="text-2xl sm:text-3xl font-semibold mb-4">
            Frontend Developer
          </h3>

          <p className="text-sm opacity-90 leading-relaxed mb-8 max-w-lg">
            I’m a Digital marketer , I can do Social Media Management , Social media optimisation , Email marketing and Content strategiest . I can share the right content to right audience and make your brand glow .
          </p>

          <hr className="opacity-30 mb-8" />

          <h4 className="text-xl sm:text-2xl font-semibold underline underline-offset-6 mb-6">
            Services
          </h4>

          <ul className="space-y-2 text-sm opacity-90">
            <li>• UI/UX Design</li>
            <li>• Web & App Design</li>
            <li>• Frontend Development</li>
            <li>• Digital Marketing Support</li>
            <li>• Video Editing</li>
            <li>• Content Strategy</li>
          </ul>

          <p className="text-xs opacity-70 mt-6">
            Fast turnaround and flexible delivery timelines based on project scope.
          </p>
        </div>
      </div>
    </section>
  );
}
