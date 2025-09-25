export default function Footer() {
  return (
    <footer className="border-t mt-16 bg-gray-50">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 text-center text-sm text-gray-500 space-y-4">
        <p className="font-medium text-gray-600">
          © {new Date().getFullYear()} <a href="/" className="hover:text-teal-600">LaunchPad Media</a>. All rights reserved.
        </p>
        
        {/* Navigation Links */}
        <div className="flex justify-center gap-6">
          <a href="/about" className="hover:text-teal-600">About</a>
          <a href="/services" className="hover:text-teal-600">Services</a>
          <a href="/contact" className="hover:text-teal-600">Contact</a>
        </div>

        <p className="text-xs text-gray-400">
          Built with ❤️ to help small businesses grow online.
        </p>
      </div>
    </footer>
  );
}