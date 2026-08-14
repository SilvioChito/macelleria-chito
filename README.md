# Macelleria Chito — sito web

Landing page one-page per Macelleria Chito. React + Vite, scroll fluido con Lenis,
animazioni con Framer Motion, contenuti bilingue (IT/EN) con react-i18next, stile con Tailwind CSS.

## Sviluppo

```bash
npm install
npm run dev
```

Apri http://localhost:5173

## Build di produzione

```bash
npm run build
npm run preview   # per testare la build in locale
```

I file pronti per il deploy vengono generati in `dist/`.

## Struttura

```
src/
  components/       Navbar, Hero, About, Gallery, Reviews, Contact, Footer, MediaPlaceholder
  hooks/             useActiveSection.js — evidenzia la sezione attiva in navbar
  lib/               LenisProvider.jsx — scroll fluido + smooth-scroll-to-section
  locales/           it.json, en.json — tutti i testi del sito
  i18n.js            configurazione react-i18next
```

## Cosa sostituire prima di andare online

- **Immagini**: tutte le sezioni (Hero, Chi siamo, Galleria) usano placeholder grafici
  (`MediaPlaceholder`) al posto di foto vere. Sostituiscili con fotografie reali della bottega,
  dei tagli e della famiglia.
- **Testi**: i contenuti in `src/locales/it.json` e `en.json` sono testo segnaposto realistico —
  rivedi indirizzo, orari, telefono, email, storia e recensioni con i dati veri.
## Valutazione Google in tempo reale

Il punteggio mostrato nella sezione recensioni (`4,8/5 · Google`) viene letto dall'API di
Google Places tramite la Netlify Function in `netlify/functions/google-reviews.mjs`, così la
chiave API resta lato server e non finisce nel bundle del browser.

Per attivarlo servono due variabili d'ambiente su Netlify
(_Site configuration → Environment variables_):

| Variabile | Valore |
| --- | --- |
| `GOOGLE_PLACES_API_KEY` | Chiave di un progetto Google Cloud con **Places API (New)** abilitata |
| `GOOGLE_PLACE_ID` | Il Place ID della macelleria |

Finché le variabili non ci sono, la function risponde `503` e il sito mostra il valore di
fallback `FALLBACK_RATING` definito in `src/components/Reviews.jsx`: la pagina non si rompe mai.
Stesso comportamento in locale con `npm run dev`, dove la function non esiste — per provarla
davvero serve `netlify dev`.

La risposta è cachata 6 ore sulla CDN, quindi le chiamate reali all'API sono pochissime.
- **Mappa**: la sezione Contatti ha un placeholder al posto della mappa — puoi incorporare una
  Google Maps embed reale una volta noto l'indirizzo definitivo.
- **Form contatti**: il form è solo grafico (non invia dati). Va collegato a un servizio come
  Formspree, Resend o un endpoint proprio.

## Stack

- [Vite](https://vite.dev) + React
- [Tailwind CSS](https://tailwindcss.com)
- [Framer Motion](https://motion.dev) — animazioni ed entrance
- [Lenis](https://lenis.darkroom.engineering) — smooth scroll e scroll-to-section
- [react-i18next](https://react.i18next.com) — IT/EN
- [lucide-react](https://lucide.dev) — icone
