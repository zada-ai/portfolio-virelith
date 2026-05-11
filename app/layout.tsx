import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Virelith - Automation Agency with AI Solutions",
  description: "We build powerful websites, mobile apps, AI automation and design solutions for startups, creators and businesses. Scalable digital products with modern technologies.",
  keywords: [
    "Web Development",
    "App Development",
    "AI Automation",
    "Full Stack Developer",
    "Next.js Developer",
    "React Developer",
    "WordPress Development",
    "UI/UX Design",
    "E-Commerce Solutions",
    "SEO Optimization",
    "Digital Solutions",
  ],
  creator: "Virelith",
  verification: {
    google: "C1L-yqnmSLDDJI6pyI6VBWy5YWPF8TOZnOdq-V4Mcfc",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://virelith.com",
    title: "Virelith - Automation Agency with AI Solutions",
    description: "We build powerful websites, mobile apps, AI automation and design solutions for startups, creators and businesses.",
    siteName: "Virelith",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}
        <link href="https://fonts.googleapis.com/css2?family=Rajdhani:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </body>
    </html>
  );
}
