import { useState } from 'react';
import Hero from './components/Hero';
import Overview from './components/Overview';
import Personas from './components/Personas';
import EmpathyMaps from './components/EmpathyMaps';
import JourneyMaps from './components/JourneyMaps';
import Insights from './components/Insights';
import LowFidelity from './components/LowFidelity';
import HighFidelity from './components/HighFidelity';
import Navigation from './components/Navigation';

function App() {
  const [activeSection, setActiveSection] = useState('hero');

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <Navigation activeSection={activeSection} setActiveSection={setActiveSection} />

      <div id="hero" className="section">
        <Hero />
      </div>

      <div id="overview" className="section">
        <Overview />
      </div>

      <div id="personas" className="section">
        <Personas />
      </div>

      <div id="empathy" className="section">
        <EmpathyMaps />
      </div>

      <div id="journey" className="section">
        <JourneyMaps />
      </div>

      <div id="insights" className="section">
        <Insights />
      </div>

      <div id="lowfidelity" className="section">
        <LowFidelity />
      </div>

      <div id="highfidelity" className="section">
        <HighFidelity />
      </div>
    </div>
  );
}

export default App;
