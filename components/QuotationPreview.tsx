"use client";

export default function QuotationPreview() {
  return (
    <section className="bg-[#0b0b0b] py-24">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-5xl gold text-center mb-6">
          Smart Project Quotation
        </h2>

        <p className="text-center text-gray-400 max-w-3xl mx-auto leading-8 mb-16">
          Start your project with a quick estimate. For comprehensive
          calculations, detailed bills of quantities, and advanced material
          planning, continue to our upcoming LAWI Construction Ecosystem.
        </p>

        <div className="grid md:grid-cols-2 gap-10">

          <div className="bg-[#151515] border border-yellow-600/20 rounded-3xl p-8">
            <h3 className="gold text-2xl mb-6">
              Website Estimate
            </h3>

            <ul className="space-y-4 text-gray-300">
              <li>✔ Select Project Type</li>
              <li>✔ Enter Room Dimensions</li>
              <li>✔ Receive a Preliminary Estimate</li>
              <li>✔ Download a Professional PDF</li>
              <li>✔ Share via WhatsApp</li>
            </ul>
          </div>

          <div className="bg-[#151515] border border-yellow-600/20 rounded-3xl p-8">
            <h3 className="gold text-2xl mb-6">
              Continue with LAWI
            </h3>

            <ul className="space-y-4 text-gray-300">
              <li>✔ Detailed Material Calculations</li>
              <li>✔ Professional Bills of Quantities</li>
              <li>✔ Labour Planning</li>
              <li>✔ Project Cost Management</li>
              <li>✔ Supplier & Contractor Tools</li>
            </ul>

            <button className="mt-8 w-full py-4 rounded-full bg-yellow-500 text-black font-semibold hover:bg-yellow-400 transition">
              Coming Soon
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}