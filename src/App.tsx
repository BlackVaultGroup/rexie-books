import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import Author from '@/components/Author';
import Contact from '@/components/Contact';
import Videos from '@/components/Videos';
import Footer from '@/components/Footer';
import BuyBand from '@/components/BuyBand';
import PulseDivider from '@/components/PulseDivider';

function App() {
  return (
    <div className="min-h-screen bg-paper overflow-x-clip">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:bg-ink focus:text-paper focus:px-4 focus:py-2"
      >
        Skip to content
      </a>
      <Navigation />
      <main id="main">
        <Hero />
        <PulseDivider />
        <Author />
        <Contact />
        <PulseDivider />
        <Videos />
        <BuyBand />
      </main>
      <Footer />
    </div>
  );
}

export default App;
