import { useEffect } from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { useLenis } from "../lib/LenisProvider";

const ease = [0.16, 1, 0.3, 1];

export default function Lightbox({
  photos,
  items,
  index,
  direction,
  onClose,
  onPrev,
  onNext,
}) {
  const { t } = useTranslation();
  const lenis = useLenis();
  const item = items[index];

  // Freeze the page behind the overlay while it is open.
  useEffect(() => {
    lenis?.stop();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      lenis?.start();
      document.body.style.overflow = previousOverflow;
    };
  }, [lenis]);

  useEffect(() => {
    function onKeyDown(e) {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft") onPrev();
      else if (e.key === "ArrowRight") onNext();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose, onPrev, onNext]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35, ease }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-ink-dark/80 backdrop-blur-[3px] px-4 py-16 sm:px-16"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label={t("gallery.lightbox.close")}
        className="absolute top-5 right-5 z-10 grid h-11 w-11 place-items-center rounded-full border border-marble/25 text-marble/80 transition-colors duration-300 hover:border-marble/50 hover:text-marble"
      >
        <X className="h-5 w-5" strokeWidth={1.5} />
      </button>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onPrev();
        }}
        aria-label={t("gallery.lightbox.prev")}
        className="absolute left-3 sm:left-6 z-10 grid h-12 w-12 place-items-center rounded-full border border-marble/25 text-marble/80 transition-colors duration-300 hover:border-marble/50 hover:text-marble"
      >
        <ChevronLeft className="h-6 w-6" strokeWidth={1.5} />
      </button>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onNext();
        }}
        aria-label={t("gallery.lightbox.next")}
        className="absolute right-3 sm:right-6 z-10 grid h-12 w-12 place-items-center rounded-full border border-marble/25 text-marble/80 transition-colors duration-300 hover:border-marble/50 hover:text-marble"
      >
        <ChevronRight className="h-6 w-6" strokeWidth={1.5} />
      </button>

      <motion.figure
        key={index}
        initial={{ opacity: 0, x: direction * 40, scale: 0.98 }}
        animate={{ opacity: 1, x: 0, scale: 1 }}
        transition={{ duration: 0.45, ease }}
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-full flex-col items-center gap-5"
      >
        <img
          src={photos[index]}
          alt={item.title}
          className="max-h-[72vh] w-auto max-w-full rounded-xl object-contain shadow-[0_30px_70px_-30px_rgba(0,0,0,0.8)]"
        />

        <figcaption className="text-center">
          <span className="block font-script italic text-2xl sm:text-3xl text-marble/95 text-balance">
            {item.title}
          </span>
          <span className="mt-2 block font-sans text-[10px] uppercase tracking-[0.28em] text-brass/80">
            {index + 1}/{items.length}
          </span>
        </figcaption>
      </motion.figure>
    </motion.div>
  );
}
