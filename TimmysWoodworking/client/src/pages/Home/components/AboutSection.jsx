export default function AboutSection() {
  return (
    <section className="section">
      <div className="container-page grid items-center gap-8 lg:grid-cols-2">
        <img
          className="h-[420px] w-full rounded-lg object-cover"
          src="/workshop.jpg"
          alt="Woodworker shaping a board"
        />
        <div>
          <p className="text-sm font-bold uppercase tracking-wider text-[#9b6b43]">
            Our workshop
          </p>
          <h2 className="font-display mt-3 text-3xl font-bold">
            Built slowly, finished beautifully.
          </h2>
          <p className="mt-4 leading-8 text-[#6b5647]">
            Every Timmy's piece starts with careful lumber selection, practical
            design, and joinery chosen for years of real use. The result is
            furniture that feels quiet, sturdy, and personal.
          </p>
        </div>
      </div>
    </section>
  );
}
