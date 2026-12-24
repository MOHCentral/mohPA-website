import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ServerShowcase } from './components/ServerShowcase';
import { DeploymentGuide } from './components/DeploymentGuide';
import { FeaturesGrid } from './components/FeaturesGrid';
import { RevivalStory } from './components/RevivalStory';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';

export const App: React.FC = () => {
  const portalUrl = import.meta.env.VITE_PORTAL_URL || 'https://portal.mohpa.net';

  return (
    <div id="top" className="min-h-screen flex flex-col bg-sand-100 text-ink">
      <Navbar portalUrl={portalUrl} />
      <main className="flex-1">
        <Hero portalUrl={portalUrl} />
        <ServerShowcase portalUrl={portalUrl} />
        <DeploymentGuide portalUrl={portalUrl} />
        <FeaturesGrid />
        <RevivalStory />
        <FaqSection />
      </main>
      <Footer portalUrl={portalUrl} />
    </div>
  );
};

export default App;
