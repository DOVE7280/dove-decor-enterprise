"use client";

import {
  CalendarDays,
  Presentation,
  Palette,
  GraduationCap,
  Globe,
  ArrowRight,
} from "lucide-react";

const events = [
  {
    title: "Interior Finishing Masterclass",
    description:
      "Professional training covering POP ceilings, stretch ceilings, luxury finishing, wall designs and project execution.",
    icon: GraduationCap,
  },
  {
    title: "Adire & Batik Workshop",
    description:
      "Experience traditional African textile craftsmanship while learning modern production techniques.",
    icon: Palette,
  },
  {
    title: "Luxury Furniture Workshop",
    description:
      "Hands-on sessions on kitchen cabinets, wardrobes, TV consoles, luxury bars and bespoke furniture.",
    icon: Presentation,
  },
  {
    title: "International Exhibitions",
    description:
      "Showcasing Dove DEcor International's luxury interiors, furniture, artworks and African heritage to the world.",
    icon: Globe,
  },
  {
    title: "Architecture & Interior Events",
    description:
      "Participating in conferences, trade fairs and design exhibitions across Nigeria and internationally.",
    icon: CalendarDays,
  },
  {
    title: "Book Dove DEcor",
    description:
      "Invite Dove DEcor International to speak, exhibit or conduct workshops at your institution, company or event.",
    icon: Presentation,
  },
];

export default function Workshops() {
  return (
    <section
      id="workshops"
      className="py-28 px-6 bg-gradient-to-b from-[#111111] via-[#0A0A0A] to-black"
    >
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-20">

          <span className="uppercase tracking-[8px] text-[#D4AF37] text-sm">
            Workshops & Exhibitions
          </span>

          <h2 className="mt-5 text-5xl md:text-7xl font-bold text-white">
            Learn.
            <span className="block text-[#D4AF37]">
              Create. Inspire.
            </span>
          </h2>

          <div className="w-32 h-1 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mx-auto mt-8 rounded-full"></div>

          <p className="mt-8 max-w-4xl mx-auto text-xl text-gray-300 leading-9">
            Dove DEcor International shares knowledge through workshops,
            exhibitions and cultural experiences that celebrate innovation,
            craftsmanship and African heritage.
          </p>

        </div>

        <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8">

          {events.map((item, index) => {

            const Icon = item.icon;

            return (

              <div
                key={index}
                className="rounded-3xl bg-[#151515] border border-[#D4AF37]/20 p-8 hover:border-[#D4AF37] hover:-translate-y-2 transition-all duration-500 shadow-2xl"
              >

                <div className="w-16 h-16 rounded-full bg-[#D4AF37]/10 flex items-center justify-center mb-6">

                  <Icon className="text-[#D4AF37]" size={30} />

                </div>

                <h3 className="text-2xl font-bold text-[#D4AF37]">
                  {item.title}
                </h3>

                <p className="mt-5 text-gray-300 leading-8">
                  {item.description}
                </p>

                <button className="mt-8 flex items-center gap-3 text-[#D4AF37] font-semibold hover:gap-5 transition-all">

                  Learn More

                  <ArrowRight size={18} />

                </button>

              </div>

            );

          })}

        </div>

      </div>
    </section>
  );
}