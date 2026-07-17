import { Boxes, FolderTree, HelpCircle, Home, Inbox, LogOut, Menu, Package, Settings, ShoppingCart, User, Users, Wrench, X } from 'lucide-react';
import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
const links = [['/', Home, 'Dashboard'], ['/products', Package, 'Products'], ['/categories', FolderTree, 'Categories'], ['/orders', ShoppingCart, 'Orders'], ['/customers', Users, 'Customers'], ['/messages', Inbox, 'Messages'], ['/custom-orders', Wrench, 'Custom Orders'], ['/faqs', HelpCircle, 'FAQs'], ['/inventory', Boxes, 'Inventory'], ['/settings', Settings, 'Settings'], ['/profile', User, 'Profile']];
export default function Sidebar() {
  const [open, setOpen] = useState(false);
  const { logout } = useAuth();
  const navigate = useNavigate();
  const content = <><h1 className="font-display px-3 py-4 text-xl font-extrabold text-[#4d3020]">Timmy's Admin</h1><nav className="grid gap-1">{links.map(([to, Icon, label]) => <NavLink onClick={() => setOpen(false)} key={to} to={to} className={({ isActive }) => `flex items-center gap-3 rounded-md px-3 py-3 text-sm font-semibold ${isActive ? 'bg-[#7a4a28] text-white' : 'text-[#5f4a3a] hover:bg-[#f4eee5]'}`}><Icon size={18} />{label}</NavLink>)}</nav><button onClick={() => { logout(); navigate('/login'); }} className="mt-4 flex w-full cursor-pointer items-center gap-3 rounded-md px-3 py-3 text-sm font-semibold text-red-700 hover:bg-red-50"><LogOut size={18} />Logout</button></>;
  return <><div className="sticky top-0 z-40 flex items-center justify-between border-b border-[#eadfd1] bg-white p-4 lg:hidden"><strong className="font-display text-[#4d3020]">Timmy's Admin</strong><button className="cursor-pointer rounded-md p-2" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button></div><aside className={`${open ? 'block' : 'hidden'} border-r border-[#eadfd1] bg-white p-4 lg:block lg:min-h-screen lg:w-72 lg:shrink-0`}>{content}</aside></>;
}
