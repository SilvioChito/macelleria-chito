import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useScrollTo } from "../lib/LenisProvider";
import { useActiveSection } from "../hooks/useActiveSection";

const SECTION_IDS = ["home", "about", "gallery", "reviews", "contact"];

export default function Navbar() {
  const { t, i18n } = useTranslation();
  const scrollTo = useScrollTo();
  const active = useActiveSection(SECTION_IDS);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = SECTION_IDS.map((id) => ({
    id,
    label: t(`nav.${id}`),
  }));

  const handleNavClick = (id) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) scrollTo(el, { offset: id === "home" ? 0 : -84 });
  };

  const toggleLang = () => {
    const next = i18n.language?.startsWith("it") ? "en" : "it";
    i18n.changeLanguage(next);
  };

  const isIt = i18n.language?.startsWith("it");

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-ink-dark/90 backdrop-blur-md border-b border-brass/10 py-3"
          : "bg-gradient-to-b from-ink-dark/70 to-transparent py-6"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between">
        <button
          onClick={() => handleNavClick("home")}
          className="flex items-center gap-3 group"
          aria-label="Centro Carni Chito — Home"
        >
          <span className="font-serif text-base sm:text-lg tracking-normal text-marble">
            Centro Carni <span className="text-brass">Chito</span>
          </span>
        </button>

        <ul className="hidden lg:flex items-center gap-9">
          {links.map((link) => (
            <li key={link.id} className="relative">
              <button
                onClick={() => handleNavClick(link.id)}
                className={`font-sans text-[13px] uppercase tracking-[0.18em] transition-colors duration-300 ${
                  active === link.id
                    ? "text-brass"
                    : "text-marble/70 hover:text-marble"
                }`}
              >
                {link.label}
              </button>
              {active === link.id && (
                <motion.span
                  layoutId="nav-underline"
                  className="absolute -bottom-2 left-0 right-0 h-px bg-brass"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </li>
          ))}
        </ul>

        <div className="hidden lg:flex items-center gap-5">
          <button
            onClick={toggleLang}
            className="relative flex items-center rounded-full border border-brass/40 text-[11px] font-sans tracking-[0.15em] overflow-hidden"
            aria-label="Toggle language"
          >
            <span
              className={`px-3.5 py-1.5 transition-colors duration-300 ${
                isIt ? "bg-brass text-ink-dark" : "text-marble/70"
              }`}
            >
              IT
            </span>
            <span
              className={`px-3.5 py-1.5 transition-colors duration-300 ${
                !isIt ? "bg-brass text-ink-dark" : "text-marble/70"
              }`}
            >
              EN
            </span>
          </button>
        </div>

        <button
          className="lg:hidden text-marble"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden overflow-hidden bg-ink-dark/95 backdrop-blur-md border-t border-brass/10"
          >
            <ul className="flex flex-col px-6 py-6 gap-5">
              {links.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => handleNavClick(link.id)}
                    className={`font-serif text-2xl ${
                      active === link.id ? "text-brass" : "text-marble/80"
                    }`}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
              <li className="pt-3">
                <button
                  onClick={toggleLang}
                  className="flex items-center rounded-full border border-brass/40 text-xs font-sans tracking-[0.15em] overflow-hidden w-fit"
                >
                  <span
                    className={`px-4 py-2 ${
                      isIt ? "bg-brass text-ink-dark" : "text-marble/70"
                    }`}
                  >
                    IT
                  </span>
                  <span
                    className={`px-4 py-2 ${
                      !isIt ? "bg-brass text-ink-dark" : "text-marble/70"
                    }`}
                  >
                    EN
                  </span>
                </button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
