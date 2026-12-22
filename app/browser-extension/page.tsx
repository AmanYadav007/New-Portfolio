'use client';

import React from 'react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Section } from '@/components/ui/Section';
import { FaChrome, FaDatabase, FaMicrochip, FaExclamationTriangle } from 'react-icons/fa';

export default function BrowserExtensionPage() {
    return (
        <>
            <Header />
            <main className="bg-[#08080a] min-h-screen text-foreground pt-12">
                <div className="noise-bg"></div>

                <Section>
                    <div className="max-w-4xl mx-auto space-y-16 relative z-10">
                        
                        {/* Title Header */}
                        <div>
                            <span className="text-xs font-mono tracking-widest text-purple-400 uppercase mb-2 block">
                                Deep Dive Case Study
                            </span>
                            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 bg-gradient-to-b from-white to-gray-400 bg-clip-text text-transparent">
                                Browser Extension: Quick Side Tool
                            </h1>
                            <p className="text-lg md:text-xl text-gray-400 font-light leading-relaxed">
                                An in-browser productivity suite engineered to process files, generate codes, and capture layouts securely—completely offline.
                            </p>
                        </div>

                        {/* Why I Built It */}
                        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start border-t border-white/5 pt-12">
                            <div className="md:col-span-4">
                                <h2 className="text-xl md:text-2xl font-bold text-white flex items-center gap-2">
                                    <FaChrome className="text-purple-400" /> Why I Built It
                                </h2>
                            </div>
                            <div className="md:col-span-8 text-gray-400 space-y-4">
                                <p>
                                    As digital workflows scale, users are frequently forced to upload confidential documents (like invoices, legal contracts, or medical records) to online platforms just to split a PDF, crop an image, or create a QR code. This exposes sensitive client data to privacy breaches.
                                </p>
                                <p>
                                    I built <strong>Quick Side Tool</strong> as a lightweight Chrome Extension to solve this. It provides essential file manipulation and utilities running directly inside the client browser. No servers, no APIs, no tracking—just fast local performance.
                                </p>
                            </div>
                        </div>

                        {/* Architecture */}
                        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start border-t border-white/5 pt-12">
                            <div className="md:col-span-4">
                                <h2 className="text-xl md:text-2xl font-bold text-white flex items-center gap-2">
                                    <FaDatabase className="text-purple-400" /> Architecture
                                </h2>
                            </div>
                            <div className="md:col-span-8 text-gray-400 space-y-4">
                                <p>
                                    The extension utilizes a decoupled, message-passing client architecture to comply with modern Chrome Manifest V3 regulations:
                                </p>
                                <ul className="space-y-3 list-disc pl-5 text-sm">
                                    <li>
                                        <strong>Popup UI Layer:</strong> Built with React and Tailwind, offering a clean panel in the sidebar, adjusting responsively to dark mode settings.
                                    </li>
                                    <li>
                                        <strong>Background Service Workers:</strong> Listens for extension actions, processes active tab contexts, and spawns auxiliary worker scripts asynchronously.
                                    </li>
                                    <li>
                                        <strong>Web Workers:</strong> Multi-threaded execution pipelines that spin up auxiliary threads to parse large binary files (like rendering canvases or splitting arrays). This guarantees the browser popup remains fluid at 60fps.
                                    </li>
                                </ul>
                            </div>
                        </div>

                        {/* Chrome APIs Used */}
                        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start border-t border-white/5 pt-12">
                            <div className="md:col-span-4">
                                <h2 className="text-xl md:text-2xl font-bold text-white flex items-center gap-2">
                                    <FaMicrochip className="text-purple-400" /> Chrome APIs Used
                                </h2>
                            </div>
                            <div className="md:col-span-8 text-gray-400 space-y-4">
                                <p>
                                    To integrate seamlessly with host systems, Quick Side Tool makes extensive use of extension APIs:
                                </p>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div className="bg-[#12141a] p-4 rounded-xl border border-white/5">
                                        <code className="text-purple-300 text-xs font-mono">chrome.runtime.onMessage</code>
                                        <p className="text-xs text-gray-400 mt-2">
                                            Coordinates binary status communication between the foreground popup panel and the background parsing scripts.
                                        </p>
                                    </div>
                                    <div className="bg-[#12141a] p-4 rounded-xl border border-white/5">
                                        <code className="text-purple-300 text-xs font-mono">chrome.storage.sync</code>
                                        <p className="text-xs text-gray-400 mt-2">
                                            Maintains lightweight user configuration settings, custom templates, and tool history synchronized across client devices.
                                        </p>
                                    </div>
                                    <div className="bg-[#12141a] p-4 rounded-xl border border-white/5">
                                        <code className="text-purple-300 text-xs font-mono">chrome.tabs.captureVisibleTab</code>
                                        <p className="text-xs text-gray-400 mt-2">
                                            Captures raw screens and layout areas, returning dynamic base64 data to feed the crop and resize tools.
                                        </p>
                                    </div>
                                    <div className="bg-[#12141a] p-4 rounded-xl border border-white/5">
                                        <code className="text-purple-300 text-xs font-mono">chrome.action.setPopup</code>
                                        <p className="text-xs text-gray-400 mt-2">
                                            Handles state triggers, enabling specific productivity tools based on active tab domains (e.g., auto-detecting QR URLs).
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Challenges */}
                        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start border-t border-white/5 pt-12">
                            <div className="md:col-span-4">
                                <h2 className="text-xl md:text-2xl font-bold text-white flex items-center gap-2">
                                    <FaExclamationTriangle className="text-purple-400" /> Engineering Challenges
                                </h2>
                            </div>
                            <div className="md:col-span-8 text-gray-400 space-y-6">
                                <div>
                                    <h4 className="text-white font-semibold text-base mb-2">
                                        Challenge 1: Main Thread UI Freeze during PDF processing
                                    </h4>
                                    <p className="text-sm">
                                        When compiling PDFs exceeding 500 pages, the browser popup would instantly lock up. The Chrome runtime would flag the extension background worker as unresponsive and force-close it.
                                    </p>
                                    <p className="text-xs text-purple-300 mt-2 font-mono">
                                        Solution: Integrated a client-side Web Worker pipeline, fetching binary blobs inside secondary CPU threads and updating the popup UI asynchronously with loading intervals.
                                    </p>
                                </div>

                                <div>
                                    <h4 className="text-white font-semibold text-base mb-2">
                                        Challenge 2: Manifest V3 Service Worker sleep cycles
                                    </h4>
                                    <p className="text-sm">
                                        Under Chrome Manifest V3, background workers are short-lived. They sleep after 30 seconds of inactivity. This reset in-memory arrays and disrupted split/merge transactions that were queued.
                                    </p>
                                    <p className="text-xs text-purple-300 mt-2 font-mono">
                                        Solution: Refactored state synchronization to write active transaction indices to chrome.storage.local before worker teardowns, allowing threads to resume operations instantly upon wake signals.
                                    </p>
                                </div>
                            </div>
                        </div>

                    </div>
                </Section>
            </main>
            <Footer />
        </>
    );
}
