import { MessageCircle } from 'lucide-react';
import { FaFacebookF } from 'react-icons/fa';
export default function BusinessInfo() {
  return <aside className="card h-fit p-6"><h2 className="font-display text-2xl font-bold">Business Information</h2><div className="mt-4 grid gap-3 text-[#6b5647]"><p>(555) 013-WOOD</p><p>hello@timmyswoodworking.com</p><p>42 Timber Lane, USA</p></div><div className="mt-6 flex gap-3"><a className="btn-secondary" href="https://facebook.com"><FaFacebookF /> Facebook</a><a className="btn-secondary" href="https://m.me"><MessageCircle size={18} /> Messenger</a></div></aside>;
}
