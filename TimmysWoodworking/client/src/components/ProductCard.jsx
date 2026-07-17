import { ArrowRight, Eye, ShoppingBag, Star } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";

export default function ProductCard({ product }) {
  const { addItem, buyNow } = useCart();
  const navigate = useNavigate();
  const image = product.images?.[0]?.url;
  const handleBuyNow = () => buyNow(product, navigate);

  return (
    <article className="card group overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-[0_22px_55px_rgba(77,48,32,0.14)]">
      <Link to={`/products/${product.slug}`}>
        <div className="aspect-[4/3] w-full overflow-hidden bg-gray-100">
          <img
            loading="lazy"
            src={image}
            alt={product.name}
            className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105"
            decoding="async"
          />
        </div>
      </Link>
      <div className="p-5">
        <p className="text-xs font-bold uppercase tracking-wider text-[#9b6b43]">
          {product.category?.name || "Woodwork"}
        </p>
        <Link
          to={`/products/${product.slug}`}
          className="mt-1 block font-display text-lg font-bold text-[#271a12]"
        >
          {product.name}
        </Link>
        <div
          className="mt-2 flex items-center gap-1 text-[#c28a37]"
          aria-label="5 star rating"
        >
          {[0, 1, 2, 3, 4].map((item) => (
            <Star key={item} size={14} fill="currentColor" />
          ))}
          <span className="ml-1 text-xs font-semibold text-[#6b5647]">5.0</span>
        </div>
        <p className="mt-2 line-clamp-2 min-h-10 text-sm text-[#6b5647]">
          {product.description}
        </p>
        <div className="mt-5 flex items-center justify-between gap-3">
          <span className="text-xl font-bold text-[#7a4a28]">
            ${Number(product.price || 0).toFixed(2)}
          </span>
          <span
            className={`rounded-full px-3 py-1 text-xs font-semibold ${product.stock > 0 ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"}`}
          >
            {product.stock > 0 ? "In Stock" : "Out of Stock"}
          </span>
        </div>
        <div className="mt-5 grid gap-2 min-[420px]:grid-cols-3">
          <Link
            to={`/products/${product.slug}`}
            className="btn-secondary px-3 py-2 text-xs"
          >
            <Eye size={16} /> <span>Details</span>
          </Link>
          <button
            disabled={product.stock <= 0}
            onClick={() => addItem(product)}
            className="btn-secondary cursor-pointer px-3 py-2 text-xs disabled:cursor-not-allowed disabled:opacity-60"
          >
            <ShoppingBag size={16} /> Cart
          </button>
          <button
            disabled={product.stock <= 0}
            onClick={handleBuyNow}
            className="btn-primary cursor-pointer px-3 py-2 text-xs disabled:cursor-not-allowed disabled:opacity-60"
          >
            Buy <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </article>
  );
}
