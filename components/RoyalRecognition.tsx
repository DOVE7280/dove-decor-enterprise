"use client";

import {
  Crown,
  Award,
  Landmark,
  Globe,
  Users,
  ArrowRight,
} from "lucide-react";

const recognition = [
  {
    title: "Royal Recognition",
    description:
      "Royal visits, cultural recognition and memorable moments with traditional institutions including the Ooni of Ife.",
    image: "/recognition/ooni-01.jpg",
    icon: Crown,
  },
  {
    title: "Awards & Certificates",
    description:
      "Professional certifications, trade qualifications and recognitions earned through years of dedication.",
    image: "/recognition/award-01.jpg",
    icon: Award,
  },
  {
    title: "Heritage & Culture",
    description:
      "Preserving African heritage through architecture, Adire, Batik, sculptures and cultural craftsmanship.",
    image: "/recognition/heritage-01.jpg",
    icon: Landmark,
  },
  {
    title: "International Presence",
    description:
      "Building connections with international exhibitions, workshops and global design opportunities.",
    image: "/recognition/international-01.jpg",
    icon: Globe,
  },
  {
    title: "Leadership & Community",
    description:
      "Inspiring communities through mentorship, craftsmanship and professional development.",
    image: "/recognition/community-01.jpg",
    icon: Users,
  },
];

export default function Recognition() {
  return (
    <section
      id="recognition"
      className="py-28 px-6 bg-gradient-to-b from-[#111111] via-[#0B0B0B] to-black"
    >
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-20">

          <span className="uppercase tracking-[8px] text-[#D4AF37] text-sm">
            Honours • Heritage • Recognition
          </span>

          <h2 className="mt-5 text-5xl md:text-7xl font-bold text-white">
            Built On
            <span className="block text-[#D4AF37]">
              Excellence & Legacy
            </span>
          </h2>

          <div className="w-32 h-1 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mx-auto mt-8 rounded-full"></div>

          <p className="mt-8 max-w-4xl mx-auto text-xl text-gray-300 leading-9">
            Every achievement represents years of dedication to luxury
            craftsmanship, African heritage, innovation and professional
            excellence.
          </p>

        </div>

        <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8">

          {recognition.map((item, index) => {

            const Icon = item.icon;

            return (

              <div
                key={index}
                className="group rounded-3xl overflow-hidden bg-[#151515] border border-[#D4AF37]/20 hover:border-[#D4AF37] transition duration-500 shadow-2xl"
              >

                <div className="h-64 overflow-hidden">

                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                  />

                </div>

                <div className="p-8">

                  <div className="w-14 h-14 rounded-full bg-[#D4AF37]/10 flex items-center justify-center mb-6">

                    <Icon className="text-[#D4AF37]" size={28} />

                  </div>

                  <h3 className="text-2xl font-bold text-[#D4AF37]">

                    {item.title}

                  </h3>

                  <p className="mt-4 text-gray-300 leading-8">

                    {item.description}

                  </p>

                  <button className="mt-8 flex items-center gap-3 text-[#D4AF37] font-semibold hover:gap-5 transition-all">

                    Discover More

                    <ArrowRight size={18} />

                  </button>

                </div>

              </div>

            );

          })}

        </div>

      </div>
    </section>
  );
}