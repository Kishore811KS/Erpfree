import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import SolutionsSection from './components/SolutionsSection';
import FeaturesSection from './components/FeaturesSection';
import PricingSection from './components/PricingSection';
import LiveDemo from './components/LiveDemo';
import TrialSection from './components/TrialSection';
import Footer from './components/Footer';
import './styles/App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={
              <>
                <PricingSection /> {/* Pricing first */}
                <HeroSection />
                <SolutionsSection />
                <FeaturesSection />
                <LiveDemo />
                <TrialSection />
              </>
            } />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;