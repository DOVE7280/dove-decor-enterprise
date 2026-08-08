"use client";

const process = [
  {
    step: "01",
    title: "Consultation",
    description:
      "We begin by understanding your vision, project goals, style preferences, budget, and timeline.",
  },
  {
    step: "02",
    title: "Design & Planning",
    description:
      "Our team develops creative concepts, selects materials, and prepares detailed plans tailored to your project.",
  },
  {
    step: "03",
    title: "Quotation & Approval",
    description:
      "You receive a clear professional quotation outlining the scope of work. Final specifications are confirmed before execution.",
  },
  {
    step: "04",
    title: "Craftsmanship & Installation",
    description:
      "Our skilled professionals execute every detail with precision, premium materials, and exceptional workmanship.",
  },
  {
    step: "05",
    title: "Final Inspection & Handover",
    description:
      "We conduct a thorough quality inspection, complete final finishing touches, and hand over a beautifully finished space.",
  },
];

export default function OurProcess() {
  return (
    <section className="bg-[#0b0b0b] py-24">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-5xl gold text-center mb-6">
          Our Process
        </h2>

        <p className="text-center text-gray-400 max-w-3xl mx-auto mb-16 leading-8">
          Every successful project follows a carefully planned process that
          combines creativity, precision, quality craftsmanship, and excellent
          client communication from concept to completion.
        </p>

        <div className="space-y-8">

          {process.map((item) => (
            <div
              key={item.step}
              className="flex flex-col md:flex-row items-start gap-8 bg-[#151515] border border-yellow-600/20 rounded-3xl p-8 hover:border-yellow-400 transition duration-300"
            >

              <div className="w-20 h-20 rounded-full bg-yellow-500 text-black flex items-center justify-center text-3xl font-bold">
                {item.step}
              </div>

              <div>

                <h3 className="gold text-3xl mb-4">
                  {item.title}
                </h3>

                <p className="text-gray-400 leading-8">
                  {item.description}
                </p>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}