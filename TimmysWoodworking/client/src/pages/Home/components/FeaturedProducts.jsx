import { useEffect, useState } from 'react';
import ProductCard from '../../../components/ProductCard.jsx';
import { fallbackProducts } from '../../../data/fallback.js';
import { productApi } from '../../../services/api.js';

export default function FeaturedProducts() {
  const [products, setProducts] = useState(fallbackProducts.filter((p) => p.featured));
  useEffect(() => { productApi.featured().then((data) => data.length && setProducts(data)).catch(() => {}); }, []);
  return <section className="section"><div className="container-page"><div className="mb-8 flex items-end justify-between gap-4"><div><p className="text-sm font-bold uppercase tracking-wider text-[#9b6b43]">Featured</p><h2 className="font-display text-3xl font-bold">Signature Pieces</h2></div></div><div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{products.map((product) => <ProductCard key={product._id} product={product} />)}</div></div></section>;
}
