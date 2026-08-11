import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import SectionDivider from "./SectionDivider";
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

const spans = [
  "sm:col-span-2 sm:row-span-2",
  "",
  "",
  "",
  "sm:col-span-2",
  "",
];

export default function Gallery() {
  const { t } = useTranslation();
  const items = t("gallery.items", { returnObjects: true });

  return (
    <section id="gallery" className="relative bg-marble py-28 sm:py-36">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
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

        <div className="grid sm:grid-cols-3 auto-rows-[220px] gap-4">
          {items.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, ease, delay: (i % 3) * 0.1 }}
              className={`group relative overflow-hidden ${spans[i % spans.length]}`}
            >
              <img
                src={photos[i % photos.length]}
                alt={item.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-dark/90 via-ink-dark/10 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-500" />
              <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-1 group-hover:translate-y-0 transition-transform duration-500">
                <span className="block text-[10px] uppercase tracking-[0.25em] text-brass mb-1">
                  {item.category}
                </span>
                <span className="block font-serif text-lg text-marble">
                  {item.title}
                </span>
              </div>
              <div className="absolute inset-0 border border-brass/0 group-hover:border-brass/30 transition-colors duration-500" />
            </motion.div>
          ))}
        </div>
      </div>

      <SectionDivider to="marble-dark" />
    </section>
  );
}
