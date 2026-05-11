
"use client";

import Image from "next/image";
import { useState } from "react";

export default function Projects() {

  const [projects] = useState([
    {
      title: "E-commerce Store",
      tech: "Next.js + Stripe",
    },
    {
      title: "Portfolio Website",
      tech: "React + Tailwind",
    },
    {
      title: "Admin Dashboard",
      tech: "Next.js + APIs",
    },
    {
      title: "AI Chatbot",
      tech: "OpenAI API",
    },
    {
      title: "Mobile App",
      tech: "Flutter",
    },
    {
      title: "Scraping Tool",
      tech: "Python + BS4",
    },
    {
      title: "CRM System",
      tech: "MERN Stack",
    },
    {
      title: "Landing Page",
      tech: "Tailwind CSS",
    },
    {
      title: "Automation Flow",
      tech: "n8n / Zapier",
    },
  ]);

  return (
    <section className="px-8 py-24 bg-gray-950 text-white overflow-hidden">

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-14 items-center">

        {/* LEFT SIDE */}
        <div className="relative">

          {/* Glow */}
          <div className="absolute inset-0 bg-blue-600/20 blur-3xl rounded-full"></div>

          {/* Main Image */}
          <div className="relative border border-gray-800 rounded-3xl overflow-hidden h-[750px]">

            <Image
              src="/verithlogo.png"
              alt="Projects Image"
              fill
              className="object-cover hover:scale-105 transition duration-700"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/70 p-6 flex flex-col justify-end">

              <div className="mb-5">
                <span className="text-blue-400 text-sm font-medium">
                  OUR WORK
                </span>

                <h2 className="text-3xl font-bold mt-2">
                  Previous Projects
                </h2>

                <p className="text-gray-300 text-sm mt-2">
                  Some modern digital solutions we created for clients.
                </p>
              </div>

              {/* Projects Grid */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">

                {projects.map((project, index) => (
                  <div
                    key={index}
                    className="bg-white/10 border border-white/10 backdrop-blur-md rounded-2xl p-4 hover:bg-blue-600/20 hover:border-blue-500/30 transition duration-300 hover:scale-105 cursor-pointer"
                  >

                    <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 font-bold mb-3">
                      {index + 1}
                    </div>

                    <h4 className="font-semibold text-sm leading-tight">
                      {project.title}
                    </h4>

                    <p className="text-xs text-gray-300 mt-2">
                      {project.tech}
                    </p>

                  </div>
                ))}

              </div>

            </div>

          </div>

        </div>

        {/* RIGHT CONTENT */}
        <div>

          <span className="text-blue-400 font-medium">
            ABOUT US
          </span>

          <h2 className="text-4xl lg:text-5xl font-bold mt-4 leading-tight">
            We Build Modern Digital Solutions
          </h2>

          <p className="text-gray-400 mt-6 leading-relaxed text-lg">
            We help startups, creators, and businesses build powerful
            digital products with modern technologies and automation systems.
            From websites to mobile apps and AI workflows — we create
            scalable solutions that grow your business.
          </p>

          {/* Skills */}
          <div className="grid sm:grid-cols-2 gap-4 mt-8">

            <div className="p-4 rounded-2xl border border-gray-800 bg-gray-900 hover:border-blue-500/30 transition">
              <h4 className="font-semibold text-lg">
                Web Development
              </h4>

              <p className="text-gray-400 text-sm mt-2">
                Next.js, React.js, Tailwind CSS, APIs, dashboards & modern UI.
              </p>
            </div>

            <div className="p-4 rounded-2xl border border-gray-800 bg-gray-900 hover:border-blue-500/30 transition">
              <h4 className="font-semibold text-lg">
                App Development
              </h4>

              <p className="text-gray-400 text-sm mt-2">
                Flutter apps for Android & iOS with fast and smooth performance.
              </p>
            </div>

            <div className="p-4 rounded-2xl border border-gray-800 bg-gray-900 hover:border-blue-500/30 transition">
              <h4 className="font-semibold text-lg">
                AI Automation
              </h4>

              <p className="text-gray-400 text-sm mt-2">
                n8n, Make.com, Zapier, scraping tools & workflow automation.
              </p>
            </div>

            <div className="p-4 rounded-2xl border border-gray-800 bg-gray-900 hover:border-blue-500/30 transition">
              <h4 className="font-semibold text-lg">
                UI/UX Design
              </h4>

              <p className="text-gray-400 text-sm mt-2">
                Clean Figma designs focused on modern user experience.
              </p>
            </div>

          </div>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4 mt-10">

            <a href="https://portfoliosohaibmehmood.netlify.app/">
              <button className="px-8 py-4 rounded-full bg-blue-600 hover:bg-blue-700 transition font-medium">
                see the projects in detail 
              </button>
            </a>

            <a
              href="https://portfoliosohaibmehmood.netlify.app/"
              target="_blank"
            >
              <button className="px-8 py-4 rounded-full border border-gray-700 hover:border-gray-500 hover:bg-white/5 transition font-medium">
                View Portfolio
              </button>
            </a>

          </div>

        </div>

      </div>

    </section>
  );
}