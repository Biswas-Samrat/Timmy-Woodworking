import { Menu, Search, ShoppingBag, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext.jsx";

const links = [
  ["/", "Home"],
  ["/shop", "Shop"],
  ["/custom-orders", "Custom Orders"],
  ["/about", "About Us"],
  ["/contact", "Contact"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const { items } = useCart();
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const submit = (event) => {
    event.preventDefault();
    navigate(query ? `/shop?search=${encodeURIComponent(query)}` : "/shop");
    setOpen(false);
  };
  return (
    <header className="sticky top-0 z-50 border-b border-gray-800 bg-black/95 backdrop-blur transition-all">
      <div
        className={`container-page flex items-center justify-between px-4 transition-all sm:px-6 lg:px-8 ${scrolled ? "h-16" : "h-20"}`}
      >
        <Link to="/" className="flex items-center gap-2">
          <img
            src="/logo.png"
            alt="Timmy's Woodworking Logo"
            className={`transition-all ${scrolled ? "h-12" : "h-16"}`}
          />
        </Link>
        <nav className="hidden items-center gap-7 lg:flex">
          {links.map(([to, label]) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `text-sm font-semibold transition hover:text-[#d4a574] ${isActive ? "text-[#d4a574]" : "text-gray-300"}`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <form
            onSubmit={submit}
            className="hidden rounded-md border border-gray-600 bg-gray-900 px-3 py-2 sm:flex"
          >
            <Search size={17} className="text-gray-400" />
            <input
              aria-label="Search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-32 bg-transparent px-2 text-sm text-white outline-none placeholder-gray-500"
              placeholder="Search"
            />
          </form>
          <Link
            to="/cart"
            className="relative rounded-md p-2 text-white hover:bg-gray-800"
          >
            <ShoppingBag />
            <span className="absolute -right-1 -top-1 rounded-full bg-[#d4a574] px-1.5 text-xs text-black">
              {items.length}
            </span>
          </Link>
          <button
            className="cursor-pointer rounded-md p-2 text-white lg:hidden"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open && (
        <div className="border-t border-gray-800 bg-gray-900 p-4 lg:hidden">
          <form
            onSubmit={submit}
            className="mb-4 flex rounded-md border border-gray-600 bg-black px-3 py-2"
          >
            <Search size={18} className="text-gray-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full bg-transparent px-2 text-white outline-none placeholder-gray-500"
              placeholder="Search products"
            />
          </form>
          {links.map(([to, label]) => (
            <NavLink
              onClick={() => setOpen(false)}
              key={to}
              to={to}
              className="block py-3 font-semibold text-gray-300 hover:text-[#d4a574]"
            >
              {label}
            </NavLink>
          ))}
        </div>
      )}
    </header>
  );
}
