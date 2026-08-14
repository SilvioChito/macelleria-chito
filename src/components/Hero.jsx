import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { useScrollTo } from "../lib/LenisProvider";
import SectionDivider from "./SectionDivider";
import heroBanco from "../assets/photos/hero-banco.webp";
import logo from "../assets/logos/macelleria-logo.png";

const ease = [0.16, 1, 0.3, 1];

export default function Hero() {
  const { t } = useTranslation();
  const scrollTo = useScrollTo();

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-ink-dark"
    >
      <img
        src={heroBanco}
        alt="Il banco della macelleria Chito"
        className="absolute inset-0 h-full w-full object-cover opacity-50"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink-dark/90 via-ink-dark/55 to-ink-dark/30" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink-dark/45 via-transparent to-ink-dark/45" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center flex flex-col items-center pt-20 pb-6 sm:pb-44">
        <motion.img
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease, delay: 0.1 }}
          src={logo}
          alt="Centro Carni Chito"
          className="h-56 sm:h-80 w-auto object-contain mb-6 brightness-0 invert drop-shadow-[0_12px_32px_rgba(0,0,0,0.65)]"
        />

        <motion.span
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease, delay: 0.2 }}
          className="section-eyebrow mb-6 !text-brass drop-shadow-[0_2px_6px_rgba(0,0,0,0.6)]"
        >
          {t("hero.eyebrow")}
        </motion.span>

        <h1 className="section-title text-balance mb-6 !text-marble drop-shadow-[0_4px_16px_rgba(0,0,0,0.65)]">
          <motion.span
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease, delay: 0.35 }}
            className="block"
          >
            {t("hero.titleLine1")}
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease, delay: 0.5 }}
            className="block italic text-brass font-script font-medium"
          >
            {t("hero.titleLine2")}
          </motion.span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease, delay: 0.7 }}
          className="max-w-xl text-marble/90 text-base sm:text-lg leading-relaxed text-balance drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)]"
        >
          {t("hero.subtitle")}
        </motion.p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease, delay: 0.85 }}
        className="relative z-20 w-full px-6 pb-24 flex flex-col items-center justify-center gap-4
          sm:absolute sm:inset-x-0 sm:bottom-28 sm:w-auto sm:flex-row sm:pb-0"
      >
        <button
          onClick={() => {
            const el = document.getElementById("gallery");
            if (el) scrollTo(el, { offset: -84 });
          }}
          className="btn-primary w-full max-w-xs sm:w-auto sm:max-w-none shadow-[0_8px_24px_-4px_rgba(0,0,0,0.5)]"
        >
          {t("hero.cta1")}
        </button>
        <button
          onClick={() => {
            const el = document.getElementById("contact");
            if (el) scrollTo(el, { offset: -84 });
          }}
          className="btn-outline-inverse w-full max-w-xs sm:w-auto sm:max-w-none bg-ink-dark/40 backdrop-blur-sm shadow-[0_8px_24px_-4px_rgba(0,0,0,0.5)]"
        >
          {t("hero.cta2")}
        </button>
      </motion.div>

      <SectionDivider to="marble-dark" height="h-14 sm:h-20" />
    </section>
  );
}
