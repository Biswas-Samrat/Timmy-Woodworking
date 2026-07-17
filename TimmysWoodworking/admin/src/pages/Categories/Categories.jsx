import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import PageHeader from '../../components/PageHeader.jsx';
import { adminCategoryApi } from '../../services/api.js';
export default function Categories() {
  const [items, setItems] = useState([]);
  const { register, handleSubmit, reset } = useForm();
  const load = () => adminCategoryApi.list().then(setItems).catch(() => {});
  useEffect(load, []);
  const submit = async (data) => { await adminCategoryApi.create(data); toast.success('Category added'); reset(); load(); };
  return <><PageHeader title="Categories" /><form onSubmit={handleSubmit(submit)} className="card flex flex-col gap-3 p-5 sm:flex-row"><input className="input" placeholder="Name" {...register('name', { required: true })} /><input className="input" placeholder="Description" {...register('description')} /><button className="btn-primary">Add</button></form><div className="mt-6 grid gap-3">{items.map((cat) => <div className="card flex justify-between p-4" key={cat._id}><span>{cat.name}</span><button onClick={async () => { await adminCategoryApi.remove(cat._id); load(); }} className="text-red-600">Delete</button></div>)}</div></>;
}
