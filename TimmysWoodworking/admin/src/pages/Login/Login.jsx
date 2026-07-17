import { Eye, EyeOff, Loader2, Lock } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
export default function Login() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const { login } = useAuth();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const submit = async (data) => {
    if (loading) return;
    setLoading(true);
    try {
      await login(data);
      toast.success('Welcome back');
      navigate('/');
    } catch (error) {
      toast.error(error?.response?.data?.message || 'Invalid admin credentials');
    } finally {
      setLoading(false);
    }
  };
  return <section className="grid min-h-screen place-items-center bg-[#2b1a10] p-4"><form onSubmit={handleSubmit(submit)} className="card w-full max-w-md p-6 sm:p-8"><div className="inline-flex rounded-lg bg-[#f4eee5] p-3 text-[#7a4a28]"><Lock /></div><h1 className="font-display mt-4 text-3xl font-bold">Admin Login</h1><p className="mt-2 text-sm text-[#6b5647]">Manage products, orders, requests, and website settings.</p><input className="input mt-6" placeholder="Email" type="email" {...register('email', { required: true })} />{errors.email && <p className="mt-1 text-xs text-red-700">Email is required</p>}<div className="relative mt-4"><input className="input pr-12" type={showPassword ? 'text' : 'password'} placeholder="Password" {...register('password', { required: true })} /><button type="button" className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-[#6b5647]" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? 'Hide password' : 'Show password'}>{showPassword ? <EyeOff size={18} /> : <Eye size={18} />}</button></div>{errors.password && <p className="mt-1 text-xs text-red-700">Password is required</p>}<button disabled={loading} className="btn-primary mt-6 w-full cursor-pointer">{loading ? <Loader2 className="animate-spin" size={18} /> : null}{loading ? 'Logging in' : 'Login'}</button></form></section>;
}
