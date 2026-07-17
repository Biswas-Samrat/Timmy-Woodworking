import { fallbackCategories } from "../../../data/fallback.js";
import { Sofa, Coffee, UtensilsCrossed, Box, Sparkles } from "lucide-react";

const categoryIcons = {
  Tables: Sofa,
  Benches: Coffee,
  Kitchen: UtensilsCrossed,
  Storage: Box,
  Custom: Sparkles,
};

export default function Categories() {
  return (
    <section className="section bg-gradient-to-b from-[#f4eee5] to-white">
      <div className="container-page">
        <div>
          <h2 className="font-display text-4xl font-bold text-gray-900">
            Shop By Category
          </h2>
          <p className="mt-2 text-gray-600">
            Explore our handcrafted collection
          </p>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {fallbackCategories.map((name) => {
            const Icon = categoryIcons[name] || Sparkles;
            return (
              <a
                key={name}
                href={`/shop?categoryName=${name}`}
                className="group relative overflow-hidden rounded-xl bg-white p-8 text-center shadow-md transition-all duration-300 hover:shadow-xl hover:-translate-y-2"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[#d4a574]/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <Icon className="mx-auto h-12 w-12 text-[#d4a574] transition-transform duration-300 group-hover:scale-110" />
                <h3 className="mt-4 font-bold text-gray-900 transition-colors duration-300 group-hover:text-[#d4a574]">
                  {name}
                </h3>
                <div className="mt-4 h-1 w-8 bg-[#d4a574] transform scale-x-0 transition-transform duration-300 group-hover:scale-x-100 origin-center mx-auto" />
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
