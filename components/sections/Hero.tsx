'use client';

import React, { useEffect, useState, useRef } from 'react';
import Image from 'next/image';
import { gsap } from 'gsap';
import { FaBolt, FaTerminal, FaCode } from 'react-icons/fa';

const typingPhrases = [
    'Product Engineer · Real-time AI',
    'Founder of BwithU',
    'Full-Stack (TypeScript, Python)',
    'Real-time AI Avatars & Voice'
];

export const Hero: React.FC = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const photoRef = useRef<HTMLDivElement>(null);
    const headingRef = useRef<HTMLDivElement>(null);
    const textLoopRef = useRef<HTMLDivElement>(null);
    
    // Typewriter effect state
    const [displayedText, setDisplayedText] = useState('');
    const [phraseIdx, setPhraseIdx] = useState(0);
    const [isDeleting, setIsDeleting] = useState(false);
    const [typingSpeed, setTypingSpeed] = useState(100);

    useEffect(() => {
        let timer: NodeJS.Timeout;
        const currentPhrase = typingPhrases[phraseIdx];

        if (isDeleting) {
            timer = setTimeout(() => {
                setDisplayedText(prev => prev.substring(0, prev.length - 1));
                setTypingSpeed(40);
            }, typingSpeed);
        } else {
            timer = setTimeout(() => {
                setDisplayedText(currentPhrase.substring(0, displayedText.length + 1));
                setTypingSpeed(100);
            }, typingSpeed);
        }

        if (!isDeleting && displayedText === currentPhrase) {
            timer = setTimeout(() => setIsDeleting(true), 1500); // Hold phrase
        } else if (isDeleting && displayedText === '') {
            setIsDeleting(false);
            setPhraseIdx((prev) => (prev + 1) % typingPhrases.length);
        }

        return () => clearTimeout(timer);
    }, [displayedText, isDeleting, phraseIdx, typingSpeed]);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // GSAP entrance slide
            gsap.from(photoRef.current, {
                opacity: 0,
                scale: 0.85,
                duration: 1.5,
                ease: 'power4.out',
                delay: 0.1
            });

            gsap.from(headingRef.current?.children || [], {
                opacity: 0,
                y: 50,
                stagger: 0.2,
                duration: 1.2,
                ease: 'power4.out',
                delay: 0.3
            });

            gsap.from('.hero-cta-btn', {
                opacity: 0,
                scale: 0.9,
                y: 20,
                stagger: 0.15,
                duration: 1,
                ease: 'power2.out',
                delay: 1
            });
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={containerRef}
            className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden py-32 bg-[#09090b]"
        >
            {/* V2 Background Elements */}
            <div className="compiler-grid z-0"></div>
            <div className="starfield-stars z-0"></div>
            <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-accent-blue/5 rounded-full blur-[140px] pointer-events-none z-0"></div>

            <div className="container flex flex-col items-center text-center z-10">
                {/* Glowing Profile Frame */}
                <div ref={photoRef} className="relative mb-8 group pointer-events-auto">
                    <div className="absolute -inset-1 bg-gradient-to-r from-accent-blue via-accent-purple to-accent-orange rounded-full blur opacity-30 group-hover:opacity-60 transition duration-1000 animate-pulse-slow"></div>
                    <div className="relative w-36 h-36 md:w-40 md:h-40 rounded-full overflow-hidden border border-white/10 bg-[#12141a]">
                        <Image
                            src="/images/projects/profile.png"
                            alt="Aman Yadav"
                            fill
                            className="object-cover scale-105 group-hover:scale-110 transition-transform duration-750"
                            priority
                        />
                    </div>
                </div>

                {/* Narrative Typography */}
                <div ref={headingRef} className="max-w-4xl space-y-4 mb-10">
                    <span className="text-[10px] font-mono tracking-widest text-accent-blue uppercase mb-2 block animate-pulse">
                        &bull; Welcome to the Lab
                    </span>
                    <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-white uppercase leading-none">
                        Hi. I'm Aman.
                        <span className="block bg-gradient-to-r from-white to-gray-500 bg-clip-text text-transparent">
                            I Build Products.
                        </span>
                    </h1>

                    {/* Livelihood Typewriter */}
                    <div ref={textLoopRef} className="h-8 flex items-center justify-center gap-2">
                        <FaCode className="text-accent-purple text-xs animate-spin-slow" />
                        <span className="text-sm md:text-base font-mono text-gray-400 font-medium">
                            {displayedText}
                        </span>
                        <span className="w-1.5 h-4 bg-accent-blue animate-pulse rounded-sm"></span>
                    </div>
                </div>

                {/* Magnetic CTAs */}
                <div className="flex flex-col sm:flex-row items-center gap-4 z-20">
                    <a
                        href="#journey"
                        className="hero-cta-btn magnetic w-full sm:w-auto px-8 py-4 bg-[#f4f4f5] text-black font-mono text-xs uppercase tracking-wider font-bold rounded-xl hover:bg-white transition-all shadow-[0_0_20px_rgba(255,255,255,0.05)] text-center cursor-pointer"
                        data-cursor-text="Enter"
                    >
                        View Journey
                    </a>
                    <a
                        href="#projects"
                        className="hero-cta-btn magnetic w-full sm:w-auto px-8 py-4 bg-white/5 hover:bg-white/10 text-white font-mono text-xs uppercase tracking-wider font-bold rounded-xl border border-white/10 transition-all text-center cursor-pointer"
                        data-cursor-text="Code"
                    >
                        Live Projects
                    </a>
                    <button
                        onClick={() => {
                            window.dispatchEvent(new KeyboardEvent('keydown', { key: 'a' }));
                        }}
                        className="hero-cta-btn magnetic w-full sm:w-auto px-8 py-4 bg-accent-purple hover:bg-accent-purple/90 text-white font-mono text-xs uppercase tracking-wider font-bold rounded-xl transition-all text-center cursor-pointer"
                        data-cursor-text="AI Assist"
                    >
                        Talk to AI
                    </button>
                </div>
            </div>

            {/* Downward indicator */}
            <div
                className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-30 hover:opacity-80 transition-opacity cursor-pointer z-20"
                onClick={() => {
                    const room = document.getElementById('room');
                    if (room) room.scrollIntoView({ behavior: 'smooth' });
                }}
            >
                <span className="text-[10px] font-mono uppercase tracking-widest text-gray-500">Explore Room</span>
                <div className="w-[1px] h-8 bg-gradient-to-b from-gray-500 to-transparent"></div>
            </div>
        </section>
    );
};


