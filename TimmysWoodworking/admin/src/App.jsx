import { Navigate, Route, Routes } from 'react-router-dom';
import AdminLayout from './components/AdminLayout.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import Categories from './pages/Categories/Categories.jsx';
import CustomOrders from './pages/CustomOrders/CustomOrders.jsx';
import Customers from './pages/Customers/Customers.jsx';
import Dashboard from './pages/Dashboard/Dashboard.jsx';
import Inventory from './pages/Inventory/Inventory.jsx';
import FAQs from './pages/FAQs/FAQs.jsx';
import Login from './pages/Login/Login.jsx';
import Messages from './pages/Messages/Messages.jsx';
import Orders from './pages/Orders/Orders.jsx';
import Products from './pages/Products/Products.jsx';
import Profile from './pages/Profile/Profile.jsx';
import Settings from './pages/Settings/Settings.jsx';

export default function App() {
  return <Routes><Route path="/login" element={<Login />} /><Route path="/" element={<ProtectedRoute><AdminLayout /></ProtectedRoute>}><Route index element={<Dashboard />} /><Route path="products" element={<Products />} /><Route path="categories" element={<Categories />} /><Route path="orders" element={<Orders />} /><Route path="customers" element={<Customers />} /><Route path="messages" element={<Messages />} /><Route path="custom-orders" element={<CustomOrders />} /><Route path="faqs" element={<FAQs />} /><Route path="inventory" element={<Inventory />} /><Route path="settings" element={<Settings />} /><Route path="profile" element={<Profile />} /></Route><Route path="*" element={<Navigate to="/" />} /></Routes>;
}
