import { Trans, useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { ChefHat, Truck } from "lucide-react";
import SectionDivider from "./SectionDivider";
import SectionDoodles from "./SectionDoodles";
import coalviLogo from "../assets/logos/coalvi-logo.png";
import aboutDavanti from "../assets/photos/about-davanti.jpg";
import aboutDentro from "../assets/photos/about-dentro.jpeg";
import aboutAttesa from "../assets/photos/about-attesa.jpeg";
import aboutVetrina from "../assets/photos/about-vetrina.jpeg";
// TODO: swap for a dedicated shot of the pronti-a-cuocere counter — this one is
// reused from the gallery as a stand-in.
import prontiACuocere from "../assets/photos/gallery/straccetti-verdure.jpeg";
import coalviAlpeggio from "../assets/photos/about/coalvi-alpeggio.jpg";
import brtFresh from "../assets/photos/about/brt-fresh.jpg";

const ease = [0.16, 1, 0.3, 1];
const icons = [ChefHat, "coalvi", Truck];
const boldEmphasis = <strong className="text-ink font-semibold" />;

const collage = [
  { src: aboutDavanti, alt: "La macelleria Chito vista dall'esterno" },
  { src: aboutDentro, alt: "L'interno della bottega" },
  { src: aboutAttesa, alt: "Il banco vetrina in attesa dei clienti" },
  { src: aboutVetrina, alt: "La vetrina della macelleria" },
];

// Same order as the about.values translation arrays.
const featureMedia = [
  {
    src: prontiACuocere,
    alt: "Vassoi di straccetti e preparazioni pronte a cuocere sul banco",
  },
  {
    src: coalviAlpeggio,
    alt: "Bovini di razza Piemontese all'alpeggio",
  },
  {
    src: brtFresh,
    alt: "Furgone refrigerato per la consegna di prodotti freschi",
  },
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
      <SectionDoodles set="about" />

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

        <div className="space-y-20 sm:space-y-28 lg:space-y-32">
          {values.map((value, i) => {
            const Icon = icons[i % icons.length];
            const media = featureMedia[i % featureMedia.length];
            const flipped = i % 2 === 1;

            return (
              <motion.article
                key={value.title}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.25 }}
                transition={{ staggerChildren: 0.18 }}
                className="grid lg:grid-cols-12 gap-8 lg:gap-16 items-center"
              >
                <motion.div
                  variants={{
                    hidden: { opacity: 0, y: 40, scale: 0.97 },
                    show: {
                      opacity: 1,
                      y: 0,
                      scale: 1,
                      transition: { duration: 1.1, ease },
                    },
                  }}
                  className={`lg:col-span-7 ${flipped ? "lg:order-2" : ""}`}
                >
                  <div className="group relative aspect-[16/10] overflow-hidden bg-marble shadow-[0_26px_60px_-32px_rgba(43,32,19,0.6)]">
                    <img
                      src={media.src}
                      alt={media.alt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-[1600ms] ease-out group-hover:scale-[1.04]"
                    />
                    <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-brass-dark/25" />
                    <div className="pointer-events-none absolute inset-3 border border-marble/0 transition-all duration-1000 group-hover:inset-5 group-hover:border-marble/25" />
                  </div>
                </motion.div>

                <motion.div
                  variants={fadeUp}
                  transition={{ duration: 0.9, ease }}
                  className={`lg:col-span-5 ${flipped ? "lg:order-1" : ""}`}
                >
                  <div className="flex items-center gap-4 mb-6">
                    {Icon === "coalvi" ? (
                      <img
                        src={coalviLogo}
                        alt="Consorzio Coalvi"
                        className="h-14 w-14 object-contain"
                      />
                    ) : (
                      <Icon strokeWidth={1} className="h-9 w-9 text-brass-dark" />
                    )}
                    <span className="h-px flex-1 bg-brass-dark/25" />
                  </div>

                  <h3 className="font-serif text-3xl sm:text-4xl text-ink mb-5 text-balance">
                    {value.title}
                  </h3>
                  <p className="text-ink/70 text-base sm:text-lg leading-relaxed">
                    {value.desc}
                  </p>
                </motion.div>
              </motion.article>
            );
          })}
        </div>
      </div>

      <SectionDivider to="marble" />
    </section>
  );
}
