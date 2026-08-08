"use client";

const projects = [
  {
    title: "Luxury Living Room",
    before: "/before-after/living-before.jpg",
    after: "/before-after/living-after.jpg",
  },
  {
    title: "Modern Kitchen",
    before: "/before-after/kitchen-before.jpg",
    after: "/before-after/kitchen-after.jpg",
  },
  {
    title: "POP Ceiling",
    before: "/before-after/pop-before.jpg",
    after: "/before-after/pop-after.jpg",
  },
];

export default function BeforeAfter() {
  return (
    <section className="bg-[#111111] py-24">

      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-5xl gold text-center mb-6">
          Before & After
        </h2>

        <p className="text-center text-gray-400 max-w-3xl mx-auto leading-8 mb-16">
          Every transformation reflects our commitment to quality,
          craftsmanship, and timeless luxury.
        </p>

        <div className="grid lg:grid-cols-3 gap-10">

          {projects.map((project) => (

            <div
              key={project.title}
              className="bg-[#151515] rounded-3xl overflow-hidden border border-yellow-600/20 hover:border-yellow-400 transition duration-300"
            >

              <div className="grid grid-cols-2">

                <img
                  src={project.before}
                  alt="Before"
                  className="h-64 w-full object-cover"
                />

                <img
                  src={project.after}
                  alt="After"
                  className="h-64 w-full object-cover"
                />

              </div>

              <div className="p-8">

                <h3 className="gold text-2xl mb-4">
                  {project.title}
                </h3>

                <div className="flex justify-between text-sm text-gray-400 mb-6">
                  <span>Before</span>
                  <span>After</span>
                </div>

                <button className="w-full py-3 rounded-full border border-yellow-500 text-yellow-400 hover:bg-yellow-500 hover:text-black transition duration-300">
                  View Full Transformation →
                </button>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}