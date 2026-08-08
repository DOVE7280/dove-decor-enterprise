"use client";

import {
  Crown,
  Landmark,
  Palette,
} from "lucide-react";

export default function HeritageVault() {
  return (
    <section
      id="heritage"
      className="py-28 px-6 bg-gradient-to-b from-black via-[#0B0B0B] to-[#1A1A1A]"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}

        <div className="text-center mb-20">

          <span className="uppercase tracking-[8px] text-[#D4AF37] text-sm">
            Heritage Vault
          </span>

          <h2 className="mt-5 text-5xl md:text-7xl font-bold leading-tight text-white">

            Preserving
            <span className="block text-[#D4AF37]">
              African Heritage
            </span>

          </h2>

          <div className="w-32 h-1 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mx-auto mt-8 rounded-full"></div>

          <p className="mt-10 max-w-4xl mx-auto text-gray-300 text-xl leading-9">

            Dove DEcor International celebrates African royal heritage,
            architecture, Adire, Batik, handcrafted sculpture,
            traditional artistry and timeless craftsmanship through
            luxury interior design and cultural preservation.

          </p>

        </div>


        {/* Cards */}

        <div className="grid lg:grid-cols-3 gap-10">

          {/* Card 1 */}

          <div className="rounded-3xl border border-[#D4AF37]/20 bg-[#111111] p-10 hover:border-[#D4AF37] hover:-translate-y-3 transition duration-500 shadow-2xl">

            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#8B6B2E] flex items-center justify-center mb-8">

              <Crown className="w-10 h-10 text-black" />

            </div>

            <h3 className="text-3xl font-bold text-[#D4AF37] mb-5">

              Royal Heritage

            </h3>

            <p className="text-gray-300 leading-8">

              Recognition, royal visits, cultural partnerships,
              photographs with traditional rulers,
              heritage projects and international cultural diplomacy.

            </p>

          </div>


          {/* Card 2 */}

          <div className="rounded-3xl border border-[#D4AF37]/20 bg-[#111111] p-10 hover:border-[#D4AF37] hover:-translate-y-3 transition duration-500 shadow-2xl">

            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#8B6B2E] flex items-center justify-center mb-8">

              <Landmark className="w-10 h-10 text-black" />

            </div>

            <h3 className="text-3xl font-bold text-[#D4AF37] mb-5">

              Architecture

            </h3>

            <p className="text-gray-300 leading-8">

              African palaces, historical monuments,
              luxury architecture,
              decorative finishes and indigenous
              craftsmanship preserved for future generations.

            </p>

          </div>


          {/* Card 3 */}

          <div className="rounded-3xl border border-[#D4AF37]/20 bg-[#111111] p-10 hover:border-[#D4AF37] hover:-translate-y-3 transition duration-500 shadow-2xl">

            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#8B6B2E] flex items-center justify-center mb-8">

              <Palette className="w-10 h-10 text-black" />

            </div>

            <h3 className="text-3xl font-bold text-[#D4AF37] mb-5">

              Art & Textile

            </h3>

            <p className="text-gray-300 leading-8">

              Premium Adire, Batik,
              wall hangings, sculptures,
              handmade artworks and luxury cultural collections
              available through Dove Gallery.

            </p>

          </div>

        </div>

      </div>
    </section>
  );
}