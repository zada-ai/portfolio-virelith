"use client";

import Navbar from "../navbar/page";
import Footer from "../footer/page";
import { useState, useEffect } from "react";
import { Rajdhani } from "next/font/google";

const rajdhani = Rajdhani({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export default function PrivacyPolicy() {
  const [dots, setDots] = useState<{top: number, left: number}[]>([]);

  useEffect(() => {
    const newDots = [...Array(180)].map(() => ({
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

      <section className="relative min-h-screen bg-black text-white px-8 py-20 overflow-hidden">
        
        {/* Background Dots */}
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

        {/* Content */}
        <div className="relative z-10 max-w-4xl mx-auto">

          <h1
  className={`shine-text flex justify-center text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[1.1] tracking-tight ${rajdhani.className}`}
>
  Privacy Policy
</h1>
          <p className="text-gray-400 mb-8">
            Last Updated: May 2026
          </p>

          <div className="space-y-10 text-gray-300 leading-relaxed">

            <div>
              <h2 className="text-2xl font-semibold mb-4">
                Information We Collect
              </h2>
              <p>
                We may collect personal information such as your name,
                email address, phone number, and project details when
                you contact us or use our services.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-semibold mb-4">
                How We Use Your Information
              </h2>
              <p>
                Your information is used to provide services, improve user
                experience, communicate with clients, and manage projects
                effectively.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-semibold mb-4">
                Data Protection
              </h2>
              <p>
                We take reasonable security measures to protect your
                personal information and prevent unauthorized access.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-semibold mb-4">
                Third-Party Services
              </h2>
              <p>
                We may use trusted third-party tools and services such
                as analytics, payment systems, and automation platforms.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-semibold mb-4">
                Contact Us
              </h2>
              <p>
                If you have questions regarding this Privacy Policy,
                feel free to contact us anytime.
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