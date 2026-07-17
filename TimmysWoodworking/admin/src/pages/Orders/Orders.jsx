import { useEffect, useState } from 'react';
import PageHeader from '../../components/PageHeader.jsx';
import { adminOrderApi } from '../../services/api.js';
export default function Orders() {
  const [orders, setOrders] = useState([]);
  const load = () => adminOrderApi.list().then(setOrders).catch(() => {});
  useEffect(load, []);
  return <><PageHeader title="Orders" subtitle="View orders, customers, details, and update status." /><div className="card overflow-auto"><table className="w-full text-left text-sm"><thead><tr className="border-b"><th className="p-4">Order</th><th>Customer</th><th>Total</th><th>Status</th></tr></thead><tbody>{orders.map((o) => <tr key={o._id} className="border-b"><td className="p-4">{o.orderNumber}</td><td>{o.customer?.firstName} {o.customer?.lastName}</td><td>${o.total}</td><td><select className="input max-w-40" value={o.status} onChange={(e) => adminOrderApi.updateStatus(o._id, e.target.value).then(load)}>{['Pending','Processing','Completed','Cancelled'].map((s) => <option key={s}>{s}</option>)}</select></td></tr>)}</tbody></table></div></>;
}
