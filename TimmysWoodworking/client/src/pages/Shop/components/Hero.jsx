import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="relative min-h-[350px] overflow-hidden md:min-h-[400px]">
      <img
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover"
        src="/custom orders.jpg"
        alt="Premium handmade wood furniture"
      />
      <div className="absolute inset-0 bg-[#1d120b]/72" />
      <div className="container-page relative flex min-h-[350px] items-center px-4 py-12 sm:px-6 lg:px-8 md:min-h-[400px]">
        <div className="max-w-3xl animate-[fadeIn_.7s_ease-out] text-white">
          <nav className="text-sm font-semibold text-[#e4c79e]">
            <Link to="/">Home</Link> / Shop
          </nav>
          <h1 className="font-display mt-4 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
            Handcrafted Wood Pieces
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-[#f4e8d8] sm:text-base">
            Explore our collection of premium, handcrafted wooden furniture and
            decorative pieces.
          </p>
        </div>
      </div>
    </section>
  );
}
