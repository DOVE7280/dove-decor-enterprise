"use client";

import {
  GlobeAltIcon,
  BuildingOffice2Icon,
  SparklesIcon,
  HomeModernIcon,
  AcademicCapIcon,
  UserGroupIcon,
  RocketLaunchIcon,
} from "@heroicons/react/24/outline";

const regions = [
  {
    title: "Africa",
    icon: GlobeAltIcon,
    description:
      "Luxury interiors, bespoke furniture, architectural finishing, cultural collaborations, and premium craftsmanship.",
  },
  {
    title: "Europe",
    icon: BuildingOffice2Icon,
    description:
      "Design partnerships, exhibitions, luxury residential projects, commercial interiors, and creative innovation.",
  },
  {
    title: "Asia",
    icon: SparklesIcon,
    description:
      "Smart design, hospitality projects, luxury developments, furniture design, and artistic collaborations.",
  },
  {
    title: "Middle East",
    icon: HomeModernIcon,
    description:
      "Luxury villas, hospitality interiors, commercial developments, bespoke finishing, and premium lifestyles.",
  },
  {
    title: "North & South America",
    icon: UserGroupIcon,
    description:
      "Luxury homes, offices, bespoke furniture, cultural exchange, and international creative partnerships.",
  },
  {
    title: "Oceania",
    icon: AcademicCapIcon,
    description:
      "Contemporary luxury interiors, sustainable design, workshops, and innovative collaborations.",
  },
];

export default function InternationalPresence() {
  return (
    <section className="relative overflow-hidden bg-[#090909] py-28">

      {/* Decorative Background */}
      <div className="absolute inset-0 opacity-5 bg-[url('/world-map.svg')] bg-center bg-no-repeat bg-contain"></div>

      <div className="relative max-w-7xl mx-auto px-6">

        <div className="text-center mb-20">

          <div className="flex justify-center mb-6">
            <RocketLaunchIcon className="w-16 h-16 text-yellow-500" />
          </div>

          <h2 className="text-5xl lg:text-6xl gold mb-6">
            Global Reach
          </h2>

          <div className="w-32 h-1 bg-yellow-500 mx-auto rounded-full mb-8"></div>

          <p className="max-w-5xl mx-auto text-gray-400 text-lg leading-9">
            Dove DEcor International is committed to building meaningful
            partnerships across continents through luxury interior finishing,
            bespoke furniture, architectural décor, creative artwork,
            workshop exhibitions, cultural exchange, and world-class
            craftsmanship.
          </p>

        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-10">

          {regions.map((region) => {
            const Icon = region.icon;

            return (
              <div
                key={region.title}
                className="group relative rounded-3xl border border-yellow-600/20 bg-[#131313] p-10 transition-all duration-500 hover:-translate-y-3 hover:border-yellow-400 hover:shadow-[0_0_40px_rgba(234,179,8,0.18)]"
              >
                <div className="flex items-center justify-center w-20 h-20 rounded-full bg-yellow-500/10 border border-yellow-500/20 mb-8 mx-auto">

                  <Icon className="w-10 h-10 text-yellow-500 group-hover:scale-110 transition" />

                </div>

                <h3 className="gold text-3xl text-center mb-5">
                  {region.title}
                </h3>

                <p className="text-gray-400 leading-8 text-center">
                  {region.description}
                </p>

              </div>
            );
          })}

        </div>

        <div className="mt-24 rounded-3xl border border-yellow-600/20 bg-gradient-to-r from-yellow-900/20 via-black to-yellow-900/20 p-16 text-center">

          <h3 className="gold text-5xl mb-6">
            Building Luxury Beyond Borders
          </h3>

          <p className="max-w-4xl mx-auto text-gray-300 leading-9 text-lg mb-10">
            Whether you're planning a luxury residence, commercial development,
            hospitality project, creative workshop, exhibition, or international
            partnership, Dove DEcor International is ready to collaborate with
            excellence, professionalism, and timeless craftsmanship.
          </p>

          <button className="px-12 py-5 rounded-full bg-yellow-500 text-black font-bold text-lg hover:bg-yellow-400 hover:scale-105 transition-all duration-300">
            Start a Global Collaboration
          </button>

        </div>

      </div>

    </section>
  );
}