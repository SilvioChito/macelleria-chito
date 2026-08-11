import { Trans, useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { ChefHat, Truck } from "lucide-react";
import SectionDivider from "./SectionDivider";
import coalviLogo from "../assets/logos/coalvi-logo.png";
import aboutDavanti from "../assets/photos/about-davanti.jpg";
import aboutDentro from "../assets/photos/about-dentro.jpeg";
import aboutAttesa from "../assets/photos/about-attesa.jpeg";
import aboutVetrina from "../assets/photos/about-vetrina.jpeg";

const ease = [0.16, 1, 0.3, 1];
const icons = [ChefHat, "coalvi", Truck];
const boldEmphasis = <strong className="text-ink font-semibold" />;

const collage = [
  { src: aboutDavanti, alt: "La macelleria Chito vista dall'esterno" },
  { src: aboutDentro, alt: "L'interno della bottega" },
  { src: aboutAttesa, alt: "Il banco vetrina in attesa dei clienti" },
  { src: aboutVetrina, alt: "La vetrina della macelleria" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 36 },
  show: { opacity: 1, y: 0 },
};

export default function About() {
  const { t } = useTranslation();
  const values = t("about.values", { returnObjects: true });

  return (
    <section
      id="about"
      className="relative bg-marble-dark py-28 sm:py-36 overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-marble via-transparent to-marble pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.9, ease }}
            variants={fadeUp}
          >
            <span className="section-eyebrow">{t("about.eyebrow")}</span>
            <h2 className="section-title mt-4 mb-8 text-balance">
              {t("about.title")}
            </h2>
            <p className="text-ink/75 leading-relaxed mb-5">
              <Trans i18nKey="about.paragraph1" components={{ b: boldEmphasis }} />
            </p>
            <p className="text-ink/75 leading-relaxed mb-8">
              <Trans i18nKey="about.paragraph2" components={{ b: boldEmphasis }} />
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1, ease }}
            className="relative"
          >
            <div className="grid grid-cols-2 grid-rows-2 gap-2 aspect-[4/5] border border-brass/15 bg-marble/40 p-2 rounded-sm">
              {collage.map((img) => (
                <div
                  key={img.src}
                  className="group relative overflow-hidden rounded-sm"
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-dark/30 to-transparent" />
                </div>
              ))}
            </div>
            <div className="absolute -bottom-6 -left-6 hidden sm:block bg-oxblood text-marble px-6 py-4 border border-brass/30">
              <span className="block font-serif text-3xl">
                {t("about.badgeYear")}
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-marble/70">
                {t("about.badgeCaption")}
              </span>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial="hidden"
          animate="show"
          transition={{ staggerChildren: 0.15 }}
          className="grid sm:grid-cols-3 gap-6"
        >
          {values.map((value, i) => {
            const Icon = icons[i % icons.length];
            return (
              <motion.div
                key={value.title}
                variants={fadeUp}
                transition={{ duration: 0.7, ease }}
                className="group border-2 border-brass-dark/50 hover:border-brass-dark/80 p-8 transition-colors duration-500 bg-marble/50"
              >
                {Icon === "coalvi" ? (
                  <img
                    src={coalviLogo}
                    alt="Consorzio Coalvi"
                    className="h-16 w-16 -ml-1 mb-3 object-contain transition-transform duration-500 group-hover:-translate-y-1"
                  />
                ) : (
                  <Icon
                    strokeWidth={1}
                    className="h-8 w-8 text-brass mb-5 transition-transform duration-500 group-hover:-translate-y-1"
                  />
                )}
                <h3 className="font-serif text-xl text-ink mb-2">
                  {value.title}
                </h3>
                <p className="text-ink/60 text-sm leading-relaxed">
                  {value.desc}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      <SectionDivider to="marble" />
    </section>
  );
}
