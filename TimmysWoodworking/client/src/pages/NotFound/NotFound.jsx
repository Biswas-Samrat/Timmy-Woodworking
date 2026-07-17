import { Link } from 'react-router-dom';
export default function NotFound() { return <section className="section"><div className="container-page text-center"><h1 className="font-display text-6xl font-bold">404</h1><p className="mt-3 text-[#6b5647]">This page was not found.</p><Link className="btn-primary mt-6" to="/">Back Home</Link></div></section>; }
