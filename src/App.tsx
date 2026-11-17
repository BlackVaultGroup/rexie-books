import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import Author from '@/components/Author';
import Books from '@/components/Books';
import Contact from '@/components/Contact';
import Videos from '@/components/Videos';
import Footer from '@/components/Footer';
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
        <Books />
        <Contact />
        <PulseDivider />
        <Videos />
      </main>
      <Footer />
    </div>
  );
}

export default App;
