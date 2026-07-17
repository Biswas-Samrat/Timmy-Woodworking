import { useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext.jsx';
import { orderApi } from '../../services/api.js';
import DemoPayment from './components/DemoPayment.jsx';
import OrderSummary from './components/OrderSummary.jsx';

export default function Checkout() {
  const { register, handleSubmit } = useForm();
  const [paymentMethod, setPaymentMethod] = useState('Demo Credit Card');
  const [loading, setLoading] = useState(false);
  const cart = useCart();
  const navigate = useNavigate();
  const onSubmit = async (form) => {
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 2000));
    try {
      const order = await orderApi.create({ customer: form, notes: form.notes, paymentMethod, items: cart.items.map((item) => ({ product: item._id, quantity: item.quantity })) });
      cart.clearCart();
      toast.success('Payment success');
      navigate(`/order-success/${order._id}`);
    } catch {
      toast.error('Demo order could not reach the API. Check backend settings.');
    } finally { setLoading(false); }
  };
  return <section className="section"><form onSubmit={handleSubmit(onSubmit)} className="container-page grid gap-8 lg:grid-cols-[1fr_380px]"><div className="card p-6"><h1 className="font-display text-3xl font-bold">Checkout</h1><div className="mt-6 grid gap-4 sm:grid-cols-2">{['firstName','lastName','email','phone','address','city','state','zipCode','country'].map((field) => <input key={field} className="input" placeholder={field.replace(/([A-Z])/g, ' $1')} {...register(field, { required: field !== 'phone' })} />)}<textarea className="input sm:col-span-2" placeholder="Order Notes" rows="4" {...register('notes')} /></div><DemoPayment value={paymentMethod} onChange={setPaymentMethod} /></div><OrderSummary loading={loading} /></form></section>;
}
