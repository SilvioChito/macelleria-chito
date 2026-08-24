import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { MapPin, Clock, Phone, Mail } from "lucide-react";
import SectionDivider from "./SectionDivider";
import SectionDoodles from "./SectionDoodles";

const MAP_QUERY = "Via San Pardo 97, 75100 Matera MT, Italy";
const MAP_SRC = `https://www.google.com/maps?q=${encodeURIComponent(MAP_QUERY)}&output=embed`;
const DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(MAP_QUERY)}`;

const ease = [0.16, 1, 0.3, 1];

export default function Contact() {
  const { t } = useTranslation();
  const hours = t("contact.hours", { returnObjects: true });

  return (
    <section id="contact" className="relative overflow-x-clip bg-marble py-28 sm:py-36">
      <SectionDoodles set="contact" />
      <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8, ease }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="section-eyebrow">{t("contact.eyebrow")}</span>
          <h2 className="section-title mt-4 mb-5 text-balance">
            {t("contact.title")}
          </h2>
          <p className="text-ink/65 leading-relaxed">
            {t("contact.subtitle")}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-10">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, ease }}
            className="lg:col-span-2 min-w-0 flex flex-col gap-8"
          >
            <div className="flex min-w-0 gap-4">
              <MapPin className="h-5 w-5 text-brass shrink-0 mt-1" strokeWidth={1.5} />
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-ink/40 mb-1">
                  {t("contact.addressLabel")}
                </p>
                <p className="text-ink/85 break-words">{t("contact.address")}</p>
              </div>
            </div>

            <div className="flex min-w-0 gap-4">
              <Clock className="h-5 w-5 text-brass shrink-0 mt-1" strokeWidth={1.5} />
              <div className="min-w-0 flex-1">
                <p className="text-xs uppercase tracking-[0.2em] text-ink/40 mb-2">
                  {t("contact.hoursLabel")}
                </p>
                <ul className="space-y-1.5">
                  {hours.map((h) => (
                    <li
                      key={h.day}
                      className="flex flex-wrap justify-between gap-x-6 gap-y-0.5 text-sm text-ink/75 max-w-xs"
                    >
                      <span>{h.day}</span>
                      <span className="ml-auto text-ink/50">{h.time}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex min-w-0 gap-4">
              <Phone className="h-5 w-5 text-brass shrink-0 mt-1" strokeWidth={1.5} />
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-ink/40 mb-1">
                  {t("contact.phoneLabel")}
                </p>
                <a
                  href={`tel:${t("contact.phone").replace(/\s+/g, "")}`}
                  className="text-ink/85 hover:text-oxblood transition-colors"
                >
                  {t("contact.phone")}
                </a>
              </div>
            </div>

            <div className="flex min-w-0 gap-4">
              <Mail className="h-5 w-5 text-brass shrink-0 mt-1" strokeWidth={1.5} />
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-ink/40 mb-1">
                  {t("contact.emailLabel")}
                </p>
                <a
                  href={`mailto:${t("contact.email")}`}
                  className="text-ink/85 break-words hover:text-oxblood transition-colors"
                >
                  {t("contact.email")}
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, ease }}
            className="lg:col-span-3 min-w-0"
          >
            <div className="relative h-full">
              {/* Offset brass "passe-partout" frame sitting behind the map */}
              <div className="pointer-events-none absolute -top-3 left-3 -right-3 bottom-3 border border-brass/30 sm:-top-4 sm:left-4 sm:-right-4 sm:bottom-4" />

              <div className="relative flex h-full flex-col bg-ink-dark shadow-[0_24px_60px_-28px_rgba(43,32,19,0.75)]">
                <div className="relative flex-1 min-h-[320px] sm:min-h-[400px] overflow-hidden">
                  <iframe
                    title={t("contact.mapNote")}
                    src={MAP_SRC}
                    className="absolute inset-0 h-full w-full grayscale-[15%] sepia-[12%] contrast-[1.03] saturate-[0.92]"
                    style={{ border: 0 }}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  />

                  {/* Corner brackets — decorative only, map stays interactive */}
                  <span className="pointer-events-none absolute left-0 top-0 h-7 w-7 border-l-2 border-t-2 border-brass/70" />
                  <span className="pointer-events-none absolute right-0 top-0 h-7 w-7 border-r-2 border-t-2 border-brass/70" />
                  <span className="pointer-events-none absolute bottom-0 left-0 h-7 w-7 border-b-2 border-l-2 border-brass/70" />
                  <span className="pointer-events-none absolute bottom-0 right-0 h-7 w-7 border-b-2 border-r-2 border-brass/70" />
                  <span className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-brass/25" />
                </div>

                {/* Engraved-plate caption strip */}
                <div className="flex items-center justify-between gap-4 border-t border-brass/25 bg-ink-dark px-4 py-3 sm:px-5">
                  <span className="flex items-center gap-2.5 min-w-0">
                    <MapPin className="h-3.5 w-3.5 text-brass shrink-0" strokeWidth={1.5} />
                    <span className="truncate font-sans text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-marble/70">
                      {t("contact.address")}
                    </span>
                  </span>
                  <a
                    href={DIRECTIONS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 font-sans text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-brass transition-colors duration-300 hover:text-brass-light"
                  >
                    {t("contact.directions")}
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <SectionDivider to="ink-dark" dark />
    </section>
  );
}
