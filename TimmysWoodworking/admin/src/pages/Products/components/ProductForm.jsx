import { useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { adminProductApi } from '../../../services/api.js';
export default function ProductForm({ categories, onSaved }) {
  const { register, handleSubmit, reset } = useForm();
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const selectedImages = Array.from(images || []);
  const submit = async (data) => {
    setLoading(true);
    try {
      const form = new FormData();
      Object.entries(data).forEach(([k, v]) => form.append(k, v));
      selectedImages.forEach((file) => form.append('images', file));
      await adminProductApi.create(form);
      toast.success('Product saved');
      reset();
      setImages([]);
      onSaved();
    } catch (error) {
      toast.error(error?.response?.data?.message || 'Product could not be saved');
    } finally {
      setLoading(false);
    }
  };
  return <form onSubmit={handleSubmit(submit)} className="card grid gap-4 p-5 md:grid-cols-3"><input className="input" placeholder="Name" {...register('name', { required: true })} /><input className="input" type="number" step="0.01" placeholder="Price" {...register('price', { required: true })} /><select className="input" {...register('category', { required: true })}><option value="">Category</option>{categories.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}</select><input className="input" type="number" placeholder="Stock" {...register('stock')} /><input className="input" placeholder="Materials comma separated" {...register('materials')} /><label className="flex items-center gap-2 rounded-md border px-4"><input type="checkbox" {...register('featured')} /> Featured</label><textarea className="input md:col-span-3" placeholder="Description" {...register('description', { required: true })} /><input className="input md:col-span-2" type="file" accept="image/jpeg,image/png,image/webp" multiple onChange={(e) => setImages(e.target.files)} /><button disabled={loading} className="btn-primary cursor-pointer">{loading ? 'Uploading...' : 'Add Product'}</button>{selectedImages.length > 0 && <div className="md:col-span-3 grid grid-cols-3 gap-3 sm:grid-cols-5">{selectedImages.map((file) => <img key={file.name} src={URL.createObjectURL(file)} alt={file.name} className="aspect-square rounded-md object-cover" />)}</div>}</form>;
}
