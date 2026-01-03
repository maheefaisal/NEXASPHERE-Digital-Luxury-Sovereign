import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Leaf, Award, TrendingUp, Users, MessageSquare, ShieldCheck, ChevronRight } from 'lucide-react';
import { cn } from '../lib/utils';

export const SustainabilityEcoSystem = () => {
    const [impactLevel, setImpactLevel] = useState(75);

    return (
        <section className="py-24 px-6 bg-[#0A0A0A]">
            <div className="max-w-7xl mx-auto">
                <div className="mb-16">
                    <h2 className="text-4xl md:text-5xl font-prestige mb-6">Ethos <span className="teal-gradient">Transparency</span></h2>
                    <p className="opacity-60 max-w-2xl">Real-time verification of your environmental footprint and the positive impact of your digital ownership.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Sustainability Dashboard */}
                    <div className="lg:col-span-2 glass p-10 rounded-3xl relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-8">
                            <Leaf className="w-12 h-12 text-[#00F5FF] opacity-20 group-hover:opacity-100 transition-opacity" />
                        </div>

                        <h3 className="text-2xl font-prestige mb-10 flex items-center gap-3">
                            Personal Impact <span className="text-[#00F5FF] text-xs">Level 08</span>
                        </h3>

                        <div className="space-y-10">
                            <div>
                                <div className="flex justify-between items-end mb-4 text-xs uppercase tracking-widest font-bold">
                                    <span>Carbon Offset Credits</span>
                                    <span className="text-[#00F5FF]">42.5 KG</span>
                                </div>
                                <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        whileInView={{ width: '75%' }}
                                        className="h-full bg-gradient-to-r from-[#00F5FF] to-blue-500"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                                {[
                                    { label: 'Trees Planted', value: '12', icon: Leaf },
                                    { label: 'Water Saved', value: '850L', icon: TrendingUp },
                                    { label: 'Recycled Content', value: '98%', icon: ShieldCheck },
                                    { label: 'Eco-Points', value: '2,400', icon: Award },
                                ].map((stat, i) => (
                                    <div key={i} className="glass px-4 py-6 rounded-2xl flex flex-col items-center text-center">
                                        <stat.icon className="w-5 h-5 mb-3 text-[#00F5FF]" />
                                        <span className="text-xl font-bold mb-1">{stat.value}</span>
                                        <span className="text-[8px] uppercase tracking-widest opacity-50">{stat.label}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <button className="mt-12 w-full py-4 glass-gold text-[#D4AF37] font-bold uppercase tracking-widest text-xs hover:bg-[#D4AF37] hover:text-black transition-all">
                            Launch Seasonal Green Quest
                        </button>
                    </div>

                    {/* Community & Loyalty */}
                    <div className="flex flex-col gap-8">
                        <div className="glass p-8 rounded-3xl flex-1 flex flex-col">
                            <h3 className="text-xl font-prestige mb-6 flex items-center gap-3">
                                <Users className="w-5 h-5 text-[#D4AF37]" /> Community Hub
                            </h3>
                            <div className="space-y-4 flex-1">
                                {[
                                    { user: 'S. Amara', comment: 'The AR material breakdown is insane.', time: '2m' },
                                    { user: 'V. Chen', comment: 'Just earned my 10th recycling badge!', time: '15m' },
                                ].map((post, i) => (
                                    <div key={i} className="bg-white/5 p-4 rounded-xl border border-white/5">
                                        <div className="flex justify-between text-[10px] mb-2 font-bold uppercase tracking-widest">
                                            <span className="text-[#D4AF37]">{post.user}</span>
                                            <span className="opacity-40">{post.time} ago</span>
                                        </div>
                                        <p className="text-sm opacity-60 italic">"{post.comment}"</p>
                                    </div>
                                ))}
                            </div>
                            <div className="mt-6 flex gap-2">
                                <input type="text" placeholder="Join the discussion..." className="flex-1 bg-white/5 border border-white/10 rounded-full px-4 text-xs focus:outline-none focus:border-[#D4AF37]" />
                                <button className="p-3 bg-white/10 rounded-full hover:bg-[#D4AF37] transition-colors"><MessageSquare className="w-4 h-4 text-white" /></button>
                            </div>
                        </div>

                        <div className="glass-gold p-8 rounded-3xl border-[#D4AF37]/20">
                            <h3 className="text-xl font-prestige mb-4 text-[#D4AF37]">Tier: Obsidian VIP</h3>
                            <p className="text-xs opacity-70 mb-6">Exclusive access to limited-edition drops and priority AR events.</p>
                            <div className="flex justify-between items-center bg-black/40 p-4 rounded-xl">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-[#D4AF37]/20 flex items-center justify-center font-bold text-[#D4AF37]">NFT</div>
                                    <div className="flex flex-col">
                                        <span className="text-[10px] font-bold uppercase tracking-widest">Digital Asset</span>
                                        <span className="text-xs">Genesis Collectible</span>
                                    </div>
                                </div>
                                <ChevronRight className="w-4 h-4 opacity-40" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
