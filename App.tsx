import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Portfolio from './components/Portfolio';
import Pricing from './components/Pricing';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

const App: React.FC = () => {
  return (
    <div className="antialiased selection:bg-brand-gold selection:text-black">
      {/* Background Gradient */}
      <div className="fixed top-0 left-0 w-full h-full -z-10 pointer-events-none bg-[radial-gradient(circle_at_50%_50%,rgba(212,175,55,0.05)_0%,rgba(0,0,0,0)_50%)]" />

      <Navbar />
      <Hero />
      <Portfolio />
      <Pricing />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default App;