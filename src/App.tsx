import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import Pricing from './components/Pricing';
import Faq from './components/Faq';
import Cta from './components/Cta';

const App: React.FC = () => {
  return (
    <div className="bg-white font-sans text-gray-800">
      <Header />
      <main>
        <Hero />
        <Features />
        <Pricing />
        <Faq />
        <Cta />
      </main>
    </div>
  );
};

export default App;
