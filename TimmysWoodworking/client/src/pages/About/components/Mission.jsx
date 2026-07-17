import { Target, Lightbulb, Hammer } from "lucide-react";

const items = [
  {
    icon: Target,
    title: "Mission",
    description:
      "We build objects that earn their place: useful, beautiful, repairable, and made with respect for the material.",
  },
  {
    icon: Lightbulb,
    title: "Vision",
    description:
      "To make heirloom-quality woodworking feel personal, accessible, and worthy of the homes it serves.",
  },
  {
    icon: Hammer,
    title: "Craftsmanship",
    description:
      "Our process is deliberate from sketch to final finish. Every build starts with real use: where it lives, how it feels in hand, and how it should age.",
  },
];

export default function Mission() {
  return (
    <section className="section bg-gradient-to-b from-white to-[#fafaf8]">
      <div className="container-page">
        <div className="mx-auto max-w-3xl text-center mb-16">
          <p className="text-sm font-bold uppercase tracking-wider text-[#d4a574]">
            Our Foundation
          </p>
          <h2 className="font-display mt-3 text-4xl font-bold text-gray-900">
            Mission, Vision & Craftsmanship
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Built on principles of quality, thoughtfulness, and respect for the
            craft
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {items.map(({ icon: Icon, title, description }, index) => (
            <div
              key={title}
              className="group relative overflow-hidden rounded-xl bg-white p-8 shadow-md transition-all duration-300 hover:shadow-2xl hover:-translate-y-2"
              style={{
                animation: `fadeInUp 0.6s ease-out ${index * 0.15}s both`,
              }}
            >
              {/* Background accent circle */}
              <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-[#d4a574]/5 transition-all duration-300 group-hover:bg-[#d4a574]/10" />

              <div className="relative z-10">
                {/* Icon */}
                <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-gradient-to-br from-[#d4a574]/20 to-[#d4a574]/5 transition-all duration-300 group-hover:from-[#d4a574]/30 group-hover:to-[#d4a574]/10">
                  <Icon className="h-7 w-7 text-[#d4a574] transition-transform duration-300 group-hover:scale-110" />
                </div>

                {/* Content */}
                <h3 className="mt-5 text-xl font-bold text-gray-900 transition-colors duration-300 group-hover:text-[#d4a574]">
                  {title}
                </h3>
                <p className="mt-3 leading-relaxed text-gray-600 group-hover:text-gray-700">
                  {description}
                </p>

                {/* Bottom accent line */}
                <div className="mt-6 h-1 w-8 bg-[#d4a574] transform scale-x-0 transition-transform duration-300 group-hover:scale-x-100 origin-left" />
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
