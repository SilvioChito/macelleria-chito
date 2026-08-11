import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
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
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-ink-dark"
    >
      <img
        src={heroBanco}
        alt="Il banco della macelleria Chito"
        className="absolute inset-0 h-full w-full object-cover opacity-50"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink-dark/90 via-ink-dark/55 to-ink-dark/30" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink-dark/45 via-transparent to-ink-dark/45" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center flex flex-col items-center pt-16 pb-28 sm:pb-36">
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
        className="absolute bottom-8 sm:bottom-14 inset-x-0 z-20 flex flex-col sm:flex-row items-center justify-center gap-4 px-6"
      >
        <button
          onClick={() => {
            const el = document.getElementById("gallery");
            if (el) scrollTo(el, { offset: -84 });
          }}
          className="btn-primary shadow-[0_8px_24px_-4px_rgba(0,0,0,0.5)]"
        >
          {t("hero.cta1")}
        </button>
        <button
          onClick={() => {
            const el = document.getElementById("contact");
            if (el) scrollTo(el, { offset: -84 });
          }}
          className="btn-outline-inverse bg-ink-dark/40 backdrop-blur-sm shadow-[0_8px_24px_-4px_rgba(0,0,0,0.5)]"
        >
          {t("hero.cta2")}
        </button>
      </motion.div>

      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.3 }}
        onClick={() => {
          const el = document.getElementById("about");
          if (el) scrollTo(el, { offset: -84 });
        }}
        className="absolute bottom-36 sm:bottom-52 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-marble/60 hover:text-brass transition-colors duration-300 drop-shadow-[0_2px_6px_rgba(0,0,0,0.6)]"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">
          {t("hero.scroll")}
        </span>
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown size={18} />
        </motion.span>
      </motion.button>

      <SectionDivider to="marble-dark" />
    </section>
  );
}
