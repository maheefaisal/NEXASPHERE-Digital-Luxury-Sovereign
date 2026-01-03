import React from 'react';
import { motion } from 'framer-motion';
import { BarChart3, PieChart, Activity, RefreshCcw, Truck, Box, MapPin, ShieldCheck, Cpu, Anchor, Diamond, Workflow } from 'lucide-react';

export const ArtisanTransparency = () => {
    return (
        <section className="section-padding bg-onyx border-t border-white/5">
            <div className="section-container">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">

                    {/* Artisan Insights */}
                    <div>
                        <div className="flex items-center gap-3 mb-6">
                            <Workflow className="w-5 h-5 text-liquid-gold" />
                            <span className="text-liquid-gold uppercase tracking-[0.4em] text-[10px] font-bold">Provenance Intelligence</span>
                        </div>
                        <h2 className="text-4xl md:text-6xl font-prestige mb-12 leading-[1.1]">The Craft <br /> <span className="gold-gradient">Metric</span></h2>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-16">
                            {[
                                { label: 'Material Purity', value: '99.9%', delta: 'certified', icon: Diamond },
                                { label: 'Artisan Hours', value: '240h', delta: '+12%', icon: Activity },
                                { label: 'Structural Integrity', value: 'Optimal', delta: 'Grade A', icon: Anchor },
                                { label: 'Molecular Precision', value: '0.01mm', delta: 'Laser Sync', icon: Cpu },
                            ].map((kpi, i) => (
                                <div key={i} className="glass p-8 rounded-2xl border-white/5 hover:border-liquid-gold/20 transition-all duration-500 group">
                                    <div className="flex justify-between items-start mb-6">
                                        <div className="p-4 bg-white/5 rounded-2xl group-hover:text-liquid-gold transition-colors"><kpi.icon className="w-5 h-5" /></div>
                                        <span className="text-[10px] font-bold uppercase tracking-widest text-liquid-gold/60">{kpi.delta}</span>
                                    </div>
                                    <span className="text-[10px] uppercase tracking-[0.2em] opacity-40 mb-2 block font-bold">{kpi.label}</span>
                                    <span className="text-3xl font-prestige tracking-tight">{kpi.value}</span>
                                </div>
                            ))}
                        </div>

                        <div className="glass p-10 rounded-3xl border-liquid-gold/10 relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-10 opacity-5">
                                <ShieldCheck className="w-20 h-20 text-liquid-gold" />
                            </div>
                            <h4 className="font-prestige text-sm mb-6 flex items-center gap-3">
                                <ShieldCheck className="w-4 h-4 text-liquid-gold" /> Artisan Commitment
                            </h4>
                            <p className="text-sm opacity-50 mb-8 italic leading-loose text-balance">
                                "Every piece undergoes a multi-spectral calibration process. Our AI doesn't just check for flaws—it optimizes the haptic connection between the frame and the wearer."
                            </p>
                            <button className="text-[10px] font-bold uppercase tracking-[0.3em] text-liquid-gold border-b border-liquid-gold/30 pb-2 hover:text-white hover:border-white transition-all">Verify Credentials</button>
                        </div>
                    </div>

                    {/* Journey & Fulfillment */}
                    <div className="flex flex-col">
                        <div className="flex items-center gap-3 mb-6">
                            <Truck className="w-5 h-5 text-electric-teal" />
                            <span className="text-electric-teal uppercase tracking-[0.4em] text-[10px] font-bold">Secure Delivery Mesh</span>
                        </div>
                        <h2 className="text-4xl md:text-6xl font-prestige mb-12 leading-[1.1]">Atmospheric <br /> <span className="teal-gradient">Transit</span></h2>

                        <div className="glass p-10 rounded-3xl mb-10 relative flex-1 min-h-[400px]">
                            <div className="flex justify-between items-center mb-12">
                                <div>
                                    <span className="text-[10px] uppercase tracking-[0.3em] opacity-40 block mb-2 font-bold">Asset Identifier</span>
                                    <span className="text-xl font-prestige gold-gradient">NX-8829-Z0</span>
                                </div>
                                <div className="p-4 glass rounded-full animate-pulse shadow-[0_0_20px_rgba(0,245,255,0.2)]"><Box className="w-6 h-6 text-electric-teal" /></div>
                            </div>

                            <div className="space-y-12 relative">
                                <div className="absolute left-[11px] top-2 bottom-2 w-[1px] bg-white/10"></div>
                                {[
                                    { status: 'Delivery Initialized', loc: 'Vault Alpha, Geneva', time: 'LIVE', active: true },
                                    { status: 'Artisan Verification', loc: 'Blockchain Node 42', time: '12:05', active: false },
                                    { status: 'Lattice Construction', loc: 'Italian Dolomites', time: '09:30', active: false },
                                ].map((step, i) => (
                                    <div key={i} className={`flex gap-8 relative z-10 transition-opacity duration-700 ${step.active ? 'opacity-100' : 'opacity-30'}`}>
                                        <div className={`w-6 h-6 rounded-full border-2 flex-shrink-0 ${step.active ? 'border-electric-teal bg-black shadow-[0_0_15px_#00F5FF]' : 'border-white/10 bg-zinc-900'}`}></div>
                                        <div className="flex-1">
                                            <div className="flex justify-between text-xs font-bold uppercase tracking-[0.2em] mb-2">
                                                <span className={step.active ? 'text-electric-teal' : ''}>{step.status}</span>
                                                <span className="opacity-40">{step.time}</span>
                                            </div>
                                            <div className="flex items-center gap-2 text-[10px] opacity-50 uppercase tracking-widest">
                                                <MapPin className="w-3.5 h-3.5" /> {step.loc}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-6">
                            <div className="glass p-8 rounded-2xl flex flex-col items-center text-center group cursor-pointer hover:border-liquid-gold/30 transition-all">
                                <ShieldCheck className="w-7 h-7 mb-4 text-liquid-gold opacity-50 group-hover:opacity-100 transition-opacity" />
                                <span className="text-[9px] uppercase font-bold tracking-[0.2em] opacity-60">Biometric Authenticator</span>
                            </div>
                            <div className="glass p-8 rounded-2xl flex flex-col items-center text-center group cursor-pointer hover:border-electric-teal/30 transition-all">
                                <Cpu className="w-7 h-7 mb-4 text-electric-teal opacity-50 group-hover:opacity-100 transition-opacity" />
                                <span className="text-[9px] uppercase font-bold tracking-[0.2em] opacity-60">NFC Smart-Lattice Link</span>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};
