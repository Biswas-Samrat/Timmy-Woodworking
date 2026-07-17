import { useEffect, useState } from 'react';
import PageHeader from '../../components/PageHeader.jsx';
import { adminMessageApi } from '../../services/api.js';
export default function Messages() {
  const [items, setItems] = useState([]);
  useEffect(() => { adminMessageApi.list().then(setItems).catch(() => {}); }, []);
  return <><PageHeader title="Messages" /><div className="grid gap-4">{items.map((m) => <article className="card p-5" key={m._id}><strong>{m.name}</strong><p className="text-sm text-[#6b5647]">{m.email}</p><p className="mt-3">{m.message}</p></article>)}</div></>;
}
