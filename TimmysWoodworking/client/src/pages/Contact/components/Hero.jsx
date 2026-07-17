import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="relative min-h-[400px] overflow-hidden">
      <img
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover"
        src="/contact.jpg"
        alt="Craftsperson working with wood"
      />
      <div className="absolute inset-0 bg-[#1d120b]/72" />
      <div className="container-page relative flex min-h-[400px] items-center px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-3xl animate-[fadeIn_.7s_ease-out] text-white">
          <nav className="text-sm font-semibold text-[#e4c79e]">
            <Link to="/">Home</Link> / Contact
          </nav>
          <h1 className="font-display mt-5 text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
            Contact Us
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-8 text-[#f4e8d8] sm:text-lg">
            We would love to hear about your next woodworking project.
          </p>
          <a className="btn-primary mt-8" href="#contact-form">
            Send a Message <ArrowRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
