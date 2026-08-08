export default function GlobalVision() {
  const vision = [
    {
      title: "International Workshop Exhibitions",
      description:
        "Seeking opportunities to participate in international workshops, exhibitions, artist residencies, and cultural exchange programmes that celebrate creativity, craftsmanship, and innovation.",
      icon: "🖼️",
    },
    {
      title: "Global Partnerships",
      description:
        "Building meaningful collaborations with architects, interior designers, galleries, museums, universities, developers, and creative organisations around the world.",
      icon: "🤝",
    },
    {
      title: "Innovation & AI",
      description:
        "Developing intelligent digital tools that simplify interior finishing, project estimation, material calculations, and client experience through technology.",
      icon: "🤖",
    },
    {
      title: "Luxury Craftsmanship",
      description:
        "Creating timeless interiors, bespoke furniture, architectural finishes, decorative installations, and original artwork with uncompromising quality.",
      icon: "👑",
    },
    {
      title: "Community Empowerment",
      description:
        "Supporting young talents through skills development, mentorship, vocational training, and community projects that create lasting social impact.",
      icon: "❤️",
    },
    {
      title: "Global Vision",
      description:
        "Our vision is to establish Dove DEcor International as a globally respected luxury interior, furniture, and creative design brand, recognized for excellence, innovation, integrity, and meaningful international collaborations.",
      icon: "🌍",
    },
  ];

  return (
    <section className="section bg-black">
      <div className="max-w-7xl mx-auto">

        <h2 className="text-5xl gold text-center mb-5">
          Our Global Vision
        </h2>

        <p className="text-center text-gray-300 max-w-4xl mx-auto mb-16 leading-8">
          Dove DEcor International is committed to shaping extraordinary
          spaces through luxury craftsmanship, artistic excellence,
          innovation, and meaningful partnerships. We aspire to contribute
          to international workshops, exhibitions, creative collaborations,
          and sustainable community development while showcasing African
          creativity on the global stage.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {vision.map((item) => (
            <div
              key={item.title}
              className="bg-[#151515] rounded-3xl p-8 border border-yellow-600/20 hover:border-yellow-400 hover:scale-105 transition-all duration-300"
            >
              <div className="text-5xl text-center mb-6">
                {item.icon}
              </div>

              <h3 className="gold text-2xl text-center mb-4">
                {item.title}
              </h3>

              <p className="text-gray-400 text-center leading-7">
                {item.description}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}