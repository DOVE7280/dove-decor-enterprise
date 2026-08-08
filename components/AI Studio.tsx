"use client";

import {
  Calculator,
  FileText,
  Home,
  Ruler,
  Sparkles,
  ArrowRight,
} from "lucide-react";

const tools = [
  {
    icon: Calculator,
    title: "AI Quotation",
    text: "Generate professional quotations instantly with accurate pricing and luxury presentation.",
  },
  {
    icon: Ruler,
    title: "Room Measurement",
    text: "Calculate room dimensions and estimate quantities for finishing materials.",
  },
  {
    icon: Home,
    title: "Material Calculator",
    text: "Estimate materials for ceilings, flooring, wall panels, furniture and interior finishing.",
  },
  {
    icon: Sparkles,
    title: "Design Assistant",
    text: "Receive intelligent recommendations for colours, finishes and luxury interior concepts.",
  },
  {
    icon: FileText,
    title: "PDF Export",
    text: "Export quotations and project estimates as professional PDF documents for clients.",
  },
  {
    icon: Calculator,
    title: "Cost Estimator",
    text: "Quickly estimate project costs for residential and commercial interior projects.",
  },
];

export default function AIStudio() {
  return (
    <section
      id="ai-studio"
      className="py-28 px-6 bg-gradient-to-b from-[#0A0A0A] via-[#111111] to-[#1A1A1A]"
    >
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-20">

          <span className="uppercase tracking-[8px] text-[#D4AF37] text-sm">
            AI Studio
          </span>

          <h2 className="mt-5 text-5xl md:text-7xl font-bold text-white">
            Smart Tools
            <span className="block text-[#D4AF37]">
              Built For Every Project
            </span>
          </h2>

          <div className="w-32 h-1 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mx-auto mt-8 rounded-full"></div>

          <p className="mt-8 max-w-4xl mx-auto text-xl text-gray-300 leading-9">
            Save time with intelligent quotation tools, room measurement,
            material calculations and project estimation designed for
            clients and professionals.
          </p>

        </div>

        <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8">

          {tools.map((tool, index) => {

            const Icon = tool.icon;

            return (

              <div
                key={index}
                className="rounded-3xl bg-[#151515] border border-[#D4AF37]/20 p-8 hover:border-[#D4AF37] hover:-translate-y-2 transition-all duration-500 shadow-2xl"
              >

                <div className="w-16 h-16 rounded-full bg-[#D4AF37]/10 flex items-center justify-center mb-6">

                  <Icon className="text-[#D4AF37]" size={30} />

                </div>

                <h3 className="text-2xl font-bold text-[#D4AF37] mb-4">
                  {tool.title}
                </h3>

                <p className="text-gray-300 leading-8">
                  {tool.text}
                </p>

                <button className="mt-8 flex items-center gap-3 text-[#D4AF37] font-semibold hover:gap-5 transition-all">

                  Explore

                  <ArrowRight size={18} />

                </button>

              </div>

            );

          })}

        </div>

      </div>
    </section>
  );
}