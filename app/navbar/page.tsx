"use client";

import { useState } from "react";
import { Rajdhani } from "next/font/google";
import { useRouter, usePathname } from "next/navigation";

const rajdhani = Rajdhani({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  const handleNavClick = (sectionId: string) => {
    setOpen(false);
    
    if (pathname === "/") {
      // Already on home page, just scroll
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }, 0);
    } else {
      // On another page, navigate to home with anchor
      router.push(`/#${sectionId}`);
    }
  };

  return (
    <header className="relative mx-4 sm:mx-8 lg:mx-20 xl:mx-40 mt-6 border border-gray-800 rounded-2xl bg-black/60 backdrop-blur-xl">

      {/* TOP NAV */}
      <div className="flex items-center justify-between px-5 sm:px-8 py-5">

        {/* LOGO */}
        <button
          onClick={() => handleNavClick("home")}
          className={`text-2xl font-bold tracking-wide text-white cursor-pointer ${rajdhani.className} bg-none border-none`}
        >
          Virelith
        </button>

        {/* DESKTOP NAV */}
        <nav className="hidden lg:flex items-center gap-8 text-sm text-gray-300">
          <button onClick={() => handleNavClick("home")} className="hover:text-white transition bg-none border-none cursor-pointer">
            Home
          </button>

          <button onClick={() => handleNavClick("services")} className="hover:text-white transition bg-none border-none cursor-pointer">
            Services
          </button>

          <a href="https://portfoliosohaibmehmood.netlify.app/#projects" className="hover:text-white transition">
            Portfolio
          </a>

          <button onClick={() => handleNavClick("about")} className="hover:text-white transition bg-none border-none cursor-pointer">
            About
          </button>

          <button onClick={() => handleNavClick("reviews")} className="hover:text-white transition bg-none border-none cursor-pointer">
            Contact
          </button>
        </nav>

        {/* RIGHT SIDE */}
        <div className="flex items-center gap-4">

          {/* DESKTOP BUTTON */}
          <a
            href="https://wa.me/923185648065?text=Hello"
            className="hidden lg:flex bg-blue-600 hover:bg-blue-700 transition text-white px-5 py-2 rounded-full text-sm"
          >
            Talk with us
          </a>

          {/* MOBILE MENU BUTTON */}
          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden text-white"
          >
            {open ? (
              /* CLOSE ICON */
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-7 h-7"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              /* HAMBURGER ICON */
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-7 h-7"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ${
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav className="flex flex-col px-5 pb-5 text-gray-300">

          <button onClick={() => handleNavClick("home")} className="py-3 border-b border-gray-800 hover:text-white block text-left bg-none border-none cursor-pointer w-full">
            Home
          </button>

          <button onClick={() => handleNavClick("services")} className="py-3 border-b border-gray-800 hover:text-white block text-left bg-none border-none cursor-pointer w-full">
            Services
          </button>

          <a href="https://portfoliosohaibmehmood.netlify.app/#projects" className="py-3 border-b border-gray-800 hover:text-white block">
            Portfolio
          </a>

          <button onClick={() => handleNavClick("about")} className="py-3 border-b border-gray-800 hover:text-white block text-left bg-none border-none cursor-pointer w-full">
            About
          </button>

          <button onClick={() => handleNavClick("reviews")} className="py-3 hover:text-white block text-left bg-none border-none cursor-pointer w-full">
            Contact
          </button>

          {/* MOBILE BUTTON */}
          <a
            href="https://wa.me/923185648065?text=Hello"
            className="mt-5 bg-blue-600 hover:bg-blue-700 transition text-white px-5 py-3 rounded-full text-center block"
          >
            Talk with us
          </a>
        </nav>
      </div>
    </header>
  );
}