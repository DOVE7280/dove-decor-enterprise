"use client";

import {
  FaAward,
  FaBuilding,
  FaUsers,
  FaGlobeAfrica,
  FaPaintBrush,
  FaCheckCircle,
} from "react-icons/fa";

const stats = [
  {
    icon: <FaAward />,
    number: "10+",
    title: "Years of Excellence",
  },
  {
    icon: <FaBuilding />,
    number: "500+",
    title: "Projects Delivered",
  },
  {
    icon: <FaUsers />,
    number: "200+",
    title: "Satisfied Clients",
  },
  {
    icon: <FaGlobeAfrica />,
    number: "Global",
    title: "International Vision",
  },
  {
    icon: <FaPaintBrush />,
    number: "25+",
    title: "Specialized Services",
  },
  {
    icon: <FaCheckCircle />,
    number: "100%",
    title: "Commitment to Quality",
  },
];

export default function Stats() {
  return (
    <section className="bg-[#090909] py-24">

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">

          <h2 className="text-5xl gold mb-6">
            Excellence Measured
          </h2>

          <p className="text-gray-400 max-w-3xl mx-auto leading-8">

            Every project reflects our commitment to craftsmanship,
            innovation, precision, and lasting quality. These milestones
            represent the trust our clients place in us and the passion we
            bring to every space we create.

          </p>

        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">

          {stats.map((item, index) => (

            <div
              key={index}
              className="group bg-[#151515] border border-yellow-600/20 rounded-3xl p-10 text-center hover:border-yellow-400 hover:-translate-y-3 transition-all duration-500"
            >

              <div className="text-5xl text-yellow-500 mb-6 flex justify-center group-hover:scale-110 transition">

                {item.icon}

              </div>

              <h3 className="text-5xl font-bold gold">

                {item.number}

              </h3>

              <p className="mt-4 text-gray-300 text-lg">

                {item.title}

              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}