import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar.jsx';
export default function AdminLayout() { return <div className="min-h-screen bg-[#f7f3ed] lg:flex"><Sidebar /><main className="min-w-0 flex-1 p-4 lg:p-8"><Outlet /></main></div>; }
