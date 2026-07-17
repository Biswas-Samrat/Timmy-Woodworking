import { Loader2 } from 'lucide-react';
import { useCart } from '../../../context/CartContext.jsx';
export default function OrderSummary({ loading }) {
  const { items, subtotal, shipping, total } = useCart();
  return <aside className="card h-fit p-6"><h2 className="font-display text-2xl font-bold">Order Summary</h2><div className="mt-5 grid gap-3">{items.map((item) => <p className="flex justify-between text-sm" key={item._id}><span>{item.name} x {item.quantity}</span><strong>${(item.price * item.quantity).toFixed(2)}</strong></p>)}</div><div className="mt-5 border-t pt-4 text-sm"><p className="flex justify-between"><span>Subtotal</span><strong>${subtotal.toFixed(2)}</strong></p><p className="mt-2 flex justify-between"><span>Shipping</span><strong>${shipping.toFixed(2)}</strong></p><p className="mt-3 flex justify-between text-lg"><span>Total</span><strong>${total.toFixed(2)}</strong></p></div><button disabled={loading || !items.length} className="btn-primary mt-6 w-full">{loading && <Loader2 className="animate-spin" size={18} />} {loading ? 'Processing Demo Payment' : 'Place Order'}</button></aside>;
}
