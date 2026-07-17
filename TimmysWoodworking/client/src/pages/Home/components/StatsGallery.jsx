const stats = [['250+', 'Custom pieces built'], ['18', 'Wood species sourced'], ['4.9/5', 'Client satisfaction'], ['10 yr', 'Craftsmanship mindset']];
const images = [
  'https://images.unsplash.com/photo-1601058268499-e52658b8bb88?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1567016526105-22da7c13161a?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=900&q=80'
];

export default function StatsGallery() {
  return (
    <section className="section">
      <div className="container-page">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map(([value, label]) => <div key={label} className="rounded-lg border border-[#eadfd1] bg-white p-6 text-center"><strong className="font-display text-3xl text-[#7a4a28]">{value}</strong><p className="mt-2 text-sm font-semibold text-[#6b5647]">{label}</p></div>)}
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {images.map((image, index) => <img key={image} src={image} alt={`Workshop gallery ${index + 1}`} className="h-72 w-full rounded-lg object-cover shadow-sm" />)}
        </div>
      </div>
    </section>
  );
}
