import { ChevronDown, Search } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { faqApi } from "../services/api.js";

const fallbackFaqs = [
  {
    _id: "quote",
    question: "How do custom furniture quotes work?",
    answer:
      "Share your room, dimensions, wood preference, finish, timeline, and reference images. We review the request and reply with next steps.",
  },
  {
    _id: "timeline",
    question: "How long does a custom piece take?",
    answer:
      "Most projects take 4 to 10 weeks depending on complexity, finish, and workshop schedule.",
  },
  {
    _id: "delivery",
    question: "Do you offer delivery and installation?",
    answer:
      "Yes. Delivery and installation can be requested with your commission form and priced with the quote.",
  },
];

export default function FAQSection({ compact = false }) {
  const [faqs, setFaqs] = useState(fallbackFaqs);
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState("quote");

  useEffect(() => {
    faqApi
      .list()
      .then((items) => setFaqs(items.length ? items : fallbackFaqs))
      .catch(() => setFaqs(fallbackFaqs));
  }, []);

  const visible = useMemo(() => {
    const term = search.toLowerCase();
    return faqs
      .filter((faq) =>
        `${faq.question} ${faq.answer}`.toLowerCase().includes(term),
      )
      .slice(0, compact ? 4 : undefined);
  }, [compact, faqs, search]);

  return (
    <section className="section bg-white">
      <div className="container-page">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-bold uppercase tracking-wider text-[#9b6b43]">
            FAQ
          </p>
          <h2 className="font-display mt-2 text-3xl font-bold sm:text-4xl">
            Questions before the first cut
          </h2>
        </div>
        {!compact && (
          <label className="mx-auto mt-8 flex max-w-2xl items-center gap-3 rounded-md border border-[#d8c8b5] bg-[#fbfaf7] px-4 py-3">
            <Search size={18} className="text-[#9b6b43]" />
            <input
              className="w-full bg-transparent text-sm outline-none"
              placeholder="Search answers"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </label>
        )}
        <div className="mx-auto mt-8 grid max-w-4xl gap-3">
          {visible.map((faq) => (
            <article
              key={faq._id}
              className="overflow-hidden rounded-lg border border-[#eadfd1] bg-[#fbfaf7]"
            >
              <button
                className="flex w-full cursor-pointer items-center justify-between gap-4 p-4 text-left font-semibold text-[#271a12] sm:p-5"
                onClick={() => setOpen(open === faq._id ? "" : faq._id)}
              >
                <span>{faq.question}</span>
                <ChevronDown
                  className={`shrink-0 transition ${open === faq._id ? "rotate-180" : ""}`}
                  size={18}
                />
              </button>
              {open === faq._id && (
                <p className="border-t border-[#eadfd1] px-4 py-4 text-sm leading-7 text-[#6b5647] sm:px-5 animate-slideDown">
                  {faq.answer}
                </p>
              )}
              <style>{`
                @keyframes slideDown {
                  from {
                    opacity: 0;
                    transform: translateY(-10px);
                  }
                  to {
                    opacity: 1;
                    transform: translateY(0);
                  }
                }
                .animate-slideDown {
                  animation: slideDown 0.3s ease-out;
                }
              `}</style>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
