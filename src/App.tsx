import { Header } from './components/landing/Header';
import { Hero } from './components/landing/Hero';
import { About } from './components/landing/About';
import { Programs } from './components/landing/Programs';
import { Teacher } from './components/landing/Teacher';
import { Pricing } from './components/landing/Pricing';
import { Reviews } from './components/landing/Reviews';
import { Contacts } from './components/landing/Contacts';
import { Footer } from './components/landing/Footer';
import './App.css';

function App() {
  return (
    <>
      <Header />
      <main>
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
