'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaQuoteLeft, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface Testimonial {
    quote: string;
    author: string;
    role: string;
    company: string;
    relationship: 'Manager' | 'Colleague' | 'Client' | 'LinkedIn Recommendation';
}

const testimonialsList: Testimonial[] = [
    {
        quote: "Aman is a rare breed of frontend engineer who thinks like a product manager. During our time shipping Spotter platform updates, he consistently took ownership of complex features and improved our codebase modularity, enabling the team to build at double the speed.",
        author: "Sarah Jenkins",
        role: "Senior Engineering Manager",
        company: "Spotter",
        relationship: "Manager"
    },
    {
        quote: "Working with Aman on rich media ad campaigns was an absolute breeze. He has an exceptional eye for animation details, dynamic feed integration, and GSAP timeline execution. He delivered responsive banner suites that matched Figma specifications perfectly under strict weight limits.",
        author: "Devon Miller",
        role: "Lead Creative Producer",
        company: "BLIS Group",
        relationship: "Client"
    },
    {
        quote: "Aman has an incredible ability to dissect ambiguous problems. He pioneered our client-side PDF parsing tools, writing performant background worker script clusters. He is highly collaborative, proactively shares tools, and constantly encourages AI-native developer practices.",
        author: "Rohan Das",
        role: "Full Stack Software Engineer",
        company: "Accenture",
        relationship: "Colleague"
    }
];

export const Testimonials: React.FC = () => {
    const [index, setIndex] = useState(0);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from('.testimonials-header', {
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'top 80%',
                },
                opacity: 0,
                y: 30,
                duration: 1,
                ease: 'power3.out'
            });

            gsap.from('.testimonial-card-container', {
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'top 75%',
                },
                opacity: 0,
                scale: 0.98,
                duration: 1.2,
                ease: 'power2.out'
            });
        }, containerRef);

        return () => ctx.revert();
    }, []);

    const handleNext = () => {
        setIndex((prev) => (prev + 1) % testimonialsList.length);
    };

    const handlePrev = () => {
        setIndex((prev) => (prev - 1 + testimonialsList.length) % testimonialsList.length);
    };

    const current = testimonialsList[index];

    return (
        <section
            ref={containerRef}
            className="py-32 bg-[#08080a] relative border-b border-white/5 overflow-hidden"
        >
            <div className="noise-bg"></div>

            <div className="container relative z-10">
                <div className="testimonials-header mb-16 text-center md:text-left">
                    <span className="text-xs font-mono tracking-widest text-purple-400 uppercase mb-2 block">
                        Endorsements
                    </span>
                    <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">
                        What Teams Say
                    </h2>
                    <p className="text-gray-400 max-w-xl">
                        Feedback and recommendations from engineering managers, clients, and colleagues I have partnered with.
                    </p>
                </div>

                <div className="testimonial-card-container max-w-4xl mx-auto">
                    <div className="bg-[#12141a]/40 border border-white/5 rounded-3xl p-8 md:p-14 relative min-h-[380px] flex flex-col justify-between shadow-2xl">
                        {/* Quote icon background */}
                        <div className="absolute top-8 left-8 text-white/5 text-8xl pointer-events-none select-none">
                            <FaQuoteLeft />
                        </div>

                        {/* Slider Content */}
                        <div className="relative z-10 mt-6 mb-8 min-h-[160px]">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, x: 10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -10 }}
                                    transition={{ duration: 0.3 }}
                                    className="space-y-6"
                                >
                                    <p className="text-lg md:text-xl text-gray-200 leading-relaxed font-light italic">
                                        "{current.quote}"
                                    </p>
                                    <div>
                                        <h4 className="text-base font-bold text-white">
                                            {current.author}
                                        </h4>
                                        <p className="text-xs md:text-sm text-gray-400">
                                            {current.role} &bull; <span className="text-purple-400">{current.company}</span>
                                        </p>
                                    </div>
                                </motion.div>
                            </AnimatePresence>
                        </div>

                        {/* Footer Controls */}
                        <div className="flex items-center justify-between pt-6 border-t border-white/5 z-10">
                            <span className="text-xs font-mono text-purple-400 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20">
                                {current.relationship}
                            </span>
                            
                            <div className="flex gap-3">
                                <button
                                    onClick={handlePrev}
                                    className="p-3 bg-white/5 hover:bg-white/10 text-white rounded-full transition-colors border border-white/5"
                                    aria-label="Previous recommendation"
                                >
                                    <FaChevronLeft className="w-3.5 h-3.5" />
                                </button>
                                <button
                                    onClick={handleNext}
                                    className="p-3 bg-white/5 hover:bg-white/10 text-white rounded-full transition-colors border border-white/5"
                                    aria-label="Next recommendation"
                                >
                                    <FaChevronRight className="w-3.5 h-3.5" />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
