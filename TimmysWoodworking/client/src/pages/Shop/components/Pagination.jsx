export default function Pagination({ page, pages, onPage }) {
  if (pages <= 1) return null;
  return <div className="mt-8 flex justify-center gap-2">{Array.from({ length: pages }, (_, i) => i + 1).map((item) => <button key={item} onClick={() => onPage(item)} className={`rounded-md px-4 py-2 font-semibold ${item === page ? 'bg-[#7a4a28] text-white' : 'bg-white text-[#4d3020]'}`}>{item}</button>)}</div>;
}
