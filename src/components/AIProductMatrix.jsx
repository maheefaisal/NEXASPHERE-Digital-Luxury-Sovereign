import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Zap, Target, User, Cpu } from 'lucide-react';
import { cn } from '../lib/utils';

export const AIRecommendations = () => {
    const [activeMood, setActiveMood] = useState('Visionary');
    const moods = ['Visionary', 'Minimalist', 'Avant-Garde', 'Eco-Tech'];

    const recommendations = [
        { id: 1, title: 'Nebula Frame', price: '$2,400', tag: 'High Matching', mood: 'Visionary', img: 'https://images.unsplash.com/photo-1548171915-e79a380a2a4b?q=80&w=2080&auto=format&fit=crop' },
        { id: 2, title: 'Carbon Core', price: '$1,850', tag: 'Trending', mood: 'Eco-Tech', img: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?q=80&w=2080&auto=format&fit=crop' },
        { id: 3, title: 'Silence Pods', price: '$1,200', tag: 'Limited Edition', mood: 'Minimalist', img: 'https://images.unsplash.com/photo-1614713568397-b32b90e4385a?q=80&w=2080&auto=format&fit=crop' },
    ];

    return (
        <section className="section-padding bg-onyx border-t border-white/5">
            <div className="section-container">
                <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-20 gap-12">
                    <div className="max-w-2xl">
                        <div className="flex items-center gap-3 mb-6">
                            <Sparkles className="w-5 h-5 text-electric-teal" />
                            <span className="text-electric-teal uppercase tracking-[0.4em] text-[10px] font-bold">Neural Synthesis Engine</span>
                        </div>
                        <h2 className="text-4xl md:text-7xl font-prestige mb-8 leading-[0.9] tracking-tighter">Psychographic <br /> <span className="gold-gradient">Curations</span></h2>
                        <p className="opacity-50 text-base font-light uppercase tracking-widest max-w-lg leading-relaxed">AI-driven aesthetic alignment based on your biometric profile and interaction velocity.</p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 glass p-2 rounded-full border-white/5 bg-black/40 self-start lg:self-end shadow-2xl">
                        {moods.map((mood) => (
                            <button
                                key={mood}
                                onClick={() => setActiveMood(mood)}
                                className={cn(
                                    "px-6 py-2.5 rounded-full text-[10px] uppercase tracking-[0.2em] font-bold transition-all duration-500",
                                    activeMood === mood ? "bg-liquid-gold text-black shadow-lg" : "text-white/40 hover:text-white"
                                )}
                            >
                                {mood}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                    <AnimatePresence mode='popLayout'>
                        {recommendations.map((item) => (
                            <motion.div
                                layout
                                key={item.id}
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                transition={{ duration: 0.8, ease: "circOut" }}
                                className="group relative"
                            >
                                <div className="aspect-[3/4] overflow-hidden glass rounded-2xl mb-8 relative border-white/5">
                                    <div className="absolute top-6 left-6 z-10">
                                        <span className="bg-black/80 backdrop-blur-xl px-4 py-1.5 text-[9px] uppercase tracking-[0.2em] border border-liquid-gold/20 text-liquid-gold font-bold rounded-full">
                                            {item.tag}
                                        </span>
                                    </div>

                                    <img
                                        src={item.img}
                                        alt={item.title}
                                        className="w-full h-full object-cover opacity-30 grayscale group-hover:grayscale-0 group-hover:opacity-60 group-hover:scale-105 transition-all duration-1000"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60"></div>

                                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center gap-6 backdrop-blur-[2px]">
                                        <button className="p-5 rounded-full glass border-white/10 hover:bg-liquid-gold hover:text-black transition-all hover:scale-110">
                                            <Cpu className="w-5 h-5" />
                                        </button>
                                        <button className="px-10 py-4 bg-white text-black font-bold text-[10px] uppercase tracking-[0.3em] hover:bg-liquid-gold transition-all shadow-2xl">
                                            Acquire
                                        </button>
                                    </div>
                                </div>

                                <div className="flex justify-between items-start px-2">
                                    <div>
                                        <h3 className="text-2xl font-prestige mb-3 tracking-tight">{item.title}</h3>
                                        <div className="flex items-center gap-4 opacity-40 text-[9px] uppercase tracking-[0.25em] font-bold">
                                            <span className="text-electric-teal">98% Match</span>
                                            <span>•</span>
                                            <span>Neuro-Linked</span>
                                        </div>
                                    </div>
                                    <span className="text-liquid-gold font-prestige text-xl">{item.price}</span>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            </div>
        </section>
    );
};

export const MobileIntegration = () => {
    return (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-sm glass backdrop-blur-3xl rounded-full p-4 flex items-center justify-around md:hidden border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
            {[
                { icon: Sparkles, label: 'AI' },
                { icon: Zap, label: 'Shops' },
                { icon: Target, label: 'AR' },
                { icon: User, label: 'ID' },
            ].map((item, i) => (
                <div key={i} className={`flex flex-col items-center gap-1.5 ${i === 0 ? 'text-liquid-gold' : 'opacity-40'}`}>
                    <item.icon className="w-5 h-5" />
                    <span className="text-[8px] uppercase font-bold tracking-widest">{item.label}</span>
                </div>
            ))}
        </div>
    );
};
