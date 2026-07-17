import { Hammer, Leaf, CheckCircle, Heart, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function Hero() {
  const features = [
    {
      icon: Leaf,
      title: "Quality Materials",
      desc: "We use carefully selected hardwoods for strength, durability and beauty.",
    },
    {
      icon: Hammer,
      title: "Handcrafted",
      desc: "Every piece is handcrafted with precision and attention to detail.",
    },
    {
      icon: CheckCircle,
      title: "Built to Last",
      desc: "Strong, functional and made to stand the test of time.",
    },
    {
      icon: Heart,
      title: "Made for You",
      desc: "Custom designs tailored to your style, needs and space.",
    },
  ];

  return (
    <>
      <section className="relative w-full overflow-hidden bg-black sm:min-h-screen">
        {/* Hero Image - Responsive */}
        <div className="absolute inset-0 h-full w-full">
          <picture>
            <source media="(max-width: 640px)" srcSet="/sm.png" />
            <img
              className="h-full w-full object-cover object-center"
              src="/heroLG.png"
              alt="Handcrafted wooden workshop"
            />
          </picture>
        </div>

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/85 to-black/50" />

        {/* Content */}
        <div className="relative z-10 flex flex-col justify-start sm:min-h-screen sm:items-center w-full pt-6 sm:pt-0">
          <div className="w-full px-4 sm:px-6 lg:px-8 sm:max-w-7xl sm:mx-auto py-6 sm:py-0">
            <div className="max-w-sm sm:max-w-2xl">
              {/* Top Label */}
              <div className="flex items-center gap-3 sm:mt-12">
                <div className="h-0.5 w-8 bg-[#d4a574]" />
                <p className="text-xs font-bold uppercase tracking-wider text-[#d4a574]">
                  Quality. Craftsmanship. Passion.
                </p>
              </div>

              {/* Main Heading */}
              <h1 className="mt-3 sm:mt-6 text-3xl sm:text-5xl lg:text-6xl font-black leading-tight text-white">
                HANDCRAFTED
                <br />
                WOODWORK
              </h1>

              {/* Subheading */}
              <p className="mt-2 sm:mt-4 text-2xl sm:text-4xl lg:text-5xl font-black text-[#d4a574]">
                BUILT TO INSPIRE.
              </p>

              {/* Description */}
              <p className="mt-3 sm:mt-6 text-sm sm:text-base leading-relaxed text-gray-300">
                Custom wood creations made with care, quality materials, and
                attention to detail. Made for your home. Made to last.
              </p>

              {/* Buttons */}
              <div className="mt-50 sm:mt-10 flex flex-col sm:flex-row gap-4 pb-8 sm:pb-0 sm:gap-3">
                <Link
                  to="/shop"
                  className="inline-flex items-center justify-center gap-2 rounded px-6 py-3 bg-[#d4a574] font-bold text-black text-xs sm:text-sm uppercase tracking-wide hover:bg-[#e8bb8b] transition duration-300 w-full sm:w-fit sm:px-6"
                >
                  <Leaf size={18} />
                  View Our Projects
                </Link>
                <Link
                  to="/custom-orders"
                  className="inline-flex items-center justify-center gap-2 rounded border-2 border-[#d4a574] bg-black/40 px-6 py-3 font-bold text-white text-xs sm:text-sm uppercase tracking-wide hover:bg-[#d4a574] hover:text-black transition duration-300 w-full sm:w-fit sm:px-6"
                >
                  <Hammer size={18} />
                  Request a Custom Order
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section - Responsive Layout */}
      <section className="bg-gray-100 py-12 sm:py-16 lg:py-24">
        <div className="w-full max-w-7xl px-4 sm:px-6 lg:px-8 mx-auto">
          {/* Mobile: Vertical List Layout */}
          <div className="block sm:hidden space-y-4">
            {features.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <div
                  key={index}
                  className="flex items-center gap-4 rounded-lg bg-white p-4 border border-gray-200 hover:shadow-md transition"
                >
                  <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-full bg-gray-700">
                    <IconComponent size={24} className="text-[#d4a574]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-gray-900">
                      {feature.title}
                    </h3>
                    <p className="mt-1 text-xs leading-snug text-gray-600">
                      {feature.desc}
                    </p>
                  </div>
                  <ArrowRight
                    size={20}
                    className="flex-shrink-0 text-gray-400"
                  />
                </div>
              );
            })}
          </div>

          {/* Desktop: Grid Layout */}
          <div className="hidden sm:grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            {features.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <div
                  key={index}
                  className="flex flex-col items-center text-center"
                >
                  <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-gray-700">
                    <IconComponent size={32} className="text-[#d4a574]" />
                  </div>
                  <h3 className="text-sm font-bold uppercase tracking-wider text-gray-900">
                    {feature.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-gray-600">
                    {feature.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
