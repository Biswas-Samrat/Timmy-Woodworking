const process = ['Consultation', 'Material selection', 'Joinery and shaping', 'Finish and delivery'];

export default function CraftProcess() {
  return (
    <section className="section bg-[#f4eee5]">
      <div className="container-page">
        <div className="grid gap-8 lg:grid-cols-[360px_minmax(0,1fr)]">
          <div>
            <p className="text-sm font-bold uppercase tracking-wider text-[#9b6b43]">Craftsmanship</p>
            <h2 className="font-display mt-2 text-3xl font-bold">Our process is deliberate from sketch to final finish.</h2>
            <p className="mt-4 leading-8 text-[#6b5647]">Every build starts with real use: where it lives, how it feels in hand, and how it should age.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {process.map((item, index) => <div key={item} className="rounded-lg bg-white p-6 shadow-sm"><span className="text-sm font-bold text-[#9b6b43]">0{index + 1}</span><h3 className="font-display mt-2 text-xl font-bold">{item}</h3><p className="mt-3 text-sm leading-6 text-[#6b5647]">Measured decisions, clean communication, and durable woodworking guide this stage.</p></div>)}
          </div>
        </div>
      </div>
    </section>
  );
}
