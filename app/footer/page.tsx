"use client";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";

export default function Footer() {
  const router = useRouter();
  const pathname = usePathname();

  const handleNavClick = (sectionId: string) => {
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
    <footer className="bg-black text-white border-t border-gray-800">

      <div className="max-w-7xl mx-auto px-8 py-16">

        <div className="grid md:grid-cols-4 gap-10">

          {/* LOGO + DESC */}
          <div>
            <h2 className="text-2xl font-bold">
              DevStudio
            </h2>

            <p className="text-gray-400 mt-4 leading-relaxed">
              We build modern websites, mobile apps, AI automation systems,
              and digital experiences for startups & businesses.
            </p>
          </div>

          {/* SERVICES */}
          <div>
            <h3 className="text-lg font-semibold mb-5">
              Services
            </h3>

            <ul className="space-y-3 text-gray-400">

              <li>
                <button onClick={() => handleNavClick("services")} className="hover:text-white transition bg-none border-none cursor-pointer text-left">
                  Web Development
                </button>
              </li>

              <li>
                <button onClick={() => handleNavClick("services")} className="hover:text-white transition bg-none border-none cursor-pointer text-left">
                  App Development
                </button>
              </li>

              <li>
                <button onClick={() => handleNavClick("services")} className="hover:text-white transition bg-none border-none cursor-pointer text-left">
                  AI Automation
                </button>
              </li>

              <li>
                <button onClick={() => handleNavClick("services")} className="hover:text-white transition bg-none border-none cursor-pointer text-left">
                  UI/UX Design
                </button>
              </li>

            </ul>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h3 className="text-lg font-semibold mb-5">
              Quick Links
            </h3>

            <ul className="space-y-3 text-gray-400">

              <li>
                <button onClick={() => handleNavClick("home")} className="hover:text-white transition bg-none border-none cursor-pointer text-left">
                  Home
                </button>
              </li>

              <li>
                <button onClick={() => handleNavClick("about")} className="hover:text-white transition bg-none border-none cursor-pointer text-left">
                  About
                </button>
              </li>

              <li>
                <button onClick={() => handleNavClick("services")} className="hover:text-white transition bg-none border-none cursor-pointer text-left">
                  Services
                </button>
              </li>

              <li>
                <button onClick={() => handleNavClick("reviews")} className="hover:text-white transition bg-none border-none cursor-pointer text-left">
                  Contact
                </button>
              </li>

            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h3 className="text-lg font-semibold mb-5">
              Contact
            </h3>

            <div className="space-y-3 text-gray-400">

              <p>Email: virelithsoft@email.com</p>

              <p>Phone: +1 (123) 456-7890</p>

              <p>Location: Remote</p>

            </div>

            {/* SOCIALS */}
            <div className="flex gap-4 mt-6">

              <Link
                href="https://www.facebook.com/profile.php?id=61585596736155"
                className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center hover:bg-blue-600 hover:border-blue-600 transition"
              >
                F
              </Link>

              <Link
                href="https://www.instagram.com/virelithsoft/"
                className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center hover:bg-pink-600 hover:border-pink-600 transition"
              >
                I
              </Link>

             

              <Link
                href="https://www.linkedin.com/company/virelith-soft/"
                className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center hover:bg-gray-700 transition"
              >
                G
              </Link>

            </div>

          </div>

        </div>

        {/* BOTTOM */}
        <div className="border-t border-gray-800 mt-14 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-gray-500 text-sm">
            © 2026 DevStudio. All rights reserved.
          </p>

          <div className="flex gap-6 text-sm text-gray-500">

   <Link
  href="/privacy"
  className="hover:text-white transition"
>
  Privacy Policy
</Link>

<Link
  href="/condition"
  className="hover:text-white transition"
>
  Terms & Conditions
</Link>
          </div>

        </div>

      </div>

    </footer>
  );
}