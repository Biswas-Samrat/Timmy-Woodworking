import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import PageHeader from '../../components/PageHeader.jsx';
import { adminCategoryApi, adminProductApi } from '../../services/api.js';
import ProductForm from './components/ProductForm.jsx';
export default function Products() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const load = () => { adminProductApi.list().then(setProducts).catch(() => {}); adminCategoryApi.list().then(setCategories).catch(() => {}); };
  useEffect(load, []);
  const remove = async (id) => { await adminProductApi.remove(id); toast.success('Product deleted'); load(); };
  return <><PageHeader title="Products" subtitle="Add, edit, upload images, set stock, price, category, and featured status." /><ProductForm categories={categories} onSaved={load} /><div className="mt-6 card overflow-auto"><table className="w-full text-left text-sm"><thead><tr className="border-b"><th className="p-4">Product</th><th>Price</th><th>Stock</th><th>Category</th><th></th></tr></thead><tbody>{products.map((p) => <tr key={p._id} className="border-b"><td className="p-4 font-semibold">{p.name}</td><td>${p.price}</td><td>{p.stock}</td><td>{p.category?.name}</td><td><button onClick={() => remove(p._id)} className="text-red-600">Delete</button></td></tr>)}</tbody></table></div></>;
}
