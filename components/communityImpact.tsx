"use client";

import {
  Heart,
  Users,
  GraduationCap,
  Trees,
  Palette,
  ArrowRight,
} from "lucide-react";

const impact = [
  {
    title: "Empowering Young Artisans",
    description:
      "Creating opportunities for young craftsmen through practical training, mentorship and real-life project experience.",
    icon: GraduationCap,
  },
  {
    title: "Community Development",
    description:
      "Supporting communities through quality interior finishing, environmental beautification and sustainable craftsmanship.",
    icon: Users,
  },
  {
    title: "Preserving African Heritage",
    description:
      "Promoting Adire, Batik, sculptures, traditional artworks and cultural craftsmanship for future generations.",
    icon: Palette,
  },
  {
    title: "Sustainable Design",
    description:
      "Encouraging responsible material choices, durable craftsmanship and environmentally conscious construction practices.",
    icon: Trees,
  },
  {
    title: "Giving Back",
    description:
      "A long-term vision to support educational initiatives, community development and charitable projects through Dove DEcor International.",
    icon: Heart,
  },
  {
    title: "Creating Lasting Impact",
    description:
      "Every completed project reflects our commitment to excellence, innovation, integrity and positive social impact.",
    icon: Heart,
  },
];

export default function CommunityImpact() {
  return (
    <section
      id="community"
      className="py-28 px-6 bg-gradient-to-b from-black via-[#0F0F0F] to-[#181818]"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}

        <div className="text-center mb-20">

          <span className="uppercase tracking-[8px] text-[#D4AF37] text-sm">
            Community Impact
          </span>

          <h2 className="mt-5 text-5xl md:text-7xl font-bold text-white">

            Building Spaces

            <span className="block text-[#D4AF37]">
              Transforming Lives
            </span>

          </h2>

          <div className="w-32 h-1 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mx-auto mt-8 rounded-full"></div>

          <p className="mt-8 max-w-4xl mx-auto text-xl text-gray-300 leading-9">

            Dove DEcor International believes true luxury is not only
            measured by beautiful spaces but also by the positive impact
            we create through craftsmanship, education, culture and
            community development.

          </p>

        </div>

        {/* Cards */}

        <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8">

          {impact.map((item, index) => {

            const Icon = item.icon;

            return (

              <div
                key={index}
                className="group rounded-3xl bg-[#151515] border border-[#D4AF37]/20 p-8 hover:border-[#D4AF37] hover:-translate-y-2 transition-all duration-500 shadow-2xl"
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