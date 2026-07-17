import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Filter } from "lucide-react";
import ProductCard from "../../components/ProductCard.jsx";
import { fallbackProducts } from "../../data/fallback.js";
import { categoryApi, productApi } from "../../services/api.js";
import Filters from "./components/Filters.jsx";
import Pagination from "./components/Pagination.jsx";
import SearchBar from "./components/SearchBar.jsx";

export default function Shop() {
  const [params] = useSearchParams();
  const [filters, setFilters] = useState({
    search: params.get("search") || "",
    category: "",
    categoryName: params.get("categoryName") || "",
    minPrice: "",
    maxPrice: "",
    sort: "newest",
    availability: "",
    featured: "",
    page: 1,
  });
  const [data, setData] = useState({
    products: fallbackProducts,
    page: 1,
    pages: 1,
  });
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    categoryApi
      .list()
      .then(setCategories)
      .catch(() => {});
  }, []);
  useEffect(() => {
    setLoading(true);
    productApi
      .list(filters)
      .then(setData)
      .catch(() => setData({ products: fallbackProducts, page: 1, pages: 1 }))
      .finally(() => setLoading(false));
  }, [filters]);

  const visible = useMemo(() => data.products, [data]);

  return (
    <>
      <section className="section">
        <div className="container-page">
          <SearchBar filters={filters} setFilters={setFilters} />

          {/* Mobile Filter Toggle */}
          <div className="mt-6 flex lg:hidden mb-4">
            <button
              onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}
              className="flex items-center gap-2 btn-secondary w-full justify-center"
            >
              <Filter size={18} />
              {mobileFiltersOpen ? "Hide Filters" : "Show Filters"}
            </button>
          </div>

          <div className="mt-6 grid gap-8 lg:grid-cols-[280px_minmax(0,1fr)]">
            {/* Filters - Hidden on mobile unless toggled, visible on lg+ */}
            <div
              className={`lg:block ${mobileFiltersOpen ? "block" : "hidden"}`}
            >
              <Filters
                filters={filters}
                setFilters={setFilters}
                categories={categories}
              />
            </div>

            {/* Products Grid */}
            <div>
              {loading ? (
                <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                  {[1, 2, 3, 4, 5, 6].map((item) => (
                    <div key={item} className="card p-4">
                      <div className="skeleton aspect-[4/3]" />
                      <div className="skeleton mt-4 h-5" />
                      <div className="skeleton mt-3 h-16" />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                  {visible.map((product) => (
                    <ProductCard key={product._id} product={product} />
                  ))}
                </div>
              )}
              <Pagination
                page={data.page}
                pages={data.pages}
                onPage={(page) => {
                  setFilters((f) => ({ ...f, page }));
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
