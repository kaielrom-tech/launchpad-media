import "./globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "LaunchPad Media",
  description: "One-time media launch kits for small businesses: TikTok, Instagram, YouTube, and websites.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-white text-gray-800 antialiased flex flex-col min-h-screen`}>
        {/* ✅ Navbar on every page */}
        <Navbar />

        {/* ✅ Page content */}
        <main className="flex-grow">{children}</main>

        {/* ✅ Footer on every page */}
        <Footer />
      </body>
    </html>
  );
}

