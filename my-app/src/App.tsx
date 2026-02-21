// src/App.tsx
import About from "./components/About";
import Footer from "./components/Footer";
import Gallery from "./components/Gallery";
import Hero from "./components/Hero";
import Location from "./components/Location";
import Menu from "./components/Menu";
import Navbar from "./components/NavBar";
import Reservation from "./components/Reservation";
import SpecialOffer from "./components/SpecialOffer";
import StatsBar from "./components/Statsbar";
import Testimonials from "./components/Testimonials";
import Ticker from "./components/Ticker";
import { useReveal } from "./hooks/useReveal";
import "./index.css";


export default function App() {
  useReveal(); // Scroll-triggered reveal on every render
  return (
    <div className="bg-dark text-cream font-montserrat overflow-x-hidden">
      <Navbar />
      <Ticker />
      <Hero />
      <StatsBar />
      <About />
      <Menu />
      <SpecialOffer />
      <Gallery />
      <Testimonials />
      <Reservation />
      <Location />
      <Footer />
    </div>
  );
}