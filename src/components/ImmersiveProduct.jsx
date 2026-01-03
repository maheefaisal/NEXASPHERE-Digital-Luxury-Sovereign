import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Float, MeshDistortMaterial, Sphere, MeshRefractionMaterial } from '@react-three/drei';
import { motion, AnimatePresence } from 'framer-motion';
import { Maximize2, RotateCcw, ShieldCheck, Leaf, Info, Zap, Camera, ScanFace } from 'lucide-react';

const ProductModel = () => {
    return (
        <Float speed={3} rotationIntensity={1.5} floatIntensity={1.5}>
            <Sphere args={[1, 100, 100]} scale={2}>
                <MeshDistortMaterial
                    color="#D4AF37"
                    speed={4}
                    distort={0.5}
                    radius={1}
                    metalness={1}
                    roughness={0.05}
                    emissive="#B8860B"
                    emissiveIntensity={0.2}
                />
            </Sphere>
        </Float>
    );
};

export const ImmersiveProductExperience = ({ activeTab = '3d', onTabChange }) => {
    return (
        <section className="py-24 px-6 bg-onyx relative overflow-hidden border-t border-white/5">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                {/* Left: Interactive 3D Canvas / AR Interface */}
                <div className="relative aspect-square glass rounded-3xl overflow-hidden border-liquid-gold/10 group">
                    <div className="absolute top-6 left-6 z-10 flex gap-4">
                        <button
                            onClick={() => onTabChange?.('3d')}
                            className={`px-4 py-2 rounded-full text-[10px] uppercase font-bold tracking-widest transition-all ${activeTab === '3d' ? 'bg-liquid-gold text-black shadow-[0_0_15px_rgba(212,175,55,0.4)]' : 'bg-black/40 hover:bg-black/60 border border-white/10'}`}
                        >
                            3D Explore
                        </button>
                        <button
                            onClick={() => onTabChange?.('ar')}
                            className={`px-4 py-2 rounded-full text-[10px] uppercase font-bold tracking-widest transition-all ${activeTab === 'ar' ? 'bg-electric-teal text-black shadow-[0_0_15px_rgba(0,245,255,0.4)]' : 'bg-black/40 hover:bg-black/60 border border-white/10'}`}
                        >
                            Live AR Try-On
                        </button>
                    </div>

                    <div className="absolute bottom-6 right-6 z-10 flex flex-col gap-3">
                        <button className="p-3 rounded-full glass bg-black/40 text-liquid-gold hover:scale-110 transition-transform">
                            <RotateCcw className="w-5 h-5" />
                        </button>
                        <button className="p-3 rounded-full glass bg-black/40 text-liquid-gold hover:scale-110 transition-transform">
                            <Maximize2 className="w-5 h-5" />
                        </button>
                    </div>

                    <div className="w-full h-full">
                        <AnimatePresence mode="popLayout" initial={false}>
                            {activeTab === '3d' ? (
                                <motion.div
                                    key="3d-viewer"
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 1.05 }}
                                    transition={{ duration: 0.5, ease: "circOut" }}
                                    className="w-full h-full cursor-grab active:cursor-grabbing"
                                >
                                    <Canvas shadows dpr={[1, 2]}>
                                        <PerspectiveCamera makeDefault position={[0, 0, 5]} />
                                        <ambientLight intensity={0.4} />
                                        <pointLight position={[10, 10, 10]} intensity={2} color="#D4AF37" />
                                        <rectAreaLight position={[5, 5, 5]} width={10} height={10} intensity={5} color="#FFFFFF" />
                                        <Suspense fallback={null}>
                                            <ProductModel />
                                        </Suspense>
                                        <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={2} />
                                    </Canvas>
                                    <div className="absolute bottom-6 left-6 text-[8px] uppercase tracking-[0.3em] opacity-40 font-bold">Drag to rotate 360°</div>
                                </motion.div>
                            ) : (
                                <motion.div
                                    key="ar-simulator"
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -20 }}
                                    transition={{ duration: 0.5, ease: "circOut" }}
                                    className="w-full h-full bg-[#050505] flex flex-col items-center justify-center p-12 text-center relative"
                                >
                                    <div className="absolute inset-0 opacity-10 pointer-events-none">
                                        <div className="w-full h-full grid grid-cols-6 grid-rows-6 border border-white/10">
                                            {[...Array(36)].map((_, i) => <div key={i} className="border border-white/5"></div>)}
                                        </div>
                                    </div>
                                    <div className="relative group">
                                        <div className="w-24 h-24 border-2 border-dashed border-electric-teal rounded-full flex items-center justify-center mb-8 animate-spin-slow">
                                            <ScanFace className="w-10 h-10 text-electric-teal group-hover:scale-110 transition-transform" />
                                        </div>
                                        <motion.div
                                            animate={{ scale: [1, 1.3, 1], opacity: [0.5, 1, 0.5] }}
                                            transition={{ duration: 2, repeat: Infinity }}
                                            className="absolute -top-2 -right-2 w-4 h-4 bg-red-500 rounded-full border-2 border-black"
                                        />
                                    </div>
                                    <h3 className="text-2xl font-prestige mb-4">Neural Calibration</h3>
                                    <p className="opacity-60 text-[10px] max-w-xs mx-auto mb-10 uppercase tracking-widest leading-loose">Position your face within the frame. Our proprietary Omni-Vision AI will map 4,000+ anchor points for absolute precision.</p>
                                    <button className="px-10 py-4 bg-white text-black font-bold uppercase tracking-[0.2em] text-[10px] hover:bg-electric-teal transition-all shadow-[0_0_30px_rgba(255,255,255,0.1)]">
                                        Initialize Scan
                                    </button>
                                    <div className="absolute top-2/3 right-10 opacity-20">
                                        <Camera className="w-6 h-6" />
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>

                {/* Right: Technical Narrative & Ethos */}
                <div className="flex flex-col">
                    <div className="mb-10">
                        <div className="flex items-center gap-4 mb-10">
                            <div className="flex -space-x-3">
                                {[1, 2, 3].map(i => (
                                    <div key={i} className="w-12 h-12 rounded-full border-4 border-onyx bg-obsidian flex items-center justify-center text-[8px] font-bold text-liquid-gold shadow-2xl relative">
                                        {['AX', 'ZV', 'KL'][i - 1]}
                                        <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-onyx rounded-full"></div>
                                    </div>
                                ))}
                            </div>
                            <span className="text-[10px] opacity-40 uppercase tracking-[0.4em] font-bold ml-2">124 Collectors online</span>
                        </div>

                        <h2 className="text-5xl md:text-8xl font-prestige mb-10 leading-[0.85] tracking-tighter">Architectural <br /> <span className="gold-gradient">Prowess</span></h2>

                        <div className="flex flex-wrap gap-4 mb-12">
                            {[
                                { icon: ShieldCheck, text: 'Neural Verified', color: 'electric-teal' },
                                { icon: Leaf, text: 'Eco-Ethos', color: 'liquid-gold' },
                                { icon: Zap, text: 'Quantum Lattice', color: 'white' }
                            ].map((tag, i) => (
                                <div key={i} className={`flex items-center gap-3 glass px-6 py-3 rounded-full border-white/5 shadow-2xl hover:border-white/20 transition-all`}>
                                    <tag.icon className={`w-3.5 h-3.5 ${tag.color === 'white' ? 'opacity-40' : `text-${tag.color}`}`} />
                                    <span className="text-[9px] font-bold uppercase tracking-[0.2em]">{tag.text}</span>
                                </div>
                            ))}
                        </div>

                        <div className="space-y-10 mb-16">
                            <div className="border-l-2 border-liquid-gold pl-10 py-2">
                                <h4 className="font-prestige text-xs mb-4 text-liquid-gold tracking-[0.3em]">Artisan Heritage</h4>
                                <p className="opacity-50 text-[11px] uppercase tracking-[0.25em] leading-relaxed max-w-lg">
                                    Forged in the heart of the Dolomites. Utilizing proprietary high-purity titanium lattices and neural-reactive acetates for a zero-gravity feel.
                                </p>
                            </div>
                            <div className="border-l-2 border-white/5 pl-10 py-2">
                                <h4 className="font-prestige text-xs mb-4 tracking-[0.3em] opacity-80">Vision Intelligence</h4>
                                <p className="opacity-40 text-[11px] uppercase tracking-[0.25em] leading-relaxed max-w-lg">
                                    Adaptive light-field processing ensures optimal clarity across every spectrum. Beyond protection—elevation.
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-6">
                            <button className="flex-1 bg-white text-black font-bold py-7 uppercase tracking-[0.4em] text-[10px] hover:bg-liquid-gold transition-all duration-700 shadow-[0_20px_40px_rgba(255,255,255,0.1)] active:scale-[0.98]">
                                Order for $4,200
                            </button>
                            <button className="p-7 glass hover:bg-white/10 transition-all border-white/5 group shadow-2xl">
                                <Info className="w-5 h-5 opacity-40 group-hover:opacity-100 transition-opacity" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
