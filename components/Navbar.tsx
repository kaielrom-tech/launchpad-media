"use client";
import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b">
      <nav className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="font-semibold text-xl text-teal-600">
          LaunchPad Media
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6 text-sm">
          <Link href="/" className="hover:text-teal-600">Home</Link>
          <Link href="/services" className="hover:text-teal-600">Services</Link>
          <Link href="/about" className="hover:text-teal-600">About</Link>
          <Link href="/contact" className="hover:text-teal-600">Contact</Link>
        </div>

        {/* Get a Quote button (desktop only) */}
        <Link
          href="/contact"
          className="hidden md:inline-flex items-center rounded-xl border border-teal-600 px-3 py-1.5 text-sm font-medium text-teal-700 hover:bg-teal-50"
        >
          Get a Quote
        </Link>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 rounded-md text-gray-700 hover:bg-gray-100"
          aria-label="Toggle menu"
        >
          {/* Simple Hamburger Icon */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            {isOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-white border-t shadow-md animate-slideDown">
          <div className="flex flex-col items-center py-4 space-y-4">
            <Link href="/" className="hover:text-teal-600" onClick={() => setIsOpen(false)}>Home</Link>
            <Link href="/services" className="hover:text-teal-600" onClick={() => setIsOpen(false)}>Services</Link>
            <Link href="/about" className="hover:text-teal-600" onClick={() => setIsOpen(false)}>About</Link>
            <Link href="/contact" className="hover:text-teal-600" onClick={() => setIsOpen(false)}>Contact</Link>
            <Link
              href="/contact"
              className="inline-flex items-center rounded-xl border border-teal-600 px-3 py-1.5 text-sm font-medium text-teal-700 hover:bg-teal-50"
              onClick={() => setIsOpen(false)}
            >
              Get a Quote
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}