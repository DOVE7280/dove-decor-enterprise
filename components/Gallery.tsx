export default function Gallery() {
  const projects = [
    "Luxury Living Rooms",
    "Luxury Bedrooms",
    "Kitchen Cabinets",
    "POP Ceilings",
    "Stretch Ceilings",
    "Epoxy Flooring",
    "TV Consoles",
    "Office Interiors",
    "Hotel Interiors",
    "Laser-Cut Features",
    "Furniture Design",
    "Before & After",
  ];

  return (
    <section className="section bg-black">
      <div className="max-w-7xl mx-auto">

        <h2 className="text-5xl gold text-center mb-5">
          Project Gallery
        </h2>

        <p className="text-center text-gray-300 max-w-3xl mx-auto mb-16">
          Explore some of our finest interior finishing, furniture,
          luxury decoration, and architectural projects.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {projects.map((project) => (
            <div
              key={project}
              className="bg-[#151515] rounded-3xl overflow-hidden border border-yellow-600/20 hover:border-yellow-400 transition duration-300"
            >

              <div className="h-64 bg-gradient-to-br from-yellow-900/20 to-black flex items-center justify-center">
                <span className="text-6xl">🏡</span>
              </div>

              <div className="p-6">

                <h3 className="text-2xl gold mb-3">
                  {project}
                </h3>

                <p className="text-gray-400">
                  Premium craftsmanship with luxury finishing,
                  modern design, and exceptional attention to detail.
                </p>

                <button className="mt-6 px-6 py-3 rounded-full bg-yellow-500 text-black font-semibold hover:bg-yellow-400 transition">
                  View Project
                </button>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}