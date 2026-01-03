import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Menu, User, ShoppingBag, Globe, Search, X } from 'lucide-react';

export const Navbar = ({ onNavigate }) => {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navItems = [
        { name: 'Collections', id: 'collections' },
        { name: 'Eco-Ethos', id: 'ethics' },
        { name: 'Sphere Plus', id: 'ar' },
        { name: 'Stories', id: 'stories' },
    ];

    return (
        <nav className={`fixed top-0 left-0 w-full z-50 px-6 py-4 flex items-center justify-between transition-all duration-500 ${isScrolled ? 'glass py-3' : 'bg-transparent'}`}>
            <div className="flex items-center gap-8">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    className="text-2xl font-prestige font-bold gold-gradient cursor-pointer"
                >
                    NEXASPHERE
                </motion.div>

                <div className="hidden md:flex items-center gap-6 text-[10px] uppercase tracking-[0.2em] font-bold opacity-80">
                    {navItems.map((item) => (
                        <button
                            key={item.id}
                            onClick={() => onNavigate(item.id)}
                            className="hover:text-liquid-gold transition-colors cursor-pointer"
                        >
                            {item.name}
                        </button>
                    ))}
                </div>
            </div>

            <div className="flex items-center gap-5">
                <Search className="w-4 h-4 cursor-pointer opacity-70 hover:opacity-100 transition-opacity" />
                <Globe className="w-4 h-4 cursor-pointer opacity-70 hover:opacity-100 transition-opacity" />
                <div className="relative">
                    <ShoppingBag className="w-4 h-4 cursor-pointer opacity-70 hover:opacity-100 transition-opacity" />
                    <span className="absolute -top-2 -right-2 bg-liquid-gold text-black text-[8px] w-3.5 h-3.5 rounded-full flex items-center justify-center font-bold">2</span>
                </div>
                <User className="w-4 h-4 cursor-pointer opacity-70 hover:opacity-100 transition-opacity" />
                <Menu className="w-5 h-5 cursor-pointer md:hidden" />
            </div>
        </nav>
    );
};

export const Hero = ({ onLaunchAR }) => {
    return (
        <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
            {/* High-End Background Image */}
            <div className="absolute inset-0 z-0">
                <img
                    src="https://images.unsplash.com/photo-1548171915-e79a380a2a4b?q=80&w=2080&auto=format&fit=crop"
                    alt="Luxury Detail"
                    className="w-full h-full object-cover opacity-30 grayscale saturate-0"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-onyx via-transparent to-onyx"></div>
            </div>

            {/* Animated Mesh Gradient Background */}
            <div className="absolute inset-0 z-[-1] opacity-20">
                <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-liquid-gold/30 filter blur-[150px] rounded-full animate-pulse"></div>
                <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-electric-teal/20 filter blur-[150px] rounded-full animate-pulse" style={{ animationDelay: '2s' }}></div>
            </div>

            <div className="relative z-10 text-center px-4 max-w-5xl">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                >
                    <span className="text-liquid-gold uppercase tracking-[0.6em] text-[10px] font-bold mb-6 block">Beyond the Horizon: 2025 Edition</span>
                    <h1 className="text-6xl md:text-9xl font-prestige font-bold mb-6 leading-[0.9] tracking-tighter">
                        Omni <br />
                        <span className="gold-gradient">Symmetry</span>
                    </h1>
                    <p className="text-base md:text-lg opacity-60 mb-12 max-w-2xl mx-auto font-light tracking-[0.1em] leading-relaxed text-balance">
                        The nexus of artisan craftsmanship and neural architecture. Engineered for the chosen, refined for the digital absolute.
                    </p>

                    <div className="flex flex-col md:flex-row items-center justify-center gap-6">
                        <button className="px-12 py-5 bg-liquid-gold text-black font-bold uppercase tracking-[0.2em] text-xs hover:bg-white transition-all transform hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(212,175,55,0.3)]">
                            Explore Vault
                        </button>
                        <button
                            onClick={onLaunchAR}
                            className="px-12 py-5 border border-white/20 text-white font-bold uppercase tracking-[0.2em] text-xs hover:bg-white hover:text-black transition-all"
                        >
                            Immersive AR
                        </button>
                    </div>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                animate={{ y: [0, 15, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-12 left-1/2 -translate-x-1/2 opacity-30 flex flex-col items-center gap-4"
            >
                <span className="text-[8px] uppercase tracking-[0.4em]">Descend</span>
                <div className="w-[1px] h-16 bg-gradient-to-b from-white to-transparent"></div>
            </motion.div>
        </section>
    );
};
