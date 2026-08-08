"use client";

import { ArrowRight } from "lucide-react";

const collections = [
  {
    title: "Furniture Collection",
    description:
      "Luxury kitchen cabinets, wardrobes, TV consoles, sofas, dining sets and bespoke furniture.",
    image: "/gallery/furniture.jpg",
  },
  {
    title: "Flooring Collection",
    description:
      "3D Epoxy, Metallic Epoxy, Flake Epoxy, Plain Epoxy, SPC Flooring and Luxury Tiles.",
    image: "/gallery/flooring.jpg",
  },
  {
    title: "Door Collection",
    description:
      "Wooden doors, security doors, metal doors and luxury epoxy doors.",
    image: "/gallery/doors.jpg",
  },
  {
    title: "Ceiling Collection",
    description:
      "POP ceilings, stretch ceilings, decorative ceilings and luxury ceiling concepts.",
    image: "/gallery/ceiling.jpg",
  },
  {
    title: "Wall Collection",
    description:
      "Feature walls, laser-cut panels, wall cladding, decorative mouldings and TV walls.",
    image: "/gallery/wall.jpg",
  },
  {
    title: "African Heritage",
    description:
      "Adire, Batik, sculptures, paintings, wall hangings and handcrafted artworks.",
    image: "/gallery/heritage.jpg",
  },
];

export default function DoveGallery() {
  return (
    <section
      id="gallery"
      className="py-28 px-6 bg-gradient-to-b from-[#0A0A0A] via-[#111111] to-black"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}

        <div className="text-center mb-20">

          <span className="uppercase tracking-[8px] text-[#D4AF37] text-sm">
            The Dove Gallery
          </span>

          <h2 className="mt-5 text-5xl md:text-7xl font-bold text-white">

            Luxury Collections

            <span className="block text-[#D4AF37]">
              Crafted For Every Space
            </span>

          </h2>

          <div className="w-32 h-1 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mx-auto mt-8 rounded-full"></div>

          <p className="mt-8 max-w-4xl mx-auto text-xl text-gray-300 leading-9">

            Explore our premium collections of bespoke furniture,
            flooring systems, decorative walls, handcrafted artworks,
            African heritage collections and architectural masterpieces.

          </p>

        </div>

        {/* Gallery */}

        <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-10">

          {collections.map((item, index) => (

            <div
              key={index}
              className="group overflow-hidden rounded-3xl bg-[#151515] border border-[#D4AF37]/20 hover:border-[#D4AF37] transition duration-500 shadow-2xl"
            >

              {/* Image */}

              <div className="overflow-hidden h-72">

                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                />

              </div>

              {/* Content */}

              <div className="p-8">

                <h3 className="text-3xl font-bold text-[#D4AF37]">

                  {item.title}

                </h3>

                <p className="mt-5 text-gray-300 leading-8">

                  {item.description}

                </p>

                <button className="mt-8 flex items-center gap-3 text-[#D4AF37] font-semibold hover:gap-5 transition-all">

                  Explore Collection

                  <ArrowRight size={20} />

                </button>

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}