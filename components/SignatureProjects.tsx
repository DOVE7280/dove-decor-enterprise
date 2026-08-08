"use client";

import Image from "next/image";

const projects = [
  {
    title: "Luxury Residence Interior",
    category: "Luxury Interiors",
    image: "/projects/interior-1.jpg",
  },
  {
    title: "Bespoke Furniture Collection",
    category: "Bespoke Furniture",
    image: "/projects/furniture-1.jpg",
  },
  {
    title: "Architectural Wall Art",
    category: "Architectural Art",
    image: "/projects/artwork-1.jpg",
  },
  {
    title: "Luxury POP Ceiling Design",
    category: "POP & Stretch Ceilings",
    image: "/projects/ceiling-1.jpg",
  },
  {
    title: "Premium Epoxy Flooring",
    category: "Epoxy Flooring",
    image: "/projects/epoxy-1.jpg",
  },
  {
    title: "Exterior Finishing Project",
    category: "Exterior Finishing",
    image: "/projects/exterior-1.jpg",
  },
];

export default function SignatureProjects() {
  return (
    <section
      id="projects"
      className="bg-black py-28"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <div className="text-center mb-20">

          <p className="uppercase tracking-[0.45em] text-yellow-400 text-sm mb-4">

            OUR PORTFOLIO

          </p>

          <h2 className="text-5xl md:text-6xl gold mb-6">

            Signature Projects

          </h2>

          <p className="max-w-3xl mx-auto text-gray-400 text-lg leading-8">

            A curated collection of luxury interiors,
            bespoke furniture, architectural artistry,
            and premium finishing crafted with precision,
            creativity, and timeless elegance.

          </p>

        </div>

        {/* Projects */}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {projects.map((project, index) => (

            <div
              key={index}
              className="group overflow-hidden rounded-3xl border border-yellow-500/10 bg-[#141414] transition-all duration-500 hover:-translate-y-3 hover:border-yellow-400 hover:shadow-[0_0_40px_rgba(212,175,55,0.18)]"
            >

              <div className="relative h-[420px] overflow-hidden">

                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent"></div>

              </div>

              <div className="p-8">

                <span className="inline-block border border-yellow-500/30 rounded-full px-4 py-1 text-xs uppercase tracking-[0.25em] text-yellow-400 mb-5">

                  {project.category}

                </span>

                <h3 className="gold text-2xl mb-4">

                  {project.title}

                </h3>

                <p className="text-gray-400 leading-7">

                  Carefully designed and expertly executed
                  to deliver timeless beauty, functionality,
                  and exceptional craftsmanship.

                </p>

                <button className="mt-8 px-6 py-3 rounded-full border border-yellow-500 text-yellow-400 hover:bg-yellow-500 hover:text-black transition duration-300">

                  View Project →

                </button>

              </div>

            </div>

          ))}

        </div>

        {/* Bottom CTA */}

        <div className="text-center mt-20">

          <button className="px-10 py-4 rounded-full bg-yellow-500 text-black font-semibold hover:bg-yellow-400 transition duration-300 shadow-lg">

            View Full Portfolio

          </button>

        </div>

      </div>
    </section>
  );
}