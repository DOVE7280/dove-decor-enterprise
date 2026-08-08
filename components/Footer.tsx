"use client";
import Link from "next/link";
import {  FaFacebookF,  FaInstagram,  FaLinkedinIn,  FaYoutube,  FaWhatsapp,  FaArrowUp,} from "react-icons/fa";
import { SiTiktok } from "react-icons/si";
export default function Footer() {  return (    <footer className="relative overflow-hidden bg-gradient-to-b from-[#050505] via-[#0B0B0B] to-black">
      {/* Luxury Gold Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full bg-yellow-500/5 blur-[180px]" />
      {/* Decorative Line */}
      <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-yellow-500 to-transparent"></div>
      <div className="relative max-w-7xl mx-auto px-6 pt-24">
        {/* Brand */}
        <div className="text-center">
          <h2 className="text-6xl md:text-7xl font-black tracking-wider text-yellow-500">
            Dove
          </h2>
          <h3 className="text-3xl md:text-4xl text-white tracking-[0.45em] uppercase mt-2">
            DEcor International
          </h3>
          <div className="w-40 h-[2px] bg-yellow-500 mx-auto mt-8 rounded-full"></div>
          <p className="max-w-4xl mx-auto mt-8 text-gray-400 text-lg leading-9">
            Crafting Timeless Luxury Interiors • Bespoke Furniture •            Architectural Décor • African Heritage • Premium Finishing            • Smart Design Solutions.
          </p>
        </div>
        {/* Luxury CTA */}
        <div className="mt-20 text-center">
          <h2 className="text-4xl font-bold text-white">
            Let's Build Something Extraordinary
          </h2>
          <p className="mt-6 max-w-3xl mx-auto text-gray-400 leading-8">
            We offer FREE Site Inspection, Initial Consultation,            Basic Measurement and Project Discussion.            Experience premium craftsmanship designed around your vision.
          </p>
          <div className="flex flex-wrap justify-center gap-6 mt-10">
            <button className="px-10 py-4 rounded-full bg-yellow-500 text-black font-semibold hover:scale-105 transition-all duration-300">
              Book FREE Inspection
            </button>
            <button className="px-10 py-4 rounded-full border border-yellow-500 text-yellow-500 hover:bg-yellow-500 hover:text-black transition-all duration-300">
              AI Quotation
            </button>
          </div>
        </div>
        {/* Footer Navigation */}
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-14 mt-24">
          {/* Explore */}
          <div>
            <h3 className="text-yellow-500 text-2xl font-bold mb-8">
              Explore
            </h3>
            <ul className="space-y-4 text-gray-400">
              <li><Link href="/">Home</Link></li>
              <li><Link href="/about">About Dove DEcor</Link></li>
              <li><Link href="/services">Signature Services</Link></li>
              <li><Link href="/projects">Signature Projects</Link></li>
              <li><Link href="/gallery">Dove Gallery</Link></li>
            </ul>
          </div>
          {/* Heritage */}
          <div>
            <h3 className="text-yellow-500 text-2xl font-bold mb-8">
              Heritage
            </h3>
            <ul className="space-y-4 text-gray-400">
              <li>Heritage Vault</li>
              <li>Royal Heritage</li>
              <li>Recognition</li>
              <li>Workshops</li>
              <li>International Presence</li>
            </ul>
          </div>
          {/* Services */}
          <div>
            <h3 className="text-yellow-500 text-2xl font-bold mb-8">
              Craftsmanship
            </h3>
            <ul className="space-y-4 text-gray-400">
              <li>Luxury Interiors</li>
              <li>Kitchen Cabinets</li>
              <li>Luxury Furniture</li>
              <li>POP Ceiling</li>
              <li>Stretch Ceiling</li>
              <li>Epoxy Flooring</li>
              <li>Creative Artwork</li>
            </ul>
          </div>
          {/* Contact */}
          <div>
            <h3 className="text-yellow-500 text-2xl font-bold mb-8">
              Contact
            </h3>
            <div className="space-y-5 text-gray-400">
              <p> Osogbo, Osun State, Nigeria</p>
              <p> +234 803 757 0420</p>
              <p> info@dovedecorinternational.com</p>
              <p>
                Open for International                Workshops,                Exhibitions,                Artist Residencies,                Partnerships                and Global Collaborations.
              </p>
            </div>
          </div>
        </div>                 {/* Luxury Divider */}
        <div className="mt-24">
          <div className="w-full h-px bg-gradient-to-r from-transparent via-yellow-500/40 to-transparent"></div>
          <div className="flex justify-center -mt-5">
            <div className="bg-black px-10">
              <p className="uppercase tracking-[0.45em] text-xs text-yellow-500">
                Heritage • Innovation • Excellence
              </p>
            </div>
          </div>
        </div>
        {/* Premium Call To Action */}
        <div className="text-center mt-24">
          <h2 className="text-4xl md:text-5xl font-light leading-tight">
            Ready to Build Something
            <span className="block gold font-semibold mt-3">
              Extraordinary?
            </span>
          </h2>
          <p className="text-gray-400 max-w-3xl mx-auto mt-8 leading-9 text-lg">
            Whether you're planning a luxury residence,            commercial project, bespoke furniture,            African heritage artwork or international exhibition,            Dove DEcor International is ready to bring your vision to life.
          </p>
          <div className="flex flex-wrap justify-center gap-6 mt-12">
            <button className="px-10 py-4 rounded-full bg-yellow-500 text-black font-semibold hover:bg-yellow-400 hover:scale-105 transition-all duration-300">
              Book FREE Site Inspection
            </button>
            <button className="px-10 py-4 rounded-full border border-yellow-500 text-yellow-500 font-semibold hover:bg-yellow-500 hover:text-black transition-all duration-300">
              Request AI Quotation
            </button>
          </div>
        </div>
        {/* Social */}
        <div className="mt-24">
          <h3 className="text-center text-3xl gold mb-10">
            Connect With Dove DEcor
          </h3>
          <div className="flex justify-center flex-wrap gap-6">
            {[              <FaFacebookF />,              <FaInstagram />,              <SiTiktok />,              <FaLinkedinIn />,              <FaYoutube />,              <FaWhatsapp />,            ].map((icon, index) => (
              <div                key={index}                className="w-16 h-16 rounded-full border border-yellow-500/40 bg-white/5 backdrop-blur-md flex items-center justify-center text-2xl text-yellow-500 hover:bg-yellow-500 hover:text-black hover:scale-110 transition-all duration-300 cursor-pointer"              >
                {icon}
              </div>
            ))}
          </div>
        </div>
        {/* Bottom */}
        <div className="border-t border-yellow-600/20 mt-24 pt-10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div>
              <p className="text-gray-500">
                © {new Date().getFullYear()}
                <span className="gold font-semibold">
                  {" "}Dove DEcor International
                </span>
              </p>
              <p className="text-gray-600 mt-3">
                Crafted with Excellence • Inspired by Creativity • Built for the World.
              </p>
            </div>
            <button              onClick={() =>                window.scrollTo({                  top: 0,                  behavior: "smooth",                })              }              className="w-16 h-16 rounded-full bg-yellow-500 text-black flex items-center justify-center hover:bg-yellow-400 hover:scale-110 transition-all duration-300 shadow-[0_0_40px_rgba(234,179,8,0.4)]"            >
              <FaArrowUp />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}