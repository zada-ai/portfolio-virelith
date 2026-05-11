"use client";

import Image from "next/image";

export default function About() {
  return (
    <section className="px-8 py-24 bg-gray-950 text-white">

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-14 items-center">

        {/* LEFT IMAGE */}
        <div className="relative">

          <div className="absolute inset-0 bg-blue-600/20 blur-3xl rounded-full"></div>

          <div className="relative border border-gray-800 rounded-3xl overflow-hidden">
            <Image
              src="/aboutus.jpg"
              alt="About Image"
              width={700}
              height={700}
              className="w-full h-full object-cover hover:scale-105 transition duration-500"
            />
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

            <div className="p-4 rounded-2xl border border-gray-800 bg-gray-900">
              <h4 className="font-semibold text-lg">
                Web Development
              </h4>

              <p className="text-gray-400 text-sm mt-2">
                Next.js, React.js, Tailwind CSS, APIs, dashboards & modern UI.
              </p>
            </div>

            <div className="p-4 rounded-2xl border border-gray-800 bg-gray-900">
              <h4 className="font-semibold text-lg">
                App Development
              </h4>

              <p className="text-gray-400 text-sm mt-2">
                Flutter apps for Android & iOS with fast and smooth performance.
              </p>
            </div>

            <div className="p-4 rounded-2xl border border-gray-800 bg-gray-900">
              <h4 className="font-semibold text-lg">
                AI Automation
              </h4>

              <p className="text-gray-400 text-sm mt-2">
                n8n, Make.com, Zapier, scraping tools & workflow automation.
              </p>
            </div>

            <div className="p-4 rounded-2xl border border-gray-800 bg-gray-900">
              <h4 className="font-semibold text-lg">
                UI/UX Design
              </h4>

              <p className="text-gray-400 text-sm mt-2">
                Clean Figma designs focused on modern user experience.
              </p>
            </div>

          </div>

          {/* BUTTONS */}
          <div className="flex flex-wrap gap-4 mt-10">

       < a href="mailto:virelithsoft@gmail.com">
    <button className="px-8 py-4 rounded-full bg-blue-600 hover:bg-blue-700 transition font-medium">
      Hire Me
    </button>
  </a>
  <a href="https://portfoliosohaibmehmood.netlify.app/">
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