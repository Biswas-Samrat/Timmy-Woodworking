import { Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext.jsx';
import CartSummary from './components/CartSummary.jsx';

export default function Cart() {
  const { items, updateQty, removeItem } = useCart();
  return <section className="section"><div className="container-page"><h1 className="font-display text-4xl font-bold">Cart</h1>{!items.length ? <div className="mt-8 card p-8"><p>Your cart is empty.</p><Link className="btn-primary mt-5" to="/shop">Continue Shopping</Link></div> : <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]"><div className="grid gap-4">{items.map((item) => <div key={item._id} className="card flex gap-4 p-4"><img className="h-24 w-24 rounded-md object-cover" src={item.images?.[0]?.url} alt={item.name} /><div className="flex-1"><h2 className="font-bold">{item.name}</h2><p className="text-[#7a4a28]">${item.price}</p><input className="input mt-3 max-w-24" type="number" min="1" value={item.quantity} onChange={(e) => updateQty(item._id, Number(e.target.value))} /></div><button onClick={() => removeItem(item._id)} className="self-start rounded-md p-2 text-red-600"><Trash2 /></button></div>)}</div><CartSummary /></div>}</div></section>;
}
