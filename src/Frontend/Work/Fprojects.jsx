import React from "react";

function Fprojects() {
  const Data = [
    {
      id: "qr-generator",
      title: "QR Code Generator",
      overview:
        "A responsive web-based QR code generator that allows users to generate, preview and download QR codes instantly with proper input validation and a clean user interface.",
      videoPlaceholder: "/images/qrvideo.mp4",
      links: {
        live: "https://makescanner.vercel.app/",
        github: "https://github.com/piyush080928/makescanner",
      },
      techStack: [
        "React",
        "Tailwind CSS",
        "React Hook Form",
        "Yup",
        "Framer Motion",
        "React Router",
        "React Toast",
      ],
      features: [
        {
          title: "Authentication Modal",
          description:
            "Login and signup functionality implemented using a clean modal-based authentication flow with form validation.",
        },
        {
          title: "Instant QR Generation",
          description:
            "Generate and preview QR codes instantly with a smooth and responsive user experience.",
        },
        {
          title: "Download & Access QR Codes",
          description:
            "Easily download generated QR codes and manage them in an organized layout.",
        },
        {
          title: "Responsive & Clean UI",
          description:
            "Fully responsive design with a minimal, modern and user-friendly interface.",
        },
      ],
      image: "/images/wall2.png",
    },
    {
      id: "btb-ecommerce",
      title: "BTB E-Commerce Platform",
      overview:
        "A full-featured e-commerce platform with authentication-based ordering, cart management, product search and a complete order flow.",
      videoPlaceholder: "/images/btbvideo.mp4",
      links: {
        live: "https://react-ecommerce-rhbl.vercel.app/",
        github: "https://github.com/piyush080928/react-ecommerce",
      },
      techStack: [
        "React",
        "Tailwind CSS",
        "Redux",
        "React Router",
        "Yup",
        "React Hook Form",
        "React Toast",
      ],
      features: [
        {
          title: "Authentication Based Orders",
          description:
            "Users must log in or sign up before placing an order.",
        },
        {
          title: "Add To Cart & View Details",
          description:
            "Add products to cart and manage quantities seamlessly.",
        },
        {
          title: "Search & Filter Products",
          description:
            "Smooth product search and filtering experience.",
        },
        {
          title: "Order Placement Flow",
          description:
            "Complete order placement with confirmation and validation.",
        },
      ],
      image: "/images/btb.png",
    },
    {
      id: "be-a-dealer",
      title: "Be A Dealer",
      overview:
        "A buy-and-sell strategy game where users start with virtual money and grow profits by smart trading.",
      videoPlaceholder: "/images/badvideo.mp4",
      links: {
        live: "https://be-a-dealer.vercel.app/",
        github: "https://github.com/piyush080928/be-a-dealer",
      },
      techStack: [
        "React",
        "Tailwind CSS",
        "Redux",
        "React Router",
        "Framer Motion",
        "React Toast",
      ],
      features: [
        {
          title: "Login & Signup System",
          description:
            "Secure authentication to start gameplay.",
        },
        {
          title: "Initial Balance",
          description:
            "Users start with ₹50,000 virtual money.",
        },
        {
          title: "Buy & Sell Strategy",
          description:
            "Buy low, sell high to increase profits.",
        },
        {
          title: "Interactive UI",
          description:
            "Smooth and engaging gameplay interface.",
        },
      ],
      image: "/images/LOGO_2.png",
    },
  ];

  return (
    <section className="w-full px-4 sm:px-6 lg:px-20 py-16 sm:py-24 text-white">
      <h2 className="text-3xl sm:text-4xl lg:text-5xl text-center underline underline-offset-8 mb-12 sm:mb-20">
        Featured Projects
      </h2>

      {Data.map((project) => (
        <div key={project.id} className="mb-20 sm:mb-32 max-w-6xl mx-auto">
          {/* PROJECT TITLE */}
          <h3 className="text-2xl sm:text-3xl mb-4 sm:mb-6 font-semibold">{project.title}</h3>

          {/* VIDEO */}
          <div className="w-full h-[280px] sm:h-[360px] md:h-[420px] bg-black rounded-xl overflow-hidden mb-6 sm:mb-10">
            <video
              src={project.videoPlaceholder}
              autoPlay
              muted
              loop
              playsInline
              className="w-full h-full object-cover"
            />
          </div>

          {/* OVERVIEW */}
          <p className="opacity-90 mb-4 sm:mb-6 max-w-3xl text-sm sm:text-base">
            {project.overview}
          </p>

          {/* LINKS */}
          <div className="flex flex-wrap gap-4 mb-6 sm:mb-8 underline text-sm sm:text-base">
            <a href={project.links.live} target="_blank" rel="noopener noreferrer">Live Demo</a>
            <a href={project.links.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          </div>

          {/* TECH STACK */}
          <div className="flex flex-wrap gap-2 sm:gap-3 mb-6 sm:mb-10">
            {project.techStack.map((tech, i) => (
              <span
                key={i}
                className="px-3 py-1 border rounded-full text-xs sm:text-sm hover:shadow-md hover:shadow-white/60 transition transform duration-300"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* FEATURES */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {project.features.map((feature, i) => (
              <div key={i} className="border border-white/30 rounded-xl p-4 sm:p-6 bg-black/30">
                <h4 className="font-semibold mb-1 sm:mb-2 text-sm sm:text-base">{feature.title}</h4>
                <p className="text-xs sm:text-sm opacity-80">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}

export default Fprojects;
