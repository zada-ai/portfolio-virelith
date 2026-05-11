"use client";

import Navbar from "../navbar/page";
import Footer from "../footer/page";
import { useState, useEffect } from "react";
import { Rajdhani } from "next/font/google";

const rajdhani = Rajdhani({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export default function TermsConditions() {
 const [dots, setDots] = useState<{ top: number; left: number; }[]>([]);

  useEffect(() => {       const newDots = [...Array(180)].map(() => ({
      top: Math.random() * 100,
      left: Math.random() * 100,
    }));
    setDots(newDots);
  }, []);




    return (
        <>
        <div className="bg-black">
        <Navbar />
      </div>
    <section className="min-h-screen bg-black text-white px-8 py-20">
<div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-blue-600/20 blur-[120px] rounded-full"></div>
      <div className="max-w-4xl mx-auto">
 <div className="absolute inset-0 overflow-hidden z-0">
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
        <h1
  className={`shine-text flex justify-center text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[1.1] tracking-tight ${rajdhani.className}`}
>
  Terms & Conditions
</h1>

        <p className="text-gray-400 mb-8">
          Last Updated: May 2026
        </p>

        <div className="space-y-10 text-gray-300 leading-relaxed">

          <div>
            <h2 className="text-2xl font-semibold mb-4">
              Acceptance of Terms
            </h2>

            <p>
              By accessing our website or using our services,
              you agree to follow these terms and conditions.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-4">
              Services
            </h2>

            <p>
              We provide web development, app development,
              AI automation, UI/UX design, and related digital services.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-4">
              Payments
            </h2>

            <p>
              Payments must be completed according to agreed
              project terms before final delivery.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-4">
              Intellectual Property
            </h2>

            <p>
              All project content, designs, and code remain protected
              unless ownership is transferred after project completion.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-4">
              Limitation of Liability
            </h2>

            <p>
              We are not responsible for damages, losses,
              or issues caused by third-party services or misuse.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-4">
              Contact
            </h2>

            <p>
              For questions regarding these Terms & Conditions,
              please contact us directly.
            </p>
          </div>

        </div>

      </div>
        <div className="relative z-10 py-15">
            <Footer />
        </div>

    </section>
</>
  );
}