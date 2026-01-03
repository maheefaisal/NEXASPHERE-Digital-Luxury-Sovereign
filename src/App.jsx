import React, { useRef, useState } from 'react';
import { Navbar, Hero } from './components/Landing';
import { AIRecommendations, MobileIntegration } from './components/AIProductMatrix';
import { ImmersiveProductExperience } from './components/ImmersiveProduct';
import { SustainabilityEcoSystem } from './components/EcoSystem';
import { ArtisanTransparency } from './components/LogisticsDash';

function App() {
  const [arTab, setArTab] = useState('3d');
  const arSectionRef = useRef(null);
  const collectionsRef = useRef(null);
  const ethicsRef = useRef(null);
  const storiesRef = useRef(null);

  const scrollToSection = (section) => {
    const refs = {
      ar: arSectionRef,
      collections: collectionsRef,
      ethics: ethicsRef,
      stories: storiesRef
    };

    const target = refs[section];
    if (target?.current) {
      target.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleLaunchAR = () => {
    setArTab('ar');
    scrollToSection('ar');
  };

  return (
    <main className="relative min-h-screen bg-onyx selection:bg-liquid-gold selection:text-black">
      <Navbar onNavigate={scrollToSection} />

      {/* 1. ASPIRATION (Hero) */}
      <section>
        <Hero onLaunchAR={handleLaunchAR} />
      </section>

      {/* 2. EXPLORATION (Seasonal Drops) */}
      <section ref={collectionsRef} className="section-padding border-t border-white/5">
        <div className="section-container">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8">
            <div className="max-w-xl">
              <span className="text-liquid-gold uppercase tracking-[0.5em] text-[10px] font-bold mb-4 block">Limited Inventory</span>
              <h2 className="text-4xl md:text-7xl font-prestige leading-[0.9] tracking-tighter">Seasonal <br /><span className="gold-gradient">Atmosphere</span></h2>
            </div>
            <button className="text-[10px] uppercase tracking-[0.4em] font-bold border-b border-liquid-gold/30 pb-2 hover:text-liquid-gold hover:border-liquid-gold transition-all">Download Catalog</button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {[
              { tag: 'Signature', name: 'Eclipse Aviator', price: '$4,200', img: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=2080&auto=format&fit=crop' },
              { tag: 'Limited', name: 'Zenith Wayfarer', price: '$3,850', img: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?q=80&w=2080&auto=format&fit=crop' },
              { tag: 'Concept', name: 'Void Frame 01', price: '$5,900', img: 'https://images.unsplash.com/photo-1614713568397-b32b90e4385a?q=80&w=2080&auto=format&fit=crop' },
            ].map((item, i) => (
              <div key={i} className="glass aspect-[3/4] p-10 flex flex-col justify-end group cursor-pointer overflow-hidden relative rounded-2xl border-white/5">
                <img
                  src={item.img}
                  alt={item.name}
                  className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:opacity-70 group-hover:scale-110 transition-all duration-1000 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-90"></div>
                <div className="relative z-10">
                  <span className="text-electric-teal text-[9px] uppercase tracking-[0.3em] mb-3 block font-bold">{item.tag}</span>
                  <h3 className="text-3xl font-prestige mb-2 group-hover:text-liquid-gold transition-colors">{item.name}</h3>
                  <div className="flex justify-between items-center mt-6">
                    <span className="text-liquid-gold font-prestige text-lg">{item.price}</span>
                    <button className="text-[9px] uppercase font-bold border-b border-liquid-gold/30 pb-1 opacity-100 md:opacity-0 group-hover:opacity-100 transition-all transform translate-y-4 group-hover:translate-y-0">
                      Acquire
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. INTERACTION (AR Experience) */}
      <div ref={arSectionRef} id="immersive-ar">
        <ImmersiveProductExperience activeTab={arTab} onTabChange={setArTab} />
      </div>

      {/* 4. INTELLIGENCE (AI Context) */}
      <AIRecommendations />

      <div className="divider-gold"></div>

      {/* 5. VALUES (Eco System) */}
      <div ref={ethicsRef} id="ecosystem">
        <SustainabilityEcoSystem />
      </div>

      {/* 6. TRANSPARENCY (Artisan Production) */}
      <ArtisanTransparency />

      {/* 7. STORIES (Mobile/Footer Integration) */}
      <div ref={storiesRef} id="mobile-integration">
        <MobileIntegration />
      </div>

      <footer className="py-24 bg-black border-t border-white/5 text-center px-6">
        <div className="text-4xl font-prestige gold-gradient mb-12 tracking-widest">NEXASPHERE</div>
        <div className="flex flex-wrap justify-center gap-10 mb-16 text-[10px] uppercase tracking-[0.3em] font-medium opacity-60">
          <a href="#" className="hover:text-liquid-gold transition-colors">Bespoke Fitting</a>
          <a href="#" className="hover:text-liquid-gold transition-colors">Client Concierge</a>
          <a href="#" className="hover:text-liquid-gold transition-colors">Global Archive</a>
          <a href="#" className="hover:text-liquid-gold transition-colors">Sphere ID</a>
        </div>
        <div className="divider-gold mb-16 max-w-sm mx-auto"></div>
        <p className="text-[10px] uppercase tracking-[0.6em] opacity-30 font-light">© 2025 Artisan Digital. All Rights Reserved.</p>
        <p className="text-[8px] uppercase tracking-[0.4em] opacity-20 mt-6">Designed for the Absolute.</p>
      </footer>
    </main>
  );
}

export default App;
