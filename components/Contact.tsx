"use client";

import {
  Phone,
  Mail,
  MapPin,
  CalendarCheck,
  Globe,
  ArrowRight,
} from "lucide-react";

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-28 px-6 bg-gradient-to-b from-[#111111] via-black to-[#0A0A0A]"
    >
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-20">

          <span className="uppercase tracking-[8px] text-[#D4AF37] text-sm">
            Contact Dove DEcor
          </span>

          <h2 className="mt-5 text-5xl md:text-7xl font-bold text-white">
            Let's Build
            <span className="block text-[#D4AF37]">
              Something Extraordinary
            </span>
          </h2>

          <div className="w-32 h-1 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mx-auto mt-8 rounded-full"></div>

          <p className="mt-8 max-w-4xl mx-auto text-xl text-gray-300 leading-9">

            Whether you're planning your dream home, luxury office,
            custom furniture or international collaboration,
            Dove DEcor International is ready to work with you.

          </p>

        </div>

        <div className="grid lg:grid-cols-2 gap-12">

          {/* Contact Information */}

          <div className="bg-[#151515] rounded-3xl border border-[#D4AF37]/20 p-10">

            <h3 className="text-3xl font-bold text-[#D4AF37] mb-10">
              Contact Information
            </h3>

            <div className="space-y-8">

              <div className="flex items-center gap-5">
                <Phone className="text-[#D4AF37]" />
                <span className="text-white">
                  +234 XXX XXX XXXX
                </span>
              </div>

              <div className="flex items-center gap-5">
                <Mail className="text-[#D4AF37]" />
                <span className="text-white">
                  info@dovedecor.com
                </span>
              </div>

              <div className="flex items-center gap-5">
                <MapPin className="text-[#D4AF37]" />
                <span className="text-white">
                  Osogbo, Osun State, Nigeria
                </span>
              </div>

              <div className="flex items-center gap-5">
                <Globe className="text-[#D4AF37]" />
                <span className="text-white">
                  Serving Clients Worldwide
                </span>
              </div>

            </div>

          </div>

          {/* Free Consultation */}

          <div className="bg-[#151515] rounded-3xl border border-[#D4AF37]/20 p-10">

            <h3 className="text-3xl font-bold text-[#D4AF37] mb-6">
              Book Your FREE Site Inspection
            </h3>

            <p className="text-gray-300 leading-8 mb-8">

              We offer:

              <br />✅ FREE Site Inspection

              <br />✅ Initial Consultation

              <br />✅ Basic Measurement

              <br />✅ Project Discussion

            </p>

            <button
              className="
                flex items-center gap-3
                px-8 py-4
                rounded-full
                bg-[#D4AF37]
                text-black
                font-bold
                hover:scale-105
                transition
              "
            >

              <CalendarCheck size={22} />

              Book FREE Inspection

              <ArrowRight size={20} />

            </button>

          </div>

        </div>

      </div>
    </section>
  );
}