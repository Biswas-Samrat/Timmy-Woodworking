import { Leaf, Ruler, ShieldCheck, CheckCircle } from "lucide-react";

const items = [
  [
    Leaf,
    "Responsible Materials",
    "Hardwoods selected for beauty, durability, and responsible sourcing.",
  ],
  [Ruler, "Custom Fit", "Sizing and finish options tailored to your space."],
  [
    ShieldCheck,
    "Lifetime Mindset",
    "Built with repairable joinery and finishes that age gracefully.",
  ],
];

export default function WhyChooseUs() {
  return (
    <section className="section bg-gradient-to-br from-white via-[#fafaf8] to-[#f5f5f0]">
      <div className="container-page">
        <div className="max-w-2xl">
          <h2 className="font-display text-4xl font-bold text-gray-900">
            Why Choose Us
          </h2>
          <p className="mt-3 text-lg text-gray-600">
            Crafted with intention, built to last a lifetime
          </p>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {items.map(([Icon, title, text], index) => (
            <div
              key={title}
              className="group relative overflow-hidden rounded-xl bg-white p-8 shadow-lg transition-all duration-300 hover:shadow-2xl hover:-translate-y-1"
              style={{
                animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`,
              }}
            >
              <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-[#d4a574]/5 transition-all duration-300 group-hover:bg-[#d4a574]/10" />
              <div className="relative">
                <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-gradient-to-br from-[#d4a574]/20 to-[#d4a574]/5 transition-all duration-300 group-hover:from-[#d4a574]/30 group-hover:to-[#d4a574]/10">
                  <Icon className="h-8 w-8 text-[#d4a574] transition-transform duration-300 group-hover:scale-110" />
                </div>
                <h3 className="mt-6 text-xl font-bold text-gray-900 transition-colors duration-300 group-hover:text-[#d4a574]">
                  {title}
                </h3>
                <p className="mt-3 leading-relaxed text-gray-600 group-hover:text-gray-700">
                  {text}
                </p>
                <div className="mt-4 flex items-center gap-2 text-sm font-semibold text-[#d4a574] opacity-0 transition-all duration-300 group-hover:opacity-100">
                  <CheckCircle size={16} /> Learn more
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
}
