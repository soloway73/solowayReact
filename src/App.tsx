import { useState } from "react";
import { Header } from "./components/landing/Header";
import { Hero } from "./components/landing/Hero";
import { About } from "./components/landing/About";
import { Programs } from "./components/landing/Programs";
import { Teacher } from "./components/landing/Teacher";
import { Pricing } from "./components/landing/Pricing";
import { Reviews } from "./components/landing/Reviews";
import { Contacts } from "./components/landing/Contacts";
import { Footer } from "./components/landing/Footer";
import { Metronome } from "./components/Metronome";
import "./App.css";
import PromoPopup from "./components/PromoPopup/PromoPopup";

type Page = "landing" | "metronome";

function App() {
  const [currentPage, setCurrentPage] = useState<Page>("landing");

  if (currentPage === "metronome") {
    return <Metronome />;
  }

  return (
    <>
      <Header onNavigateMetronome={() => setCurrentPage("metronome")} />
      <main>
        <PromoPopup />
        <Hero />
        <About />
        <Programs />
        <Teacher />
        <Pricing />
        <Reviews />
        <Contacts />
      </main>
      <Footer />
    </>
  );
}

export default App;
