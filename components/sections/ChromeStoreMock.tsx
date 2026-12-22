'use client';

import React, { useState } from 'react';
import { FaChrome, FaStar, FaStarHalfAlt, FaTimes, FaPuzzlePiece, FaCheck, FaExclamationCircle } from 'react-icons/fa';
import { SoundManager } from '../ui/SoundManager';
import { motion, AnimatePresence } from 'framer-motion';

export const ChromeStoreMock: React.FC = () => {
    const [installState, setInstallState] = useState<'idle' | 'checking' | 'prompt' | 'installing' | 'installed'>('idle');
    const [progress, setProgress] = useState(0);

    const startInstallation = () => {
        if (installState !== 'idle') return;
        SoundManager.playClick();
        setInstallState('checking');

        setTimeout(() => {
            setInstallState('prompt');
        }, 1200);
    };

    const confirmInstallation = () => {
        SoundManager.playClick();
        setInstallState('installing');
        setProgress(0);

        let currentProg = 0;
        const interval = setInterval(() => {
            currentProg += 10;
            setProgress(currentProg);
            if (currentProg >= 100) {
                clearInterval(interval);
                setInstallState('installed');
                SoundManager.playSuccess();
            }
        }, 200);
    };

    const resetInstallation = () => {
        SoundManager.playClick();
        setInstallState('idle');
        setProgress(0);
    };

    return (
        <section
            id="chrome-store"
            className="py-32 bg-[#09090b] relative border-b border-white/5 overflow-hidden"
        >
            <div className="noise-bg"></div>

            <div className="container relative z-10">
                
                {/* Header title */}
                <div className="mb-16 text-center md:text-left">
                    <span className="text-xs font-mono tracking-widest text-accent-blue uppercase mb-2 block animate-pulse">
                        &bull; Chrome Store Sandbox
                    </span>
                    <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight uppercase">
                        Extension Simulator
                    </h2>
                    <p className="text-gray-400 max-w-xl">
                        Interact with the mock Chrome Web Store item. Click "Add to Chrome" to initiate service worker installations.
                    </p>
                </div>

                {/* Mock Web Store Panel */}
                <div className="max-w-4xl mx-auto bg-zinc-950 border border-white/10 rounded-3xl overflow-hidden shadow-2xl">
                    
                    {/* Mock Store Header Bar */}
                    <div className="bg-[#12141a] px-6 py-4 border-b border-white/5 flex items-center gap-3">
                        <FaChrome className="w-5 h-5 text-blue-400" />
                        <span className="text-xs font-mono text-gray-300 font-bold">chrome web store</span>
                        <div className="h-4 w-[1px] bg-white/15"></div>
                        <span className="text-xs text-gray-500 font-medium">Extensions / Productivity</span>
                    </div>

                    {/* Listing Content */}
                    <div className="p-6 md:p-12 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
                        
                        {/* Extension Icon & Action */}
                        <div className="md:col-span-3 flex flex-col items-center text-center">
                            <div className="w-24 h-24 rounded-3xl bg-accent-blue/10 border border-accent-blue/20 flex items-center justify-center text-accent-blue mb-6 shadow-lg shadow-accent-blue/5">
                                <FaPuzzlePiece className="w-10 h-10 animate-pulse" />
                            </div>

                            {/* Add to Chrome CTA */}
                            {installState === 'idle' && (
                                <button
                                    onClick={startInstallation}
                                    className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all cursor-pointer shadow-lg shadow-blue-500/10"
                                >
                                    Add to Chrome
                                </button>
                            )}

                            {installState === 'checking' && (
                                <button
                                    className="w-full py-3 bg-zinc-800 text-gray-400 font-bold text-xs uppercase tracking-wider rounded-xl cursor-wait flex items-center justify-center gap-2"
                                    disabled
                                >
                                    <div className="w-3 h-3 border-2 border-gray-400 border-t-transparent rounded-full animate-spin"></div>
                                    Checking...
                                </button>
                            )}

                            {installState === 'prompt' && (
                                <button
                                    className="w-full py-3 bg-zinc-800 text-yellow-400 font-bold text-xs uppercase tracking-wider rounded-xl cursor-default"
                                    disabled
                                >
                                    Reviewing Dialog...
                                </button>
                            )}

                            {installState === 'installing' && (
                                <div className="w-full space-y-2">
                                    <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
                                        <div className="bg-blue-500 h-full rounded-full transition-all duration-200" style={{ width: `${progress}%` }}></div>
                                    </div>
                                    <span className="text-[10px] font-mono text-gray-500 block">Installing Service Worker...</span>
                                </div>
                            )}

                            {installState === 'installed' && (
                                <div className="w-full space-y-3">
                                    <div className="py-3 bg-emerald-500/10 border border-emerald-500/20 text-accent-green font-bold text-xs uppercase tracking-wider rounded-xl flex items-center justify-center gap-1.5 shadow-lg shadow-emerald-500/5">
                                        <FaCheck className="w-3 h-3" /> Added to Chrome
                                    </div>
                                    <button
                                        onClick={resetInstallation}
                                        className="text-[9px] font-mono text-gray-500 hover:text-white underline cursor-pointer"
                                    >
                                        Uninstall & Reset
                                    </button>
                                </div>
                            )}
                        </div>

                        {/* Title, rating, desc */}
                        <div className="md:col-span-9 space-y-4">
                            <div>
                                <h3 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
                                    Quick Side Tool (Productivity Suite)
                                </h3>
                                <p className="text-xs text-gray-500 font-mono mt-1">
                                    Offered by: <span className="text-accent-blue underline">Aman Yadav</span> &bull; Developer
                                </p>
                            </div>

                            {/* Ratings stars */}
                            <div className="flex items-center gap-2 text-xs">
                                <div className="flex text-yellow-400 gap-0.5">
                                    <FaStar /><FaStar /><FaStar /><FaStar /><FaStarHalfAlt />
                                </div>
                                <span className="text-gray-400 font-medium">4.8 (146 ratings)</span>
                                <div className="h-3 w-[1px] bg-white/10 mx-2"></div>
                                <span className="text-gray-500 font-mono">Productivity tools</span>
                            </div>

                            <p className="text-sm text-gray-400 leading-relaxed border-t border-white/5 pt-4">
                                A lightweight Manifest V3 Chrome Extension offering a complete document processing, canvas resizing, screen capture, and QR helper suite completely inside local browser processes. Spawns multi-threaded Web Workers to prevent frame locks.
                            </p>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                                <div className="flex items-start gap-3">
                                    <FaCheck className="text-accent-green w-3.5 h-3.5 mt-1 shrink-0" />
                                    <div>
                                        <h5 className="text-xs font-bold text-white">Local Safety</h5>
                                        <p className="text-xs text-gray-500 mt-0.5">Processes file binaries in CPU Web Workers without external server communication.</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <FaCheck className="text-accent-green w-3.5 h-3.5 mt-1 shrink-0" />
                                    <div>
                                        <h5 className="text-xs font-bold text-white">Context Tools</h5>
                                        <p className="text-xs text-gray-500 mt-0.5">Detects page links to compile codes or capture layouts with tab capture APIs.</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>

                {/* Simulated confirmation dialog modal popup */}
                <AnimatePresence>
                    {installState === 'prompt' && (
                        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                className="bg-[#12141a] border border-white/10 max-w-sm w-full rounded-2xl p-6 shadow-2xl space-y-4"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="p-2.5 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-400">
                                        <FaPuzzlePiece className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <h4 className="text-sm font-bold text-white leading-tight">Add "Quick Side Tool"?</h4>
                                        <span className="text-[10px] text-gray-500">It can read and compile documents local.</span>
                                    </div>
                                </div>

                                <div className="text-xs text-gray-400 space-y-2 border-y border-white/5 py-4">
                                    <div className="flex items-start gap-2">
                                        <FaExclamationCircle className="text-gray-500 w-3.5 h-3.5 mt-0.5 shrink-0" />
                                        <span>Read and modify local arrays in background service workers.</span>
                                    </div>
                                    <div className="flex items-start gap-2">
                                        <FaExclamationCircle className="text-gray-500 w-3.5 h-3.5 mt-0.5 shrink-0" />
                                        <span>Access screen layouts using tab capture API.</span>
                                    </div>
                                </div>

                                <div className="flex justify-end gap-3">
                                    <button
                                        onClick={resetInstallation}
                                        className="px-4 py-2 bg-white/5 hover:bg-white/10 text-white rounded-lg text-xs font-semibold cursor-pointer border border-white/5"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        onClick={confirmInstallation}
                                        className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-semibold cursor-pointer"
                                    >
                                        Add Extension
                                    </button>
                                </div>
                            </motion.div>
                        </div>
                    )}
                </AnimatePresence>

            </div>
        </section>
    );
};
