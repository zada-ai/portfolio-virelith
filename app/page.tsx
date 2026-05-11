"use client"
import { Rajdhani } from "next/font/google";
import Navbar from "./navbar/page";
import About from "./about/page";
import Reviews from "./review/page";
import Footer from "./footer/page";
import Project from "./Project/page";
const rajdhani = Rajdhani({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});
import Services from "./Service/page";
import { useState, useEffect } from "react";
export default function Home() {
  const [dots, setDots] = useState<{top: number, left: number}[]>([]);

  useEffect(() => {
    const newDots = [...Array(180)].map(() => ({
      top: Math.random() * 100,
      left: Math.random() * 100,
    }));
    setDots(newDots);
  }, []);

  return (
    <main className={` min-h-screen bg-black text-white`}>

      <Navbar />
      {/* HERO */}
      <section id="home" className="relative overflow-hidden bg-black text-white px-6 py-24 sm:py-32">
  
  {/* DOT BACKGROUND */}
  <div className="absolute inset-0 overflow-hidden">
    {dots.map((dot, i) => (
      <span
        key={i}
        className="absolute w-[2px] h-[2px] bg-gray-700 rounded-full"
        style={{
          top: `${dot.top}%`,
          left: `${dot.left}%`,
        }}
      />
    ))}
  </div>

  {/* BLUE GLOW */}
  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-blue-600/20 blur-[120px] rounded-full"></div>

  {/* CONTENT */}
  <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center text-center">
    
    {/* BADGE */}
    <div className="border shine-box border-gray-700 bg-white/5 backdrop-blur-md px-5 py-2 rounded-full text-sm text-gray-300 mb-8">
      Automation Agency ✦ AI Powered
    </div>

    {/* HEADING */}
   <h1
  className={`shine-text text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[1.1] tracking-tight ${rajdhani.className}`}
>
  Automation Agency
  <br />
  Beyond ✦ Limits.
  <br />
  Amplified With AI.
</h1>

    {/* TEXT */}
    <p className="text-gray-400 text-base sm:text-lg mt-8 max-w-2xl leading-relaxed">
      Design services at your fingertips. We build AI automations,
      websites, scalable systems, and next-generation digital products.
      Pause or cancel anytime.
    </p>

    {/* BUTTONS */}
   <div className="mt-10 flex   gap-4">
  
  {/* BUTTON 1 */}
  <button className="bg-blue-600 hover:bg-blue-700 transition px-8 py-4 rounded-full font-medium">
    Learn More 
  </button>

  {/* SHINE BUTTON */}
  <button className="shine-box relative border border-gray-700 hover:border-gray-500 hover:bg-white/5 transition px-8 py-4 rounded-full font-medium overflow-hidden">
    <a href="https://portfoliosohaibmehmood.netlify.app/">
    <span className="relative z-10">
      View Portfolio
    </span>
</a>
  </button>
</div>

  </div>
</section>

      {/* SERVICES */}
      <div id="services">
        <Services />
      </div>
      <div id="about">
        <About />
      </div>
      <div >
        <Project />
        </div>
      <div id="reviews">
        <Reviews />
      </div>
      {/* FOOTER */}
      <Footer />

    </main>
  );
}