import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { MapPin, Clock, Phone, Mail } from "lucide-react";
import SectionDivider from "./SectionDivider";

const MAP_QUERY = "Via San Pardo 97, 75100 Matera MT, Italy";
const MAP_SRC = `https://www.google.com/maps?q=${encodeURIComponent(MAP_QUERY)}&output=embed`;

const ease = [0.16, 1, 0.3, 1];

export default function Contact() {
  const { t } = useTranslation();
  const hours = t("contact.hours", { returnObjects: true });

  return (
    <section id="contact" className="relative bg-marble py-28 sm:py-36">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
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
            className="lg:col-span-2 flex flex-col gap-8"
          >
            <div className="flex gap-4">
              <MapPin className="h-5 w-5 text-brass shrink-0 mt-1" strokeWidth={1.5} />
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-ink/40 mb-1">
                  {t("contact.addressLabel")}
                </p>
                <p className="text-ink/85">{t("contact.address")}</p>
              </div>
            </div>

            <div className="flex gap-4">
              <Clock className="h-5 w-5 text-brass shrink-0 mt-1" strokeWidth={1.5} />
              <div className="w-full">
                <p className="text-xs uppercase tracking-[0.2em] text-ink/40 mb-2">
                  {t("contact.hoursLabel")}
                </p>
                <ul className="space-y-1.5">
                  {hours.map((h) => (
                    <li
                      key={h.day}
                      className="flex justify-between gap-6 text-sm text-ink/75 max-w-xs"
                    >
                      <span>{h.day}</span>
                      <span className="text-ink/50">{h.time}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex gap-4">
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

            <div className="flex gap-4">
              <Mail className="h-5 w-5 text-brass shrink-0 mt-1" strokeWidth={1.5} />
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-ink/40 mb-1">
                  {t("contact.emailLabel")}
                </p>
                <a
                  href={`mailto:${t("contact.email")}`}
                  className="text-ink/85 hover:text-oxblood transition-colors"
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
            className="lg:col-span-3"
          >
            <div className="relative h-80 sm:h-full min-h-[380px] border border-brass/20 overflow-hidden">
              <iframe
                title={t("contact.mapNote")}
                src={MAP_SRC}
                className="h-full w-full grayscale-[15%] sepia-[12%] contrast-[1.03] saturate-[0.92]"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </motion.div>
        </div>
      </div>

      <SectionDivider to="ink-dark" dark />
    </section>
  );
}
