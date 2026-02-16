import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useScrollReveal } from "../hooks/useScrollReveal";

type GoogleReview = {
  author_name: string;
  profile_photo_url?: string;
  rating: number;
  text: string;
  relative_time_description?: string;
};

// Fallback manual în caz că API-ul Google nu răspunde
const fallbackTestimonials: GoogleReview[] = [
  {
    author_name: "Client Metallic Group",
    rating: 5,
    text: "Servicii foarte bune și montaj corect. Recomand!",
    profile_photo_url:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&h=100",
  },
];

export default function Testimonials() {
  const { ref, isVisible } = useScrollReveal();
  const [reviews, setReviews] = useState<GoogleReview[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const apiKey = import.meta.env.VITE_GOOGLE_PLACES_API_KEY;
    const placeId = import.meta.env.VITE_GOOGLE_PLACE_ID;

    if (!apiKey || !placeId) {
      setError("Lipsește configurarea pentru Google Places API.");
      setLoading(false);
      return;
    }

    const controller = new AbortController();

    const fetchReviews = async () => {
      try {
        const url = `https://maps.googleapis.com/maps/api/place/details/json?place_id=${placeId}&fields=rating,user_ratings_total,reviews&key=${apiKey}&language=ro`;
        const res = await fetch(url, { signal: controller.signal });
        const data = await res.json();

        if (data.status !== "OK" || !data.result?.reviews) {
          setError("Nu am putut încărca recenziile Google.");
          setReviews(fallbackTestimonials);
        } else {
          const onlyFiveStars: GoogleReview[] = data.result.reviews
            .filter((r: any) => r.rating === 5)
            .map((r: any) => ({
              author_name: r.author_name,
              profile_photo_url: r.profile_photo_url,
              rating: r.rating,
              text: r.text,
              relative_time_description: r.relative_time_description,
            }));

          setReviews(onlyFiveStars.length > 0 ? onlyFiveStars : fallbackTestimonials);
        }
      } catch (e) {
        if (e instanceof DOMException && e.name === "AbortError") return;
        setError("Nu am putut încărca recenziile Google.");
        setReviews(fallbackTestimonials);
      } finally {
        setLoading(false);
      }
    };

    fetchReviews();
    return () => controller.abort();
  }, []);

  const displayedReviews = reviews.slice(0, 6);

  return (
    <section className="py-20 bg-mg-black">
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-mg-yellow mb-4">
            Recenzii Google
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-2">
            Doar recenziile de <span className="font-bold text-mg-yellow">5 stele</span>,
            preluate direct din profilul Google Metallic Group.
          </p>
          <div className="flex items-center justify-center gap-2 text-gray-400 text-sm">
            <i className="fab fa-google text-mg-yellow" />
            <span>Recenzii afișate prin Google Places API</span>
          </div>
          {error && (
            <p className="mt-3 text-sm text-red-400">
              {error} – momentan afișăm un testimonial de rezervă.
            </p>
          )}
        </motion.div>

        {loading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Array.from({ length: 3 }).map((_, i) => (
              <div
                key={i}
                className="bg-mg-gray rounded-xl p-6 animate-pulse h-48"
              >
                <div className="h-4 w-24 bg-gray-700 rounded mb-4" />
                <div className="h-3 w-full bg-gray-700 rounded mb-2" />
                <div className="h-3 w-3/4 bg-gray-700 rounded mb-2" />
                <div className="h-3 w-2/3 bg-gray-700 rounded" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {displayedReviews.map((review, index) => (
              <motion.div
                key={`${review.author_name}-${index}`}
                className="bg-mg-gray rounded-xl p-6 hover:scale-105 transition-all duration-300"
                initial={{ opacity: 0, y: 50 }}
                animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{ duration: 0.8, delay: index * 0.15 }}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex text-mg-yellow">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <i key={i} className="fas fa-star" />
                    ))}
                  </div>
                  {review.relative_time_description && (
                    <span className="text-xs text-gray-400">
                      {review.relative_time_description}
                    </span>
                  )}
                </div>
                <p className="text-gray-300 mb-6 italic">"{review.text}"</p>
                <div className="flex items-center">
                  <img
                    src={
                      review.profile_photo_url ||
                      "https://maps.gstatic.com/mapfiles/place_api/icons/v1/png_71/restaurant-71.png"
                    }
                    alt={review.author_name}
                    className="w-12 h-12 rounded-full mr-4 object-cover"
                  />
                  <div>
                    <div className="font-bold text-mg-yellow">
                      {review.author_name}
                    </div>
                    <div className="text-xs text-gray-400">Recenzie Google</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
