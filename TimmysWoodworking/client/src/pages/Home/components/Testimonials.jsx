import { Star } from "lucide-react";

const reviews = [
  {
    text: "The walnut table is the center of our home now.",
    author: "Sarah M.",
    rating: 5,
  },
  {
    text: "Beautiful communication and even better craftsmanship.",
    author: "James P.",
    rating: 5,
  },
  {
    text: "Our custom shelves fit perfectly and look incredible.",
    author: "Emma L.",
    rating: 5,
  },
];

const StarRating = ({ rating }) => (
  <div className="flex gap-1">
    {Array.from({ length: rating }).map((_, i) => (
      <Star key={i} size={16} className="fill-[#d4a574] text-[#d4a574]" />
    ))}
  </div>
);

export default function Testimonials() {
  return (
    <section className="section bg-gradient-to-b from-white to-[#f9f7f4]">
      <div className="container-page">
        <div className="max-w-2xl">
          <h2 className="font-display text-4xl font-bold text-gray-900">
            Customer Reviews
          </h2>
          <p className="mt-3 text-lg text-gray-600">
            Loved by customers, one piece at a time
          </p>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {reviews.map((review, index) => (
            <div
              key={review.author}
              className="group relative overflow-hidden rounded-xl bg-white p-8 shadow-lg transition-all duration-300 hover:shadow-2xl hover:-translate-y-1"
              style={{
                animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`,
              }}
            >
              <div className="absolute -left-4 -top-4 h-24 w-24 rounded-full bg-[#d4a574]/5 transition-all duration-300 group-hover:bg-[#d4a574]/10" />
              <div className="relative">
                <StarRating rating={review.rating} />
                <blockquote className="mt-4 leading-relaxed text-gray-700">
                  <p className="text-lg font-medium italic text-gray-900">
                    &quot;{review.text}&quot;
                  </p>
                </blockquote>
                <footer className="mt-6 flex items-center gap-3">
                  <div className="h-12 w-12 rounded-full bg-gradient-to-br from-[#d4a574] to-[#b8916a] flex items-center justify-center text-white font-bold">
                    {review.author.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">
                      {review.author}
                    </p>
                    <p className="text-sm text-gray-600">Verified Customer</p>
                  </div>
                </footer>
              </div>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
}
