'use client';

import React, { useState, useEffect, useRef } from 'react';
import { FaPlay, FaPause, FaUndo, FaCode, FaSlidersH, FaChevronRight } from 'react-icons/fa';
import { gsap } from 'gsap';

export const AdTechShowcase: React.FC = () => {
    const [activeSize, setActiveSize] = useState<'rect' | 'tall'>('rect');
    const [customText, setCustomText] = useState('Build Products Faster.');
    const [customCta, setCustomCta] = useState('Get Started');
    const [progress, setProgress] = useState(0);
    const [isPlaying, setIsPlaying] = useState(true);

    const bannerRef = useRef<HTMLDivElement>(null);
    const timelineRef = useRef<gsap.core.Timeline | null>(null);

    // Dynamic Creative Optimization (DCO) simulation
    useEffect(() => {
        if (!bannerRef.current) return;

        // Clear previous timeline
        if (timelineRef.current) {
            timelineRef.current.kill();
        }

        const banner = bannerRef.current;
        const textNode = banner.querySelector('.ad-text');
        const ctaNode = banner.querySelector('.ad-cta');
        const bgGlow = banner.querySelector('.ad-glow');

        // Reset positions
        gsap.set([textNode, ctaNode], { opacity: 0, y: 20 });
        gsap.set(bgGlow, { scale: 0.8, opacity: 0.1 });

        const tl = gsap.timeline({
            repeat: -1,
            repeatDelay: 1.5,
            onUpdate: () => {
                if (tl) {
                    setProgress(Math.round(tl.progress() * 100));
                }
            }
        });

        timelineRef.current = tl;

        tl.to(bgGlow, { scale: 1.3, opacity: 0.5, duration: 1.5, ease: 'power2.out' })
          .to(textNode, { opacity: 1, y: 0, duration: 0.6, ease: 'back.out(1.5)' }, '-=1')
          .to(ctaNode, { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: 'elastic.out(1, 0.7)' })
          .to(ctaNode, { scale: 1.05, duration: 0.3, yoyo: true, repeat: 3, ease: 'sine.inOut' });

        if (!isPlaying) {
            tl.pause();
        }

        return () => {
            if (tl) tl.kill();
        };
    }, [activeSize, customText, customCta]);

    // Handle range timeline scrubbing
    const handleScrub = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = parseFloat(e.target.value) / 100;
        if (timelineRef.current) {
            timelineRef.current.pause();
            setIsPlaying(false);
            timelineRef.current.progress(val);
            setProgress(Math.round(val * 100));
        }
    };

    const handlePlayPause = () => {
        if (!timelineRef.current) return;
        if (isPlaying) {
            timelineRef.current.pause();
            setIsPlaying(false);
        } else {
            timelineRef.current.play();
            setIsPlaying(true);
        }
    };

    const handleRestart = () => {
        if (!timelineRef.current) return;
        timelineRef.current.restart();
        setIsPlaying(true);
    };

    return (
        <section
            id="labs"
            className="py-32 bg-[#09090b] relative border-b border-white/5 overflow-hidden"
        >
            <div className="noise-bg"></div>
            
            <div className="absolute top-1/2 right-0 w-[400px] h-[400px] bg-accent-orange/5 rounded-full blur-[100px] pointer-events-none"></div>

            <div className="container relative z-10">
                <div className="mb-16 text-center md:text-left">
                    <span className="text-xs font-mono tracking-widest text-accent-orange uppercase mb-2 block animate-pulse">
                        &bull; AdTech Sandbox
                    </span>
                    <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight uppercase">
                        Dynamic Creative Play
                    </h2>
                    <p className="text-gray-400 max-w-xl">
                        A real-time demo of HTML5 dynamic creatives. Modify the dynamic JSON feed fields, switch aspects, or scrub the timeline.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                    
                    {/* Left Column: Interactive Settings panel */}
                    <div className="lg:col-span-4 space-y-6">
                        <div className="bg-[#12141a]/40 border border-white/5 p-6 rounded-3xl space-y-6">
                            
                            {/* Sizing switches */}
                            <div>
                                <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-gray-500 mb-3">
                                    Ad Aspect Sizing
                                </h4>
                                <div className="grid grid-cols-2 gap-2 bg-black/40 p-1 rounded-xl border border-white/5">
                                    <button
                                        onClick={() => setActiveSize('rect')}
                                        className={`py-2 text-xs font-mono uppercase tracking-wider rounded-lg transition-colors cursor-pointer ${activeSize === 'rect' ? 'bg-accent-orange text-white' : 'text-gray-400 hover:text-white'}`}
                                    >
                                        300 × 250
                                    </button>
                                    <button
                                        onClick={() => setActiveSize('tall')}
                                        className={`py-2 text-xs font-mono uppercase tracking-wider rounded-lg transition-colors cursor-pointer ${activeSize === 'tall' ? 'bg-accent-orange text-white' : 'text-gray-400 hover:text-white'}`}
                                    >
                                        300 × 600
                                    </button>
                                </div>
                            </div>

                            {/* Feed dynamic DCO inputs */}
                            <div className="space-y-4">
                                <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-gray-500 flex items-center gap-1.5">
                                    <FaCode className="text-[10px]" /> JSON feed Fields (DCO)
                                </h4>
                                
                                <div className="space-y-3 font-mono text-xs text-gray-400">
                                    <div className="flex flex-col gap-1.5">
                                        <label htmlFor="feed-headline" className="text-[10px] text-gray-500">HEADLINE_TXT</label>
                                        <input
                                            id="feed-headline"
                                            type="text"
                                            value={customText}
                                            onChange={(e) => setCustomText(e.target.value)}
                                            className="bg-black/60 border border-white/5 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-accent-orange"
                                        />
                                    </div>
                                    <div className="flex flex-col gap-1.5">
                                        <label htmlFor="feed-cta" className="text-[10px] text-gray-500">CTA_BUTTON_TXT</label>
                                        <input
                                            id="feed-cta"
                                            type="text"
                                            value={customCta}
                                            onChange={(e) => setCustomCta(e.target.value)}
                                            className="bg-black/60 border border-white/5 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-accent-orange"
                                        />
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>

                    {/* Central Column: Live Simulated Ad Canvas */}
                    <div className="lg:col-span-8 flex flex-col items-center justify-center bg-black/40 border border-white/5 rounded-3xl p-8 min-h-[480px]">
                        
                        {/* Simulation frame */}
                        <div className="relative w-full flex items-center justify-center mb-8 min-h-[300px]">
                            
                            {/* Banner container wrapper */}
                            <div
                                ref={bannerRef}
                                className="bg-[#09090b] border border-white/10 rounded-2xl p-6 relative overflow-hidden transition-all duration-500 shadow-2xl flex flex-col justify-between"
                                style={{
                                    width: '300px',
                                    height: activeSize === 'rect' ? '250px' : '400px'
                                }}
                            >
                                {/* Glow element */}
                                <div className="ad-glow absolute -bottom-10 -right-10 w-44 h-44 bg-accent-orange/15 rounded-full blur-3xl pointer-events-none"></div>

                                <div>
                                    <div className="text-zinc-600 font-mono text-[8px] uppercase tracking-widest mb-2">
                                        DYNAMIC AD CAMPAIGN
                                    </div>
                                    <h3 className="ad-text text-xl md:text-2xl font-black tracking-tight text-white leading-tight uppercase">
                                        {customText}
                                    </h3>
                                </div>

                                <div className="mt-auto">
                                    <button className="ad-cta px-4 py-2.5 bg-accent-orange hover:bg-accent-orange/90 text-white font-bold text-xs uppercase tracking-wider rounded-lg flex items-center gap-1">
                                        {customCta} <FaChevronRight className="text-[9px]" />
                                    </button>
                                    <div className="text-[7px] text-zinc-500 font-mono mt-3">
                                        GSAP Timeline | Weight: 145KB | DCO compliant
                                    </div>
                                </div>
                            </div>

                        </div>

                        {/* Timeline controls */}
                        <div className="w-full max-w-md flex flex-col items-center gap-4 border-t border-white/5 pt-6">
                            
                            {/* Progress bar scrub slider */}
                            <div className="w-full flex items-center gap-4">
                                <span className="text-[10px] font-mono text-gray-500">0%</span>
                                <input
                                    type="range"
                                    min="0"
                                    max="100"
                                    value={progress}
                                    onChange={handleScrub}
                                    className="flex-1 h-1 bg-white/10 rounded-full appearance-none cursor-pointer accent-accent-orange focus:outline-none"
                                />
                                <span className="text-[10px] font-mono text-gray-500">{progress}%</span>
                            </div>

                            {/* Control button actions */}
                            <div className="flex gap-3">
                                <button
                                    onClick={handlePlayPause}
                                    className="p-3 bg-white/5 hover:bg-white/10 text-white rounded-full transition-colors border border-white/5 cursor-pointer text-xs font-semibold flex items-center gap-2"
                                >
                                    {isPlaying ? <><FaPause className="text-[10px]" /> Pause</> : <><FaPlay className="text-[10px]" /> Play</>}
                                </button>
                                <button
                                    onClick={handleRestart}
                                    className="p-3 bg-white/5 hover:bg-white/10 text-white rounded-full transition-colors border border-white/5 cursor-pointer text-xs font-semibold flex items-center gap-2"
                                >
                                    <FaUndo className="text-[10px]" /> Restart
                                </button>
                            </div>
                        </div>

                    </div>

                </div>
            </div>
        </section>
    );
};
