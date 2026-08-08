"use client";

import Logo from "./logo";

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden">

      {/* Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src="/videos/luxury.mp4" type="video/mp4" />
      </video>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/75"></div>

      {/* Hero */}
      <div className="relative z-10 flex min-h-screen items-center justify-center px-6 pt-32 md:pt-36">

        <div className="max-w-5xl text-center">

          <Logo />

          {/* Brand Identity */}

          <div className="mt-10 flex justify-center">

            <div className="inline-flex items-center gap-3 rounded-full border border-yellow-500/20 bg-black/40 backdrop-blur-md px-6 py-3">

              <span className="h-2 w-2 rounded-full bg-yellow-500"></span>

              <p className="text-[11px] md:text-sm uppercase tracking-[0.35em] text-yellow-400">

                Luxury Interiors • Architectural Art • Bespoke Furniture

              </p>

            </div>

          </div>

          {/* Heading */}

          <h1 className="mt-8 text-3xl md:text-5xl font-light text-white leading-tight">

            Inspired by Art.

            <br />

            <span className="gold font-semibold">

              Defined by Excellence.

            </span>

          </h1>

          {/* Description */}

          <p className="mt-8 max-w-2xl mx-auto text-lg md:text-xl text-gray-300 leading-9">

            At Dove DEcor International, we transform ideas into timeless
            interiors through architectural artistry, bespoke furniture,
            and premium finishing—creating elegant spaces that inspire,
            enrich everyday living, and stand the test of time.

          </p>

          {/* Buttons */}

          <div className="mt-14 flex flex-col sm:flex-row justify-center gap-6">

            <button className="rounded-full bg-yellow-500 px-10 py-4 font-semibold text-black transition duration-300 hover:bg-yellow-400">

              Discover Our Portfolio

            </button>

            <button className="rounded-full border border-yellow-500 px-10 py-4 font-semibold text-yellow-400 transition duration-300 hover:bg-yellow-500 hover:text-black">

              Begin Your Journey

            </button>

          </div>

          {/* Quote */}

          <div className="mt-20">

            <div className="mx-auto mb-6 h-[2px] w-24 rounded-full bg-yellow-500"></div>

            <p className="mx-auto max-w-2xl italic text-gray-400">

              "Every detail is thoughtfully crafted to create spaces of
              lasting beauty, timeless elegance, and exceptional quality."

            </p>

          </div>

        </div>

      </div>

    </section>
  );
}