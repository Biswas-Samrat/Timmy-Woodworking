import { Link } from "react-router-dom";
import { Pencil, ArrowRight } from "lucide-react";

export default function CTA() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#3d2817] via-[#5a3a25] to-[#2a1810] py-16 sm:py-20 lg:py-24">
      {/* Decorative background elements */}
      <div className="absolute -right-32 -top-32 h-64 w-64 rounded-full bg-[#d4a574]/5" />
      <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-[#d4a574]/5" />

      <div className="container-page relative z-10 px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div className="max-w-lg">
            <div className="flex items-center gap-2 mb-4">
              <Pencil className="h-5 w-5 text-[#d4a574]" />
              <span className="text-sm font-bold uppercase tracking-widest text-[#d4a574]">
                Custom Design
              </span>
            </div>
            <h2 className="font-display text-4xl font-bold text-white sm:text-5xl">
              Have a specific piece in mind?
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-gray-300">
              Send us your dimensions, inspiration, and timeline. Our
              craftspeople will shape the perfect plan for your vision.
            </p>
            <div className="mt-6 space-y-3 text-gray-200">
              <div className="flex items-start gap-3">
                <div className="mt-1 h-2 w-2 rounded-full bg-[#d4a574] flex-shrink-0" />
                <span>Personalized design consultation</span>
              </div>
              <div className="flex items-start gap-3">
                <div className="mt-1 h-2 w-2 rounded-full bg-[#d4a574] flex-shrink-0" />
                <span>Detailed quote & timeline</span>
              </div>
              <div className="flex items-start gap-3">
                <div className="mt-1 h-2 w-2 rounded-full bg-[#d4a574] flex-shrink-0" />
                <span>Delivery & installation available</span>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-1 rounded-xl bg-gradient-to-r from-[#d4a574]/20 to-[#d4a574]/10 blur-xl opacity-75" />
            <div className="relative rounded-xl bg-white/10 backdrop-blur-sm border border-[#d4a574]/30 p-8 sm:p-10">
              <div className="space-y-6">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-wider text-[#d4a574]">
                    Ready to create?
                  </p>
                  <h3 className="mt-2 text-2xl font-bold text-white">
                    Start Your Custom Order
                  </h3>
                </div>
                <p className="text-gray-300">
                  Tell us your story. Share your room dimensions, design
                  inspiration, wood preferences, and preferred timeline. We'll
                  review your request and reach out with next steps and a
                  detailed quote.
                </p>
                <Link
                  to="/custom-orders"
                  className="group inline-flex items-center gap-2 rounded-lg bg-[#d4a574] px-6 py-3 font-semibold text-black transition-all hover:bg-[#e8b89a] hover:shadow-lg hover:shadow-[#d4a574]/30"
                >
                  Start Custom Order
                  <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>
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
