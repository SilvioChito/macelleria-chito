import { useState, useCallback } from "react";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "framer-motion";
import SectionDivider from "./SectionDivider";
import SectionDoodles from "./SectionDoodles";
import Lightbox from "./Lightbox";
import salsicciaVitello from "../assets/photos/gallery/salsiccia-vitello.jpeg";
import costineManzo from "../assets/photos/gallery/costine-manzo.jpeg";
import straccettiVerdure from "../assets/photos/gallery/straccetti-verdure.jpeg";
import straccettiAsparagiFunghi from "../assets/photos/gallery/straccetti-asparagi-funghi.jpeg";
import involtiniAnimelle from "../assets/photos/gallery/involtini-animelle.jpeg";
import braciole from "../assets/photos/gallery/braciole.jpeg";
import bombette from "../assets/photos/gallery/bombette.jpeg";
import straccettiRomana from "../assets/photos/gallery/straccetti-romana.jpeg";
import hamburgerAssortiti from "../assets/photos/gallery/hamburger-assortiti.jpeg";
import straccettiImpanati from "../assets/photos/gallery/straccetti-impanati.jpeg";
import zampina from "../assets/photos/gallery/zampina.jpeg";
import ventagliPollo from "../assets/photos/gallery/ventagli-pollo.jpeg";

const ease = [0.16, 1, 0.3, 1];

// Same order as the gallery.items translation arrays.
const photos = [
  salsicciaVitello,
  costineManzo,
  straccettiVerdure,
  straccettiAsparagiFunghi,
  involtiniAnimelle,
  braciole,
  bombette,
  straccettiRomana,
  hamburgerAssortiti,
  straccettiImpanati,
  zampina,
  ventagliPollo,
];

// Mosaic tiles. Mobile/tablet: 2 columns, with two full-width "banner" tiles
// breaking the rhythm. Desktop (lg): an explicitly placed 6x6 mosaic so the
// large, tall and wide tiles always land where they were designed to.
const tiles = [
  "col-span-2 row-span-3 lg:col-start-1 lg:row-start-1 lg:col-span-3 lg:row-span-2",
  "row-span-2 lg:col-start-4 lg:row-start-1 lg:col-span-2 lg:row-span-1",
  "row-span-2 lg:col-start-6 lg:row-start-1 lg:col-span-1 lg:row-span-2",
  "row-span-2 lg:col-start-4 lg:row-start-2 lg:col-span-2 lg:row-span-1",
  "row-span-2 lg:col-start-1 lg:row-start-3 lg:col-span-2 lg:row-span-2",
  "col-span-2 row-span-3 lg:col-start-3 lg:row-start-3 lg:col-span-2 lg:row-span-1",
  "row-span-2 lg:col-start-5 lg:row-start-3 lg:col-span-2 lg:row-span-2",
  "row-span-2 lg:col-start-3 lg:row-start-4 lg:col-span-2 lg:row-span-1",
  "row-span-2 lg:col-start-1 lg:row-start-5 lg:col-span-1 lg:row-span-2",
  "row-span-2 lg:col-start-2 lg:row-start-5 lg:col-span-2 lg:row-span-1",
  "row-span-2 lg:col-start-4 lg:row-start-5 lg:col-span-3 lg:row-span-2",
  "row-span-2 lg:col-start-2 lg:row-start-6 lg:col-span-2 lg:row-span-1",
];

export default function Gallery() {
  const { t } = useTranslation();
  const items = t("gallery.items", { returnObjects: true });

  // null = closed. `direction` drives the slide-in side of the next photo.
  const [openIndex, setOpenIndex] = useState(null);
  const [direction, setDirection] = useState(1);

  const close = useCallback(() => setOpenIndex(null), []);
  const prev = useCallback(() => {
    setDirection(-1);
    setOpenIndex((i) => (i - 1 + items.length) % items.length);
  }, [items.length]);
  const next = useCallback(() => {
    setDirection(1);
    setOpenIndex((i) => (i + 1) % items.length);
  }, [items.length]);

  return (
    <section id="gallery" className="relative bg-marble py-28 sm:py-36">
      <SectionDoodles set="gallery" />
      <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8, ease }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="section-eyebrow">{t("gallery.eyebrow")}</span>
          <h2 className="section-title mt-4 mb-5 text-balance">
            {t("gallery.title")}
          </h2>
          <p className="text-ink/65 leading-relaxed">
            {t("gallery.subtitle")}
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-6 auto-rows-[110px] sm:auto-rows-[150px] lg:auto-rows-[175px] gap-3 sm:gap-4">
          {items.map((item, i) => (
            <motion.figure
              key={item.title}
              initial={{ opacity: 0, y: 40, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.8, ease, delay: (i % 4) * 0.08 }}
              className={`group relative overflow-hidden rounded-xl sm:rounded-2xl bg-ink-dark
                shadow-[0_10px_28px_-20px_rgba(43,32,19,0.6)]
                transition-shadow duration-500 hover:shadow-[0_16px_36px_-20px_rgba(43,32,19,0.7)]
                ${tiles[i % tiles.length]}`}
            >
              <img
                src={photos[i % photos.length]}
                alt={item.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.05]"
              />

              {/* Soft scrim, just enough to keep the caption readable */}
              <div className="absolute inset-0 bg-gradient-to-t from-ink-dark/80 via-ink-dark/10 to-transparent opacity-75 transition-opacity duration-500 group-hover:opacity-90" />

              {/* Single hairline, follows the rounded corners */}
              <div className="pointer-events-none absolute inset-0 rounded-xl sm:rounded-2xl ring-1 ring-inset ring-marble/15 transition-colors duration-500 group-hover:ring-marble/30" />

              <figcaption className="absolute inset-x-0 bottom-0 p-4 sm:p-5 transition-transform duration-500 ease-out group-hover:-translate-y-0.5">
                <span className="block font-script italic text-lg sm:text-xl text-marble/95 leading-snug text-balance">
                  {item.title}
                </span>
                <span className="mt-1.5 block h-px w-0 bg-marble/40 transition-all duration-700 ease-out group-hover:w-10" />
              </figcaption>

              {/* Click target covering the whole tile — opens the lightbox */}
              <button
                type="button"
                onClick={() => {
                  setDirection(1);
                  setOpenIndex(i);
                }}
                aria-label={item.title}
                className="absolute inset-0 cursor-zoom-in rounded-xl sm:rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brass"
              />
            </motion.figure>
          ))}
        </div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.14 } } }}
          className="mt-16 sm:mt-24 flex flex-col items-center"
        >
          <p className="flex flex-wrap justify-center gap-x-[0.22em] text-center font-script font-medium italic leading-[1.05] text-brass-dark text-5xl sm:text-6xl lg:text-7xl">
            {t("gallery.more")
              .split(" ")
              .map((word, i) => (
                <motion.span
                  key={`${word}-${i}`}
                  variants={{
                    hidden: { opacity: 0, y: 26 },
                    show: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.9, ease },
                    },
                  }}
                  className="inline-block"
                >
                  {word}
                </motion.span>
              ))}
          </p>
        </motion.div>
      </div>

      <SectionDivider to="marble-dark" />

      <AnimatePresence>
        {openIndex !== null && (
          <Lightbox
            photos={photos}
            items={items}
            index={openIndex}
            direction={direction}
            onClose={close}
            onPrev={prev}
            onNext={next}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
