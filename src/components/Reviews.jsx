import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import SectionDivider from "./SectionDivider";
import SectionDoodles from "./SectionDoodles";

const ease = [0.16, 1, 0.3, 1];

// Google Place ID for Centro Carni Chito — the same value that goes in the
// GOOGLE_PLACE_ID env var on Netlify. Find it with Google's Place ID Finder
// (https://developers.google.com/maps/documentation/places/web-service/place-id)
// or in the Google Business Profile dashboard. It looks like "ChIJN1t_tDeuEmsRUsoyG83frY4".
//
// Once set, the rating box opens Google's "write a review" dialog for the shop
// directly. Until then it falls back to the Maps listing, which still gets people
// there but takes an extra tap.
const GOOGLE_PLACE_ID = "";

const MAPS_FALLBACK_URL =
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent("Centro Carni Chito, Via San Pardo 97, Matera");

const GOOGLE_REVIEWS_URL = GOOGLE_PLACE_ID
  ? `https://search.google.com/local/writereview?placeid=${GOOGLE_PLACE_ID}`
  : MAPS_FALLBACK_URL;

// Shown until the Netlify function answers, and whenever it can't (local dev,
// missing API key, Google outage). Keep it roughly in step with the real rating.
const FALLBACK_RATING = 4.8;

const RATING_ENDPOINT = "/.netlify/functions/google-reviews";

// Five stars filled proportionally to the rating, so the visual can't drift away
// from the number next to it.
function RatingStars({ rating, size = 16 }) {
  const pct = Math.max(0, Math.min(1, rating / 5)) * 100;

  return (
    <span className="relative inline-flex shrink-0" aria-hidden="true">
      <span className="flex items-center gap-0.5">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} size={size} className="shrink-0 fill-transparent text-brass/35" />
        ))}
      </span>
      <span
        className="absolute inset-y-0 left-0 overflow-hidden"
        style={{ width: `${pct}%` }}
      >
        <span className="flex w-max items-center gap-0.5">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} size={size} className="shrink-0 fill-brass text-brass" />
          ))}
        </span>
      </span>
    </span>
  );
}

function GoogleMark() {
  return (
    <svg viewBox="0 0 48 48" className="h-5 w-5" aria-hidden="true">
      <path
        fill="#EA4335"
        d="M24 9.5c3.4 0 6.4 1.2 8.8 3.5l6.6-6.6C35.3 2.5 30 0 24 0 14.6 0 6.5 5.4 2.5 13.2l7.7 6C12.1 13 17.6 9.5 24 9.5z"
      />
      <path
        fill="#4285F4"
        d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.6c-.5 3-2.2 5.5-4.7 7.2l7.3 5.7c4.3-4 6.8-9.8 6.8-17.4z"
      />
      <path
        fill="#FBBC05"
        d="M10.2 19.2A14.5 14.5 0 0 0 9.5 24c0 1.7.3 3.3.7 4.8l-7.7 6A24 24 0 0 1 0 24c0-3.9.9-7.6 2.5-10.8z"
      />
      <path
        fill="#34A853"
        d="M24 48c6 0 11.3-2 15.1-5.4l-7.3-5.7c-2 1.4-4.6 2.2-7.8 2.2-6.4 0-11.9-3.5-13.8-8.8l-7.7 6C6.5 42.6 14.6 48 24 48z"
      />
    </svg>
  );
}

function ReviewCard({ review }) {
  const { t } = useTranslation();
  return (
    <div className="w-[320px] sm:w-[380px] shrink-0 bg-marble border border-brass/15 hover:border-brass/40 p-7 flex flex-col gap-4 transition-colors duration-500">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-full bg-oxblood/70 flex items-center justify-center font-serif text-marble text-sm">
            {review.name
              .split(" ")
              .map((n) => n[0])
              .join("")}
          </div>
          <div>
            <p className="text-ink text-sm font-medium leading-tight">
              {review.name}
            </p>
            <p className="text-ink/40 text-[10px] uppercase tracking-wider">
              {t("reviews.verified")}
            </p>
          </div>
        </div>
        <GoogleMark />
      </div>

      <div className="flex items-center gap-0.5">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            size={14}
            className={
              i < review.rating
                ? "fill-brass text-brass"
                : "fill-transparent text-ink/20"
            }
          />
        ))}
      </div>

      <p className="text-ink/70 text-sm leading-relaxed relative">
        <Quote className="h-4 w-4 text-brass/40 mb-1" />
        {review.text}
      </p>
    </div>
  );
}

export default function Reviews() {
  const { t, i18n } = useTranslation();
  const items = t("reviews.items", { returnObjects: true });
  const loop = [...items, ...items];
  const [rating, setRating] = useState(FALLBACK_RATING);

  useEffect(() => {
    const controller = new AbortController();

    fetch(RATING_ENDPOINT, { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && typeof data.rating === "number") setRating(data.rating);
      })
      .catch(() => {
        // Offline, local dev, or the key isn't set — the fallback already covers it.
      });

    return () => controller.abort();
  }, []);

  // Google shows "4,8" in Italian and "4.8" in English — follow suit.
  const ratingLabel = rating.toLocaleString(
    i18n.language?.startsWith("it") ? "it-IT" : "en-GB",
    { minimumFractionDigits: 1, maximumFractionDigits: 1 },
  );

  return (
    <section
      id="reviews"
      className="relative bg-marble-dark py-28 sm:py-36 overflow-hidden"
    >
      <SectionDoodles set="reviews" />
      <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8, ease }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="section-eyebrow">{t("reviews.eyebrow")}</span>
          <h2 className="section-title mt-4 text-balance">
            {t("reviews.title")}
          </h2>
          <a
            href={GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t("reviews.writeReview")}
            title={t("reviews.writeReview")}
            className="group mt-7 inline-flex items-center gap-2.5 border border-brass-dark/40 px-5 py-2.5 transition-colors duration-500 hover:border-brass-dark/80 hover:bg-brass-dark/10"
          >
            <RatingStars rating={rating} />
            <span className="text-sm text-ink/75 transition-colors duration-500 group-hover:text-ink">
              {ratingLabel}/5 · Google
            </span>
          </a>
        </motion.div>
      </div>

      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-40 bg-gradient-to-r from-marble-dark to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-40 bg-gradient-to-l from-marble-dark to-transparent z-10" />

        <div className="group overflow-hidden">
          <div className="flex gap-6 w-max animate-marquee group-hover:[animation-play-state:paused] px-6">
            {loop.map((review, i) => (
              <ReviewCard key={`${review.name}-${i}`} review={review} />
            ))}
          </div>
        </div>
      </div>

      <SectionDivider to="marble" />
    </section>
  );
}
