import React from "react";

function CaseHigh() {

  const caseStudies = [
    {
      id: 1,
      title: "QR Code Generator",
      description:
        "A minimal and user-friendly QR code generator designed to make creating QR codes fast and effortless. The interface focuses on clarity and simplicity, allowing users to generate and download QR codes with ease.",
      images: {
        left: ["/images/wall.png", "/images/wall2.jpg"],
        center: "/images/creator qr_4.png",
      },
      features: [
        { img: "/images/uihero.png", text: "Minimal QR generation interface focused on clarity and speed." },
        { img: "/images/qrlist.png", text: "Dedicated QR listing page to manage and scan saved QR codes." },
        { img: "/images/qrtesti.png", text: "Clean testimonial section to build trust and credibility." },
      ],
      uxHighlights: [
        { title: "Minimal Interface", text: "Distraction-free layout that keeps users focused on the main task." },
        { title: "Instant Preview & Download", text: "Users can generate, preview and download QR codes instantly." },
        { title: "Clear User Flow", text: "Input-first experience with immediate visual feedback." },
        { title: "Organized QR Access", text: "Structured layout for easy access and QR scanning." },
      ],
    },
    {
      id: 2,
      title: "WRCE – WWE Card Battle Game",
      description:
        "WRCE is a WWE-inspired card battle game where players compete using wrestler cards. Each card carries unique power stats, and players battle to win prestigious championship belts through strategic gameplay.",
      images: {
        left: ["/images/wwehero.png", "/images/wwefooter.png"],
        center: "/images/wwecard.png",
      },
      features: [
        { img: "/images/wwehero.png", text: "Power-based card system with detailed wrestler statistics." },
        { img: "/images/wweplay.png", text: "Battle interface displaying real-time power comparison." },
        { img: "/images/wweWOMEN.png", text: "Championship belts as visual rewards and progression markers." },
      ],
      uxHighlights: [
        { title: "Power-Based Decisions", text: "Clear power stats help players make strategic card choices." },
        { title: "Belt Progression System", text: "Belts visually represent achievement and progression." },
        { title: "Instant Match Feedback", text: "Immediate results showing winner, power difference and rewards." },
        { title: "Immersive Wrestling UI", text: "Bold visuals and dark theme enhance the wrestling experience." },
      ],
    },
    {
      id: 3,
      title: "BAD – Be A Dealer (Property Trading Game)",
      description:
        "BAD (Be A Dealer) is a game-based property trading experience where users buy and sell virtual properties. The interface focuses on decision-making, risk evaluation and profit-based strategies in an engaging and interactive way.",
      images: {
        left: ["/images/badimg.png", "/images/badabout.png"],
        center: "/images/LOGO_2.png",
      },
      features: [
        { img: "/images/badproperties.png", text: "Property cards displaying price, value trends and ownership." },
        { img: "/images/badbuy.png", text: "Simple and fast buy & sell flow designed for smooth gameplay." },
        { img: "/images/baddashboard.png", text: "Real-time balance updates with profit and loss indicators." },
      ],
      uxHighlights: [
        { title: "Game-Driven Property UI", text: "Each property is presented as a clear, engaging visual card." },
        { title: "Simplified Trading Flow", text: "Minimal steps for buying and selling properties." },
        { title: "Clear Financial Feedback", text: "Instant visual cues for profit, loss and balance changes." },
        { title: "Strategic Dealer Experience", text: "Encourages users to think like real property dealers." },
      ],
    },
  ];

  return (
    <section className="w-full px-4 sm:px-6 lg:px-10 py-12 sm:py-20 text-white">

      <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-center underline underline-offset-8 mb-12 sm:mb-16">
        Case Studies
      </h2>

      {caseStudies.map((study) => (
        <div key={study.id} className="mb-20 sm:mb-32">

          {/* Case Study Card */}
          <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 bg-[#6f6f6f] rounded-2xl p-4 sm:p-6 md:p-8">
            
            {/* Left Images */}
            <div className="flex flex-row lg:flex-col gap-2 sm:gap-4 w-full lg:w-1/3">
              {study.images.left.map((img, i) => (
                <div
                  key={i}
                  className="h-32 sm:h-40 lg:h-40 rounded-xl bg-cover bg-center"
                  style={{ backgroundImage: `url(${img})` }}
                />
              ))}
            </div>

            {/* Right Content */}
            <div className="flex-1">
              <h3 className="text-xl sm:text-2xl md:text-2xl font-semibold mb-2 sm:mb-3">{study.title}</h3>
              <p className="text-sm sm:text-base md:text-sm opacity-90 leading-relaxed mb-4 sm:mb-6">
                {study.description}
              </p>

              <hr className="opacity-30 mb-4 sm:mb-6" />

              {/* Features */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 text-sm sm:text-base">
                {study.features.map((feature, i) => (
                  <div key={i} className="flex gap-2 sm:gap-3 items-center">
                    <div
                      className="w-20 h-12 sm:w-28 sm:h-16 rounded bg-cover bg-center flex-shrink-0"
                      style={{ backgroundImage: `url(${feature.img})` }}
                    />
                    <p className="text-xs sm:text-sm">{feature.text}</p>
                  </div>
                ))}
              </div>

              <button className="mt-4 sm:mt-6 bg-white text-black px-3 sm:px-4 py-1 sm:py-2 rounded-full shadow-md shadow-black/50 hover:bg-white/90 hover:underline transition-all duration-300 text-xs sm:text-sm">
                <a href="https://www.behance.net/piyusharar" target="_blank" rel="noopener noreferrer">
                  View
                </a>
              </button>
            </div>
          </div>

          {/* UX Highlights */}
          <div className="mt-8 sm:mt-12 text-center">
            <span className="px-3 py-1 border bg-white/20 rounded-full text-xs sm:text-sm opacity-80">
              Design Highlights
            </span>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-light underline underline-offset-8 mt-4 sm:mt-6">
              UX Highlights
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-8 mt-6 sm:mt-14 items-center">

              {/* Left */}
              <div className="space-y-4 sm:space-y-8">
                {study.uxHighlights.slice(0, 2).map((item, i) => (
                  <div key={i} className="bg-[#e5e5e5] text-black p-4 sm:p-6 rounded-xl">
                    <h4 className="font-semibold mb-1 sm:mb-2">{item.title}</h4>
                    <p className="text-xs sm:text-sm">{item.text}</p>
                  </div>
                ))}
              </div>

              {/* Center Image */}
              <div className="flex justify-center my-4 sm:my-0">
                <div className="bg-black p-4 sm:p-6 rounded-2xl border border-white">
                  <img
                    src={study.images.center}
                    alt={`${study.title} illustration`}
                    className="w-32 sm:w-48 h-32 sm:h-48"
                  />
                </div>
              </div>

              {/* Right */}
              <div className="space-y-4 sm:space-y-8">
                {study.uxHighlights.slice(2, 4).map((item, i) => (
                  <div key={i} className="bg-[#e5e5e5] text-black p-4 sm:p-6 rounded-xl">
                    <h4 className="font-semibold mb-1 sm:mb-2">{item.title}</h4>
                    <p className="text-xs sm:text-sm">{item.text}</p>
                  </div>
                ))}
              </div>

            </div>
          </div>

        </div>
      ))}

    </section>
  );
}

export default CaseHigh;
