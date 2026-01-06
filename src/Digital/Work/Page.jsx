import React from "react";

const SMOData = [
  {
    title: "Dashboard",
    image: "/images/smo.jpeg",
    desc: "Achieved 1M+ dashboard views by optimizing a professional Instagram account and improving organic reach.",
  },
  {
    title: "Views Growth",
    image: "/images/smo9.jpeg",
    desc: "Achieved strong growth in account views through consistent optimization and improved content visibility.",
  },
  {
    title: "Engagement Increase",
    image: "/images/smo6.jpeg",
    desc: "Increased audience engagement by improving content interaction, reach, and overall account performance.",
  },
];

const SMMData = [
  {
    views: "1M+ Views",
    image: "/images/1mreel.png",
    desc: "Achieved over 1 million views on reels through strategic content planning and trend-based execution.",
  },
  {
    views: "582K+ Views",
    image: "/images/582kreel.png",
    desc: "Generated 582K views on a single reel by optimizing hooks, timing, and audience targeting.",
  },
  {
    views: "389K+ Views",
    image: "/images/389kreel.png",
    desc: "Reached 389K views by leveraging engaging visuals and platform-driven reel strategies.",
  },
  {
    views: "300K+ Views",
    image: "/images/300kreel.png",
    desc: "Achieved 300K views through consistent posting and performance-focused content creation.",
  },
  {
    views: "80K+ Views",
    image: "/images/80kreel.png",
    desc: "Gained 80K views by improving reel reach, engagement, and content optimization.",
  },
];

function Page() {
  return (
    <section className="w-full px-4 sm:px-6 lg:px-20 py-16 sm:py-20 text-white">

      {/* SMO SECTION */}
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-center mb-8 sm:mb-12">
        SOCIAL MEDIA OPTIMIZATION
      </h2>

      <div className="bg-[#1c1c1c] rounded-2xl p-6 sm:p-10 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {SMOData.map((item, i) => (
            <div key={i} className="text-center sm:text-left space-y-4 flex flex-col items-center sm:items-start">
              <h3 className="text-xl font-medium">{item.title}</h3>
              <img
                src={item.image}
                alt={item.title}
                className="rounded-xl shadow-white/60 shadow-md hover:shadow-lg ease-in-out duration-500 transition-all w-full max-w-xs border border-white/20"
              />
              <p className="text-sm opacity-80">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="flex justify-center mt-8">
          <a
            href="https://www.instagram.com/wtf_qais28/"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-2 bg-white text-black rounded-full text-sm hover:underline hover:bg-white/80 shadow-md hover:shadow-lg transition-all duration-500"
          >
            View Acc
          </a>
        </div>
      </div>

      {/* SMM SECTION */}
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-center mt-16 sm:mt-24 mb-8 sm:mb-12">
        SOCIAL MEDIA MARKETING
      </h2>

      <div className="bg-[#1c1c1c] rounded-2xl p-6 sm:p-10 max-w-6xl mx-auto">
        <h3 className="text-2xl sm:text-3xl text-center mb-6 sm:mb-10">Reels Views</h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {SMMData.map((item, i) => (
            <div
              key={i}
              className="bg-black/40 p-6 rounded-xl text-center border shadow-white/60 shadow-md hover:shadow-lg ease-in-out duration-500 transition-all border-white/20"
            >
              <h4 className="text-lg sm:text-xl font-semibold mb-3">{item.views}</h4>
              <img
                src={item.image}
                alt={item.views}
                className="rounded-lg mx-auto mb-4 w-full max-w-xs"
              />
              <p className="text-sm sm:text-base opacity-80">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="flex justify-center mt-8">
          <a
            href="https://www.instagram.com/wtf_qais28/"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-2 bg-white text-black rounded-full text-sm hover:underline hover:bg-white/80 shadow-md hover:shadow-lg transition-all duration-500"
          >
            View Acc
          </a>
        </div>
      </div>
    </section>
  );
}

export default Page;
