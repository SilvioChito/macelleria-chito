import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import SectionDivider from "./SectionDivider";

const ease = [0.16, 1, 0.3, 1];

const GOOGLE_REVIEWS_URL =
  "https://www.google.com/search?q=Macelleria+Chito+Recensioni&tbm=lcl#lkt=LocalPoiReviews";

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
  const { t } = useTranslation();
  const items = t("reviews.items", { returnObjects: true });
  const loop = [...items, ...items];

  return (
    <section
      id="reviews"
      className="relative bg-marble-dark py-28 sm:py-36 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8, ease }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="section-eyebrow">{t("reviews.eyebrow")}</span>
          <h2 className="section-title mt-4 mb-5 text-balance">
            {t("reviews.title")}
          </h2>
          <p className="text-ink/65 leading-relaxed mb-2">
            {t("reviews.subtitle")}
          </p>
          <div className="flex items-center justify-center gap-2 mt-4">
            <div className="flex items-center gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={16} className="fill-brass text-brass" />
              ))}
            </div>
            <span className="text-ink/70 text-sm">4.8/5 · Google</span>
          </div>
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

      <div className="max-w-7xl mx-auto px-6 lg:px-10 mt-14 text-center">
        <a
          href={GOOGLE_REVIEWS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-outline"
        >
          {t("reviews.cta")}
        </a>
      </div>

      <SectionDivider to="marble" />
    </section>
  );
}
