export default function Artwork() {
  const collections = [
    "Royal Heritage Collection",
    "Luxury Wall Art",
    "Laser-Cut Collection",
    "Epoxy Art",
    "Contemporary African Art",
    "Commissioned Artworks",
  ];

  return (
    <section className="section bg-black">
      <div className="max-w-7xl mx-auto">

        <h2 className="text-5xl gold text-center mb-5">
          Artwork Collections
        </h2>

        <p className="text-center text-gray-300 max-w-3xl mx-auto mb-16">
          Every artwork is created to complement luxurious interiors,
          celebrate culture, and leave a lasting impression.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {collections.map((item) => (
            <div
              key={item}
              className="bg-[#151515] rounded-3xl overflow-hidden border border-yellow-600/20 hover:border-yellow-400 transition duration-300"
            >
              <div className="h-64 bg-gradient-to-br from-yellow-900/20 to-black flex items-center justify-center">
                <span className="text-6xl">🎨</span>
              </div>

              <div className="p-8">
                <h3 className="gold text-2xl mb-4">
                  {item}
                </h3>

                <p className="text-gray-400">
                  Discover handcrafted artworks designed to elevate luxury
                  residential, commercial, and hospitality interiors.
                </p>

                <button className="mt-6 px-6 py-3 rounded-full bg-yellow-500 text-black hover:bg-yellow-400 font-semibold transition">
                  View Collection
                </button>
              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}