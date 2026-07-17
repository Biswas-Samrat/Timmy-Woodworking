import { Minus, Plus, ShoppingBag } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useCart } from '../../context/CartContext.jsx';
import { fallbackProducts } from '../../data/fallback.js';
import { productApi } from '../../services/api.js';
import ImageGallery from './components/ImageGallery.jsx';

export default function ProductDetails() {
  const { slug } = useParams();
  const [product, setProduct] = useState(fallbackProducts.find((p) => p.slug === slug) || fallbackProducts[0]);
  const [qty, setQty] = useState(1);
  const { addItem } = useCart();
  useEffect(() => { productApi.details(slug).then(setProduct).catch(() => {}); }, [slug]);
  return <section className="section"><div className="container-page grid gap-10 lg:grid-cols-2"><ImageGallery images={product.images || []} name={product.name} /><div><p className="text-sm font-bold uppercase tracking-wider text-[#9b6b43]">{product.category?.name}</p><h1 className="font-display mt-2 text-4xl font-bold">{product.name}</h1><p className="mt-4 text-3xl font-bold text-[#7a4a28]">${product.price}</p><p className="mt-5 leading-8 text-[#6b5647]">{product.description}</p><div className="mt-6 grid gap-3 text-sm"><p><strong>Materials:</strong> {(product.materials || []).join(', ')}</p><p><strong>Dimensions:</strong> {Object.values(product.dimensions || {}).filter(Boolean).join(' x ')}</p><p><strong>Availability:</strong> {product.stock > 0 ? 'In Stock' : 'Out of Stock'}</p></div><div className="mt-7 flex items-center gap-3"><button className="rounded-md border p-3" onClick={() => setQty(Math.max(1, qty - 1))}><Minus size={16} /></button><span className="w-10 text-center font-bold">{qty}</span><button className="rounded-md border p-3" onClick={() => setQty(qty + 1)}><Plus size={16} /></button></div><button className="btn-primary mt-7" onClick={() => addItem(product, qty)}><ShoppingBag size={18} /> Add To Cart</button></div></div></section>;
}
