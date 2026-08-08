"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-black/30 backdrop-blur-2xl border-b border-yellow-500/10">

      <div className="max-w-7xl mx-auto px-6">

        <div className="flex items-center justify-between h-24">

          {/* Logo */}
          <Link
            href="/"
            className="group flex items-center gap-3 transition duration-500 hover:scale-105"
          >
            {/* Temporary Dove */}
            <div className="text-4xl text-yellow-400 transition duration-500 group-hover:-translate-y-1">
              𓅓
            </div>

            <div className="leading-none">

              <h1 className="text-3xl md:text-4xl font-bold gold">
                Dove <span>DEcor</span>
              </h1>

              <p className="mt-1 text-[10px] uppercase tracking-[0.45em] text-gray-400">
                INTERNATIONAL
              </p>

            </div>
          </Link>

          {/* Navigation */}

          <nav className="hidden lg:flex items-center gap-10">

            <Link
              href="/"
              className="text-gray-300 hover:text-yellow-400 transition duration-300"
            >
              Home
            </Link>

            <Link
              href="#services"
              className="text-gray-300 hover:text-yellow-400 transition duration-300"
            >
              Services
            </Link>

            <Link
              href="#projects"
              className="text-gray-300 hover:text-yellow-400 transition duration-300"
            >
              Projects
            </Link>

            <Link
              href="#ai-studio"
              className="text-gray-300 hover:text-yellow-400 transition duration-300"
            >
              AI Studio
            </Link>

            <Link
              href="#international"
              className="text-gray-300 hover:text-yellow-400 transition duration-300"
            >
              Global Reach
            </Link>

            <Link
              href="#contact"
              className="text-gray-300 hover:text-yellow-400 transition duration-300"
            >
              Contact
            </Link>

          </nav>

          {/* CTA */}

          <Link
            href="#contact"
            className="rounded-full bg-gradient-to-r from-yellow-500 to-yellow-300 px-7 py-3 font-semibold text-black shadow-lg transition duration-300 hover:scale-105 hover:shadow-yellow-500/30"
          >
            Get a Quote
          </Link>

        </div>

      </div>

    </header>
  );
}