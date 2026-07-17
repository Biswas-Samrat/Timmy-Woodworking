import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { contactApi } from '../../../services/api.js';
export default function ContactForm() {
  const { register, handleSubmit, reset } = useForm();
  const submit = async (data) => { try { await contactApi.create(data); toast.success('Message sent'); reset(); } catch { toast.error('Message could not be sent'); } };
  return <form id="contact-form" onSubmit={handleSubmit(submit)} className="card grid gap-4 p-5 sm:p-6"><input className="input" placeholder="Name" {...register('name', { required: true })} /><input className="input" placeholder="Email" {...register('email', { required: true })} /><input className="input" placeholder="Phone" {...register('phone')} /><input className="input" placeholder="Subject" {...register('subject')} /><textarea className="input" rows="6" placeholder="Message" {...register('message', { required: true })} /><button className="btn-primary">Send Message</button></form>;
}
