"use client";

import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Luxury Residence Client",
    location: "Lagos, Nigeria",
    comment:
      "Dove DEcor International transformed our home beyond expectations. Every detail reflected true luxury and professionalism.",
  },
  {
    name: "Corporate Office Project",
    location: "Abuja, Nigeria",
    comment:
      "Outstanding workmanship from concept to completion. The finishing quality speaks for itself.",
  },
  {
    name: "Furniture Client",
    location: "Osun, Nigeria",
    comment:
      "The kitchen cabinets and TV console were beautifully crafted. Excellent communication and timely delivery.",
  },
];

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="py-28 px-6 bg-gradient-to-b from-black via-[#111111] to-[#1A1A1A]"
    >
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-20">

          <span className="uppercase tracking-[8px] text-[#D4AF37] text-sm">
            Testimonials
          </span>

          <h2 className="mt-5 text-5xl md:text-7xl font-bold text-white">
            What Our
            <span className="block text-[#D4AF37]">
              Clients Say
            </span>
          </h2>

          <div className="w-32 h-1 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mx-auto mt-8 rounded-full"></div>

          <p className="mt-8 max-w-4xl mx-auto text-xl text-gray-300 leading-9">
            Our greatest achievement is the satisfaction of every client we
            serve through quality craftsmanship, creativity and professionalism.
          </p>

        </div>

        <div className="grid lg:grid-cols-3 gap-8">

          {testimonials.map((item, index) => (

            <div
              key={index}
              className="rounded-3xl bg-[#151515] border border-[#D4AF37]/20 p-8 hover:border-[#D4AF37] transition duration-500 shadow-2xl"
            >

              <Quote
                className="text-[#D4AF37] mb-6"
                size={40}
              />

              <div className="flex mb-6">

                {[1,2,3,4,5].map((star)=>(
                  <Star
                    key={star}
                    size={18}
                    className="fill-[#D4AF37] text-[#D4AF37]"
                  />
                ))}

              </div>

              <p className="text-gray-300 leading-8 italic">
                "{item.comment}"
              </p>

              <div className="mt-8">

                <h3 className="text-xl font-bold text-[#D4AF37]">
                  {item.name}
                </h3>

                <p className="text-gray-400">
                  {item.location}
                </p>

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}