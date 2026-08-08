"use client";

import {
  FaCouch,
  FaPaintRoller,
  FaDrawPolygon,
  FaLayerGroup,
  FaHome,
  FaLightbulb,
} from "react-icons/fa";

const services = [
  {
    icon: <FaHome />,
    title: "Luxury Interior Design",
    description:
      "Elegant interior spaces thoughtfully designed to reflect sophistication, comfort, and timeless beauty.",
  },
  {
    icon: <FaCouch />,
    title: "Bespoke Furniture",
    description:
      "Custom-crafted furniture tailored to complement every space with exceptional quality and precision.",
  },
  {
    icon: <FaPaintRoller />,
    title: "Premium Interior Finishing",
    description:
      "From decorative wall finishes to flawless detailing, every surface is completed to the highest standard.",
  },
  {
    icon: <FaLayerGroup />,
    title: "POP & Stretch Ceilings",
    description:
      "Modern ceiling systems that combine architectural elegance with innovative lighting solutions.",
  },
  {
    icon: <FaDrawPolygon />,
    title: "Architectural Art",
    description:
      "Decorative wall features, laser-cut installations, and artistic elements that give every project a distinctive identity.",
  },
  {
    icon: <FaLightbulb />,
    title: "Creative Design Consultancy",
    description:
      "Professional guidance from concept development to project completion, ensuring every vision becomes reality.",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="bg-[#0a0a0a] py-24"
    >
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">

          <h2 className="text-5xl gold mb-6">
            Signature Services
          </h2>

          <p className="max-w-3xl mx-auto text-gray-400 leading-8">
            Every project is approached with creativity, precision,
            and a commitment to delivering spaces that combine beauty,
            functionality, and lasting value.
          </p>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {services.map((service, index) => (
            <div
              key={index}
              className="group rounded-3xl border border-yellow-500/10 bg-[#151515] p-8 transition-all duration-500 hover:-translate-y-3 hover:border-yellow-400 hover:shadow-[0_0_40px_rgba(212,175,55,0.2)]"
            >
              <div className="mb-6 text-5xl text-yellow-500 transition-transform duration-500 group-hover:scale-110">
                {service.icon}
              </div>

              <h3 className="mb-4 text-2xl gold">
                {service.title}
              </h3>

              <p className="leading-8 text-gray-400">
                {service.description}
              </p>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}