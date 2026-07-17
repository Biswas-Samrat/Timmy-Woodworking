import { ArrowDown, ArrowUp, Edit3, Plus, Trash2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import PageHeader from '../../components/PageHeader.jsx';
import { adminFaqApi } from '../../services/api.js';

export default function FAQs() {
  const [items, setItems] = useState([]);
  const [editing, setEditing] = useState(null);
  const { register, handleSubmit, reset } = useForm({ defaultValues: { enabled: true } });
  const load = () => adminFaqApi.list().then(setItems).catch(() => toast.error('Could not load FAQs'));
  useEffect(load, []);

  const submit = async (data) => {
    const payload = { ...data, order: Number(data.order || 0), enabled: Boolean(data.enabled) };
    if (editing) await adminFaqApi.update(editing._id, payload);
    else await adminFaqApi.create(payload);
    toast.success(editing ? 'FAQ updated' : 'FAQ added');
    setEditing(null);
    reset({ question: '', answer: '', order: 0, enabled: true });
    load();
  };

  const move = async (item, delta) => {
    await adminFaqApi.update(item._id, { order: (item.order || 0) + delta });
    load();
  };

  return <><PageHeader title="FAQ Management" subtitle="Add, edit, reorder, enable, or disable public FAQs." /><form onSubmit={handleSubmit(submit)} className="card grid gap-4 p-5 lg:grid-cols-[minmax(0,1fr)_160px]"><input className="input lg:col-span-2" placeholder="Question" {...register('question', { required: true })} /><textarea className="input min-h-28 lg:col-span-2" placeholder="Answer" {...register('answer', { required: true })} /><input className="input" type="number" placeholder="Order" {...register('order')} /><label className="flex items-center gap-2 rounded-md border border-[#d8c8b5] bg-white px-4 text-sm font-semibold"><input type="checkbox" {...register('enabled')} /> Enabled</label><button className="btn-primary cursor-pointer lg:col-span-2">{editing ? <Edit3 size={18} /> : <Plus size={18} />}{editing ? 'Update FAQ' : 'Add FAQ'}</button></form><div className="mt-6 grid gap-4">{items.map((item) => <article className="card p-5" key={item._id}><div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between"><div className="min-w-0"><p className="text-xs font-bold uppercase text-[#9b6b43]">{item.enabled ? 'Enabled' : 'Disabled'} - Order {item.order || 0}</p><h2 className="mt-1 font-bold">{item.question}</h2><p className="mt-2 text-sm leading-6 text-[#6b5647]">{item.answer}</p></div><div className="flex shrink-0 flex-wrap gap-2"><button className="btn-secondary cursor-pointer px-3 py-2" onClick={() => move(item, -1)}><ArrowUp size={16} /></button><button className="btn-secondary cursor-pointer px-3 py-2" onClick={() => move(item, 1)}><ArrowDown size={16} /></button><button className="btn-secondary cursor-pointer px-3 py-2" onClick={() => { setEditing(item); reset(item); }}><Edit3 size={16} /></button><button className="btn-secondary cursor-pointer px-3 py-2 text-red-700" onClick={() => adminFaqApi.remove(item._id).then(load)}><Trash2 size={16} /></button></div></div></article>)}</div></>;
}
