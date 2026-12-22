'use client';

import React, { useEffect, useState, useRef } from 'react';
import { FaTerminal, FaRobot, FaTimes, FaArrowRight, FaPaperPlane } from 'react-icons/fa';
import { SoundManager } from '../ui/SoundManager';

interface Message {
    sender: 'user' | 'ai';
    text: string;
}

export const AiConsole: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [input, setInput] = useState('');
    const [messages, setMessages] = useState<Message[]>([
        { sender: 'ai', text: "Aman's Workshop AI active. Ask me anything about his skills, experience, or tools. (Hint: type 'recruiter' to toggle high-speed layout mode)." }
    ]);
    const [isStreaming, setIsStreaming] = useState(false);
    const consoleEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (typeof window === 'undefined') return;

        // Global keydown listener for 'A' key (case insensitive, skip if inside inputs/textarea)
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key.toLowerCase() === 'a') {
                const target = e.target as HTMLElement;
                if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable) {
                    return;
                }
                e.preventDefault();
                SoundManager.playClick();
                setIsOpen((prev) => !prev);
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);

    useEffect(() => {
        consoleEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const streamResponse = (response: string) => {
        setIsStreaming(true);
        setMessages((prev) => [...prev, { sender: 'ai', text: '' }]);
        
        let currentIdx = 0;
        const interval = setInterval(() => {
            setMessages((prev) => {
                const copy = [...prev];
                const last = copy[copy.length - 1];
                last.text = response.substring(0, currentIdx + 1);
                return copy;
            });
            currentIdx++;
            if (currentIdx >= response.length) {
                clearInterval(interval);
                setIsStreaming(false);
            }
        }, 15); // Adjust typing speed
    };

    const handleSend = (textToSend?: string) => {
        const query = (textToSend || input).trim();
        if (!query || isStreaming) return;

        SoundManager.playClick();
        setInput('');
        setMessages((prev) => [...prev, { sender: 'user', text: query }]);

        const normalizedQuery = query.toLowerCase();

        // Conversational matching rules
        setTimeout(() => {
            if (normalizedQuery.includes('recruiter') || normalizedQuery.includes('speed') || normalizedQuery.includes('fast')) {
                const currentState = localStorage.getItem('recruiter-mode') === 'true';
                const nextState = !currentState;
                localStorage.setItem('recruiter-mode', String(nextState));
                window.dispatchEvent(new CustomEvent('recruiter-mode-changed', { detail: nextState }));
                
                streamResponse(`Understood. Switching global portfolio layout to Recruiter Mode: ${nextState ? 'ON (High-speed flat CV)' : 'OFF (Cinematic Developer)'}...`);
            } else if (normalizedQuery.includes('who') || normalizedQuery.includes('aman') || normalizedQuery.includes('about')) {
                streamResponse("Aman Yadav is a Product Engineer and the founder and sole engineer of BwithU, an AI companion you video-call in the browser (bwithu.live). He ships full-stack in TypeScript and Python, and has shipped production web code since 2020.");
            } else if (normalizedQuery.includes('spotter') || normalizedQuery.includes('experience')) {
                streamResponse("At Spotter AI (since Jun 2025), Aman owns the company website and Sentinel product site end to end, shipped Stripe checkout and FMCSA MC validation, and built the LeadLoom lead pipeline.");
            } else if (normalizedQuery.includes('extension') || normalizedQuery.includes('pdf') || normalizedQuery.includes('chrome')) {
                streamResponse("Aman built the Quick Side Tool Chrome Extension (Manifest V3) completely client-side. It processes large files (500+ page PDFs) in browser Web Workers to ensure 100% data safety with zero lag.");
            } else if (normalizedQuery.includes('adtech') || normalizedQuery.includes('banner') || normalizedQuery.includes('gsap')) {
                streamResponse("Aman specializes in dynamic, feed-driven dynamic creatives. He is certified in Veeva Vault, Celtra, and builds interactive custom banners using advanced GSAP timeline mechanics.");
            } else {
                streamResponse("I searched Aman's lab catalog, but couldn't find a direct match. Aman specializes in React, Next.js, Chrome extensions, and generative workflows. Type 'recruiter' to toggle fast CV layouts, or ask about 'extensions' or 'Spotter'!");
            }
        }, 400);
    };

    return (
        <>
            {/* Floating corner shortcut chip (visible on mobile, hidden on wide screen key labels) */}
            <button
                onClick={() => {
                    SoundManager.playClick();
                    setIsOpen(true);
                }}
                className="fixed bottom-6 right-6 z-30 p-4 bg-accent-purple hover:bg-accent-purple/90 text-white rounded-full shadow-lg flex items-center gap-2 pointer-events-auto cursor-pointer"
            >
                <FaRobot className="w-5 h-5 animate-pulse" />
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider hidden sm:inline">Press [A] for AI</span>
            </button>

            {/* Chatbot modal container */}
            {isOpen && (
                <div 
                    className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
                    onClick={() => setIsOpen(false)}
                >
                    <div
                        className="w-full max-w-lg bg-zinc-950 border border-white/10 rounded-2xl shadow-2xl flex flex-col overflow-hidden max-h-[500px]"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Terminal Title */}
                        <div className="bg-[#12141a] px-4 py-3 border-b border-white/5 flex items-center justify-between">
                            <div className="flex items-center gap-2 text-xs font-mono text-gray-400">
                                <FaTerminal className="text-accent-purple animate-pulse" />
                                <span>aman@workshop: ~/assistant</span>
                            </div>
                            <button
                                onClick={() => setIsOpen(false)}
                                className="text-gray-400 hover:text-white transition-colors"
                            >
                                <FaTimes className="w-3.5 h-3.5" />
                            </button>
                        </div>

                        {/* Message log */}
                        <div className="p-4 flex-1 overflow-y-auto space-y-4 font-mono text-xs text-gray-300 min-h-[250px]">
                            {messages.map((msg, i) => (
                                <div key={i} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                                    <div 
                                        className={`max-w-[85%] rounded-xl p-3 leading-relaxed ${
                                            msg.sender === 'user'
                                                ? 'bg-accent-purple/20 border border-accent-purple/30 text-white'
                                                : 'bg-white/5 border border-white/5 text-gray-300'
                                        }`}
                                    >
                                        {msg.text}
                                    </div>
                                </div>
                            ))}
                            <div ref={consoleEndRef} />
                        </div>

                        {/* Clicking Suggestions chips */}
                        <div className="px-4 py-2 border-t border-white/5 flex flex-wrap gap-1.5 bg-[#12141a]/30">
                            {[
                                { label: 'Who is Aman?', q: 'Who is Aman?' },
                                { label: 'Chrome Extension', q: 'What extensions has he built?' },
                                { label: 'Spotter Experience', q: 'What did he build at Spotter?' },
                                { label: 'Recruiter Mode ⚡', q: 'recruiter' }
                            ].map((s) => (
                                <button
                                    key={s.label}
                                    onClick={() => handleSend(s.q)}
                                    className="text-[9px] font-mono px-2.5 py-1 bg-white/5 hover:bg-white/10 border border-white/5 text-gray-400 hover:text-white rounded-lg transition-colors cursor-pointer"
                                >
                                    {s.label}
                                </button>
                            ))}
                        </div>

                        {/* Input Area */}
                        <div className="p-3 border-t border-white/5 bg-[#12141a] flex gap-2">
                            <input
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                                placeholder="Type a query... (e.g. 'recruiter')"
                                className="flex-1 bg-black/40 border border-white/5 rounded-lg px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-accent-purple"
                                disabled={isStreaming}
                            />
                            <button
                                onClick={() => handleSend()}
                                className="p-2.5 bg-accent-purple hover:bg-accent-purple/90 text-white rounded-lg transition-colors flex items-center justify-center cursor-pointer"
                                disabled={isStreaming}
                            >
                                <FaPaperPlane className="w-3 h-3" />
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};
