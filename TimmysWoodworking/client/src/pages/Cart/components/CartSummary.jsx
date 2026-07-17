import { Link } from 'react-router-dom';
import { useCart } from '../../../context/CartContext.jsx';
export default function CartSummary() {
  const { subtotal, shipping, total } = useCart();
  return <aside className="card h-fit p-6"><h2 className="font-display text-2xl font-bold">Order Summary</h2><div className="mt-5 grid gap-3 text-sm"><p className="flex justify-between"><span>Subtotal</span><strong>${subtotal.toFixed(2)}</strong></p><p className="flex justify-between"><span>Shipping</span><strong>${shipping.toFixed(2)}</strong></p><p className="flex justify-between border-t pt-3 text-lg"><span>Total</span><strong>${total.toFixed(2)}</strong></p></div><Link className="btn-primary mt-6 w-full" to="/checkout">Checkout</Link><Link className="btn-secondary mt-3 w-full" to="/shop">Continue Shopping</Link></aside>;
}
