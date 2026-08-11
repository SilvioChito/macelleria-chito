import { LenisProvider } from "./lib/LenisProvider";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Gallery from "./components/Gallery";
import Reviews from "./components/Reviews";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <LenisProvider>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Gallery />
        <Reviews />
        <Contact />
      </main>
      <Footer />
    </LenisProvider>
  );
}
