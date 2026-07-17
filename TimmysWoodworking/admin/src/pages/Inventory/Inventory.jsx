import { useEffect, useState } from 'react';
import PageHeader from '../../components/PageHeader.jsx';
import { adminProductApi } from '../../services/api.js';
export default function Inventory() {
  const [products, setProducts] = useState([]);
  useEffect(() => { adminProductApi.list().then(setProducts).catch(() => {}); }, []);
  return <><PageHeader title="Inventory" subtitle="Stock overview." /><div className="grid gap-3">{products.map((p) => <div className="card flex justify-between p-4" key={p._id}><span>{p.name}</span><strong>{p.stock} in stock</strong></div>)}</div></>;
}
