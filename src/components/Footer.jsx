export default function Footer() {
  return (
    <footer className="relative bg-ink-dark border-t border-brass/10">
      <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-center">
        <p className="font-sans text-[10px] uppercase tracking-[0.22em] text-marble/40">
          © {new Date().getFullYear()} Centro Carni Chito
        </p>
      </div>
    </footer>
  );
}
