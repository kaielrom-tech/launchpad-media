// components/Footer.tsx
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-16 border-t bg-gray-50">
      <div className="mx-auto max-w-6xl px-4 py-10 text-center text-sm text-gray-500 sm:px-6 lg:px-8 space-y-4">
        <p className="font-medium text-gray-600">
          © {new Date().getFullYear()}{" "}
          <Link href="/" className="hover:text-teal-600">
            LaunchPad Media
          </Link>
          . All rights reserved.
        </p>

        <nav className="flex justify-center gap-6" aria-label="Footer">
          <Link href="/about" className="hover:text-teal-600">About</Link>
          <Link href="/services" className="hover:text-teal-600">Services</Link>
          <Link href="/contact" className="hover:text-teal-600">Contact</Link>
        </nav>

        <p className="text-xs text-gray-400">
          Built with ❤️ to help small businesses grow online.
        </p>
      </div>
    </footer>
  );
}