import { useEffect, useState } from 'react';
import PageHeader from '../../components/PageHeader.jsx';
import { adminCustomerApi } from '../../services/api.js';
export default function Customers() {
  const [customers, setCustomers] = useState([]);
  useEffect(() => { adminCustomerApi.list().then(setCustomers).catch(() => {}); }, []);
  return <><PageHeader title="Customers" subtitle="Customer list and order history entry point." /><div className="grid gap-3">{customers.map((c) => <div className="card p-4" key={c._id}><strong>{c.firstName} {c.lastName}</strong><p className="text-sm text-[#6b5647]">{c.email} - {c.phone}</p></div>)}</div></>;
}
