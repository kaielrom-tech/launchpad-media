// components/Navbar.tsx
"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="text-xl font-semibold text-teal-600">
          LaunchPad Media
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-6 text-sm md:flex" aria-label="Primary">
          <Link href="/" className="hover:text-teal-600">Home</Link>
          <Link href="/services" className="hover:text-teal-600">Services</Link>
          <Link href="/about" className="hover:text-teal-600">About</Link>
          <Link href="/contact" className="hover:text-teal-600">Contact</Link>
        </nav>

        {/* Get a Quote (desktop only) */}
        <Link
          href="/contact"
          className="hidden items-center rounded-xl border border-teal-600 px-3 py-1.5 text-sm font-medium text-teal-700 hover:bg-teal-50 md:inline-flex"
        >
          Get a Quote
        </Link>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsOpen((v) => !v)}
          className="rounded-md p-2 text-gray-700 hover:bg-gray-100 md:hidden"
          aria-label="Toggle menu"
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
        >
          {/* Hamburger / Close */}
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none"
               viewBox="0 0 24 24" stroke="currentColor">
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div
          id="mobile-menu"
          className="animate-slideDown border-t bg-white shadow-md md:hidden"
          role="dialog"
          aria-modal="true"
        >
          <div className="flex flex-col items-center space-y-4 py-4">
            <Link href="/" className="hover:text-teal-600" onClick={() => setIsOpen(false)}>
              Home
            </Link>
            <Link href="/services" className="hover:text-teal-600" onClick={() => setIsOpen(false)}>
              Services
            </Link>
            <Link href="/about" className="hover:text-teal-600" onClick={() => setIsOpen(false)}>
              About
            </Link>
            <Link href="/contact" className="hover:text-teal-600" onClick={() => setIsOpen(false)}>
              Contact
            </Link>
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