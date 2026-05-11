"use client";

import { useState, useEffect } from "react";

export default function Services() {
  const [active, setActive] = useState<{
    title: string;
    icon: string;
    image: string;
    desc: string;
    details: string;
  } | null>(null);

  const services = [
    {
      title: "Web Development",
      icon: "💻",
      image: "/Full stack.png",
      desc: "Modern responsive websites using Next.js, React.js, Tailwind CSS.",
      details:
        "We build scalable full-stack websites with dashboards, authentication, APIs, SEO optimization and high performance architecture.",
    },
    {
      title: "App Development",
      icon: "📱",
      image: "/app development.png",
      desc: "Android & iOS apps using Flutter & React Native.",
      details:
        "Cross-platform mobile apps with Firebase, push notifications, login systems, and modern UI/UX design.",
    },
    {
      title: "AI Automation",
      icon: "🤖",
      image: "/Ai automation.png",
      desc: "AI workflows, scraping tools, chatbots & automation systems.",
      details:
        "AI agents, automation workflows using n8n, Zapier, Make.com, OpenAI APIs and custom integrations.",
    },
    {
      title: "WordPress Development",
      icon: "🌐",
      image: "/wordpress.png",
      desc: "Custom WordPress websites & WooCommerce stores.",
      details:
        "SEO optimized WordPress sites with custom themes, plugins and full eCommerce setup.",
    },
    {
      title: "UI/UX & Graphic Design",
      icon: "🎨",
      image: "/Figma & Graphic design.png",
      desc: "Figma UI/UX, logos, branding, banners & creatives.",
      details:
        "We design modern UI/UX in Figma along with logos, branding identity, social media posts and marketing graphics.",
    },
    {
      title: "E-Commerce Solutions",
      icon: "🛒",
      image: "/Ecommerce solution.png",
      desc: "Online stores with payment & admin systems.",
      details:
        "Complete eCommerce platforms with cart, checkout, payment gateway and inventory system.",
    },
    {
      title: "SEO Optimization",
      icon: "📈",
      image: "/Seo.png",
      desc: "Rank your website on Google with SEO strategies.",
      details:
        "On-page SEO, technical SEO, keyword research, backlinks, and ranking strategies to grow your traffic.",
    },
    {
      title: "Video Editing",
      icon: "🎬",
      image: "/video.png",
      desc: "Professional video editing for ads, reels & YouTube.",
      details:
        "Cinematic video editing for social media, YouTube, ads, reels and brand promotion.",
    },
    {
      title: "Google & Facebook Ads",
      icon: "📢",
      image: "/Google ads or face ads.png",
      desc: "Run profitable ad campaigns for your business.",
      details:
        "High converting Google Ads & Facebook Ads campaigns to generate leads and sales.",
    },
  ];

  // ESC key close modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <section className="px-8 py-20 bg-gray-950 text-white">

      {/* Heading */}
      <div className="text-center mb-14">
        <h2 className="text-4xl font-bold">Our Services</h2>
        <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
          Click any service to view full details
        </p>
      </div>

      {/* Cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">

        {services.map((s, i) => (
          <div
            key={i}
            onClick={() => setActive(s)}
            className="
              cursor-pointer
              rounded-2xl
              border border-gray-800
              bg-gradient-to-b from-gray-900 to-gray-950
              hover:border-blue-500/50
              hover:-translate-y-2
              transition
              overflow-hidden
            "
          >

            {/* Image */}
            <img
              src={s.image}
              alt={s.title}
              className="w-full h-40 object-cover"
            />

            {/* Content */}
            <div className="p-6">

              <div className="text-3xl mb-3">{s.icon}</div>

              <h4 className="text-xl font-semibold mb-2">
                {s.title}
              </h4>

              <p className="text-gray-400 text-sm">
                {s.desc}
              </p>

            </div>

          </div>
        ))}

      </div>

      {/* MODAL */}
      {active && (
        <div
          className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 px-4"
          onClick={() => setActive(null)}
        >
          <div
            className="bg-gray-900 max-w-lg w-full rounded-2xl overflow-hidden border border-gray-800 relative"
            onClick={(e) => e.stopPropagation()}
          >

            {/* Close button */}
            <button
              onClick={() => setActive(null)}
              className="absolute right-4 top-3 text-2xl hover:text-red-400"
            >
              ✖
            </button>

            {/* Image */}
            <img
              src={active.image}
              alt={active.title}
              className="w-full h-52 object-cover"
            />

            {/* Content */}
            <div className="p-6">

              <h2 className="text-2xl font-bold mb-2">
                {active.title}
              </h2>

              <p className="text-gray-400 mb-3">
                {active.desc}
              </p>

              <p className="text-gray-300 leading-relaxed">
                {active.details}
              </p>
<a href="mailto:info@virelith.com">
              <button className="mt-5 w-full py-2 bg-blue-600 hover:bg-blue-500 rounded-xl transition">
                Contact Now
              </button>
</a>
            </div>

          </div>
        </div>
      )}

    </section>
  );
}