import { Mail, MapPin, Phone } from "lucide-react";
import { FaFacebookF } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-black text-gray-100">
      <div className="container-page grid gap-8 px-4 py-12 sm:px-6 md:grid-cols-4 lg:px-8">
        <div>
          <h2 className="font-display text-2xl font-bold text-white">
            Timmy's Woodworking
          </h2>
          <p className="mt-3 text-sm text-gray-400">
            Premium handcrafted furniture, built to be lived with for
            generations.
          </p>
        </div>
        <div>
          <h3 className="font-semibold text-white">Quick Links</h3>
          <div className="mt-3 grid gap-2 text-sm text-gray-400">
            <Link to="/shop" className="transition-colors hover:text-[#d4a574]">
              Shop
            </Link>
            <Link
              to="/custom-orders"
              className="transition-colors hover:text-[#d4a574]"
            >
              Custom Orders
            </Link>
            <Link
              to="/about"
              className="transition-colors hover:text-[#d4a574]"
            >
              About
            </Link>
            <Link
              to="/contact"
              className="transition-colors hover:text-[#d4a574]"
            >
              Contact
            </Link>
          </div>
        </div>
        <div>
          <h3 className="font-semibold text-white">Contact</h3>
          <div className="mt-3 grid gap-2 text-sm text-gray-400">
            <span
              className="flex gap-2 transition-colors hover:text-[#d4a574]"
              title="Phone"
            >
              <Phone size={16} /> (555) 013-WOOD
            </span>
            <span
              className="flex gap-2 transition-colors hover:text-[#d4a574]"
              title="Email"
            >
              <Mail size={16} /> hello@timmyswoodworking.com
            </span>
            <span
              className="flex gap-2 transition-colors hover:text-[#d4a574]"
              title="Address"
            >
              <MapPin size={16} /> 42 Timber Lane, USA
            </span>
          </div>
        </div>
        <div>
          <h3 className="font-semibold text-white">Follow</h3>
          <a
            href="https://facebook.com"
            className="mt-3 inline-flex items-center gap-2 rounded-md bg-[#d4a574]/20 px-4 py-2 text-sm text-[#d4a574] transition-all hover:bg-[#d4a574]/30 hover:text-[#d4a574]"
          >
            <FaFacebookF /> Facebook
          </a>
        </div>
      </div>
      <div className="border-t border-gray-800 py-5 text-center text-xs text-gray-500">
        Copyright {new Date().getFullYear()} Timmy's Woodworking. All rights
        reserved.
      </div>
    </footer>
  );
}
