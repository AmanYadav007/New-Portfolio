'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBuilding, FaMapMarkerAlt, FaCode, FaTrophy, FaLightbulb, FaTimes, FaPlus } from 'react-icons/fa';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface JourneyCard {
    id: string;
    company: string;
    role: string;
    period: string;
    focus: string;
    color: string; // Brand HEX accent
    gradient: string;
    achievements: string[];
    tech: string[];
    skills: string[];
    description: string;
}

const journeyCards: JourneyCard[] = [
    {
        id: 'accenture',
        company: 'Accenture',
        role: 'Web Developer, AEM & Digital Production',
        period: 'Dec 2021 - Mar 2025',
        focus: 'Enterprise Systems & Reliability',
        color: '#4F8CFF', // Electric Blue
        gradient: 'from-accent-blue/10 to-transparent',
        achievements: [
            'Built and maintained 40+ enterprise websites on Adobe Experience Manager.',
            'Created a reusable framework adopted across 15 projects, cutting implementation effort by about 60% and production cost by about 50%.'
        ],
        tech: ['Veeva Vault', 'AEM', 'HTML5/CSS3', 'JavaScript', 'Gulp', 'Git'],
        skills: ['Enterprise Systems', 'CMS Architecture', 'Regulatory Compliance'],
        description: 'Began my professional engineering track inside Accenture\'s global business pipelines. Learned about strict compliance testing, modular creative code structures, and managing content databases at enterprise scale.'
    },
    {
        id: 'blis',
        company: 'Blis',
        role: 'JavaScript Support Engineer II',
        period: 'Mar 2025 - Jun 2025',
        focus: 'AdTech & Core Performance',
        color: '#FB923C', // Creative Orange
        gradient: 'from-accent-orange/10 to-transparent',
        achievements: [
            'JavaScript support for AdTech integrations and rich media ad delivery.'
        ],
        tech: ['Vanilla JS', 'GSAP', 'Node.js', 'DV360', 'Google Ads', 'JSON Feed', 'SQL'],
        skills: ['Rich Media Ads', 'Performance Tuning', 'Campaign Delivery'],
        description: 'Dived deep into AdTech execution pipelines. Managed complex script tags, tracked cross-domain execution frames, optimized geo-targeting bundle size weight, and engineered rich dynamic creatives using GSAP timelines.'
    },
    {
        id: 'spotter',
        company: 'Spotter AI',
        role: 'Software Engineer, Full-Stack',
        period: 'Jun 2025 - Present',
        color: '#8B5CF6', // Purple CTA
        gradient: 'from-accent-purple/10 to-transparent',
        focus: 'SaaS, Payments & AI Integrations',
        achievements: [
            'Own the company website and Sentinel product site end to end: build, deploy, analytics and production support (React, Next.js, Node/Express, Django, GCP), 1,200+ commits.',
            'Shipped Stripe checkout with a free plan, real-time MC number validation against FMCSA, and the Sentinel driver app (Next.js, TypeScript, Django REST).',
            'Built LeadLoom (Node.js): a scheduled service that collects, validates and deduplicates leads from HubSpot, Meta and Instantly and routes them to Slack and Brevo.',
            'Lighthouse mobile 26-63 to 77-88, desktop 73 to 98-99; ran GCP deployments and lead customer support, turning user problems into fixes.'
        ],
        tech: ['React', 'Next.js', 'TypeScript', 'GraphQL', 'Stripe API', 'Tailwind', 'GSAP', 'Framer Motion'],
        skills: ['SaaS Architectures', 'Design Systems', 'Stripe Billing Flows', 'Product Thinking'],
        description: 'Leading product initiatives and frontend development. Collaborating on system architectures, payment flows, real-time analytics graphs, and pioneering internal generative AI workflow enhancements.'
    },
    {
        id: 'future',
        company: 'The Future',
        role: 'Founder Mode & Platform Engineering',
        period: 'Explore Next',
        color: '#22C55E', // Success Green
        gradient: 'from-accent-green/10 to-transparent',
        focus: 'Product Engineering at Scale',
        achievements: [
            'Actively researching custom AI agents and local client document compilers.',
            'Looking to join high-pace product engineering squads or YC startups.',
            'Dreaming and sketching out SaaS ideas in my notebook.'
        ],
        tech: ['React Three Fiber', 'Next.js V16', 'AI Orchestration SDKs', 'WebAssembly'],
        skills: ['Product Ownership', 'Rapid Prototyping', 'System Scoping'],
        description: 'My trajectory is headed towards complete product ownership. I want to build products that serve real user constraints, scaling architectures, and implementing top-tier UX systems.'
    }
];

export const Journey3D: React.FC = () => {
    const [selectedCard, setSelectedCard] = useState<JourneyCard | null>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from('.journey-header', {
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'top 80%',
                },
                opacity: 0,
                y: 30,
                duration: 1,
                ease: 'power3.out'
            });

            // Card vertical parallax fade in
            journeyCards.forEach((card) => {
                gsap.from(`.journey-node-${card.id}`, {
                    scrollTrigger: {
                        trigger: `.journey-node-${card.id}`,
                        start: 'top 85%',
                    },
                    opacity: 0,
                    y: 60,
                    rotationX: 15,
                    transformPerspective: 600,
                    duration: 1.2,
                    ease: 'power3.out'
                });
            });
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            id="journey"
            ref={containerRef}
            className="py-32 bg-[#09090b] relative border-b border-white/5 overflow-hidden"
        >
            <div className="noise-bg"></div>
            
            <div className="absolute top-1/4 -left-64 w-[500px] h-[500px] bg-purple-950/5 rounded-full blur-[120px] pointer-events-none"></div>

            <div className="container relative z-10">
                <div className="journey-header mb-24 text-center md:text-left">
                    <span className="text-xs font-mono tracking-widest text-accent-blue uppercase mb-2 block">
                        Timeline
                    </span>
                    <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight uppercase">
                        The Journey
                    </h2>
                    <p className="text-gray-400 max-w-xl">
                        A vertical timeline scrolling through the brands, startups, and achievements that defined my product engineering track.
                    </p>
                </div>

                {/* Vertical Timeline cascading list */}
                <div className="relative max-w-3xl mx-auto pl-8 sm:pl-0">
                    
                    {/* Central Vertical Line (hidden on tiny mobile) */}
                    <div className="absolute left-8 sm:left-1/2 top-4 bottom-4 w-[1px] bg-gradient-to-b from-accent-blue via-accent-purple to-accent-green opacity-20"></div>

                    <div className="space-y-16">
                        {journeyCards.map((card, idx) => {
                            const isLeft = idx % 2 === 0;
                            return (
                                <div
                                    key={card.id}
                                    className={`journey-node-${card.id} relative flex flex-col sm:flex-row items-start sm:items-center ${
                                        isLeft ? 'sm:justify-start' : 'sm:justify-end'
                                    }`}
                                >
                                    {/* Central timeline marker dot */}
                                    <div 
                                        className="absolute left-[33px] sm:left-1/2 w-3.5 h-3.5 rounded-full border border-zinc-950 z-10 -translate-x-[20px] sm:-translate-x-[6.5px] transition-transform duration-300"
                                        style={{ backgroundColor: card.color, boxShadow: `0 0 10px ${card.color}` }}
                                    ></div>

                                    {/* Timeline Card */}
                                    <div 
                                        onClick={() => setSelectedCard(card)}
                                        className={`w-full sm:w-[45%] bg-[#12141a]/40 border border-white/5 p-6 md:p-8 rounded-3xl cursor-pointer hover:border-white/10 hover:bg-[#12141a]/60 hover:shadow-2xl transition-all duration-300 relative overflow-hidden group`}
                                    >
                                        <div className={`absolute inset-0 bg-gradient-to-br ${card.gradient} opacity-40 pointer-events-none`}></div>

                                        <div className="flex items-center justify-between mb-4 relative z-10">
                                            <span 
                                                className="text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-white/5 border border-white/5"
                                                style={{ color: card.color, borderColor: `${card.color}20` }}
                                            >
                                                {card.period}
                                            </span>
                                            <span className="text-gray-500 font-mono text-[9px] uppercase tracking-wider flex items-center gap-1">
                                                <FaPlus className="group-hover:rotate-90 transition-transform duration-300" /> Details
                                            </span>
                                        </div>

                                        <h3 className="text-2xl font-bold text-white mb-1 relative z-10 group-hover:text-purple-300 transition-colors">
                                            {card.company}
                                        </h3>
                                        <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest relative z-10 mb-4">
                                            {card.role}
                                        </p>
                                        <p className="text-xs text-gray-500 leading-relaxed relative z-10">
                                            {card.focus}
                                        </p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Journey Card Modal detail sheet */}
                <AnimatePresence>
                    {selectedCard && (
                        <div
                            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto"
                            onClick={() => setSelectedCard(null)}
                        >
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95, y: 15 }}
                                className="w-full max-w-3xl bg-[#12141a] border border-white/10 rounded-3xl overflow-hidden shadow-2xl relative max-h-[90vh] flex flex-col"
                                onClick={(e) => e.stopPropagation()}
                            >
                                {/* Header */}
                                <div className="p-6 md:p-8 border-b border-white/5 flex items-center justify-between bg-zinc-950/80 backdrop-blur-md sticky top-0 z-30">
                                    <div>
                                        <span 
                                            className="text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-white/5 border border-white/5 inline-block mb-2"
                                            style={{ color: selectedCard.color, borderColor: `${selectedCard.color}20` }}
                                        >
                                            {selectedCard.period}
                                        </span>
                                        <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
                                            {selectedCard.company}
                                        </h2>
                                        <p className="text-xs text-gray-400 font-medium uppercase tracking-widest mt-1">
                                            {selectedCard.role}
                                        </p>
                                    </div>
                                    <button
                                        onClick={() => setSelectedCard(null)}
                                        className="p-3 bg-white/5 hover:bg-white/10 text-white rounded-full transition-colors"
                                    >
                                        <FaTimes className="w-4 h-4" />
                                    </button>
                                </div>

                                {/* Body */}
                                <div className="p-6 md:p-8 overflow-y-auto space-y-8 flex-1">
                                    <div>
                                        <h4 className="text-xs font-mono uppercase tracking-widest text-purple-400 mb-2">Role Overview</h4>
                                        <p className="text-sm md:text-base text-gray-300 leading-relaxed">
                                            {selectedCard.description}
                                        </p>
                                    </div>

                                    {/* Achievements */}
                                    <div className="space-y-3">
                                        <h4 className="text-xs font-mono uppercase tracking-widest text-purple-400 flex items-center gap-2">
                                            <FaTrophy className="text-yellow-400 text-xs" /> Major Achievements
                                        </h4>
                                        <ul className="space-y-3">
                                            {selectedCard.achievements.map((ach, idx) => (
                                                <li key={idx} className="text-sm text-gray-300 leading-relaxed flex items-start">
                                                    <span className="text-purple-500 mr-2 mt-1 shrink-0">&bull;</span>
                                                    <span>{ach}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    {/* Technologies & Skills grid split */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-white/5">
                                        <div>
                                            <h4 className="text-xs font-mono uppercase tracking-widest text-gray-500 mb-3 flex items-center gap-2">
                                                <FaCode className="text-xs text-accent-blue" /> Tech Stack
                                            </h4>
                                            <div className="flex flex-wrap gap-1.5">
                                                {selectedCard.tech.map((t) => (
                                                    <span key={t} className="text-xs px-2.5 py-1 bg-white/5 border border-white/5 text-gray-300 rounded-lg">
                                                        {t}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                        <div>
                                            <h4 className="text-xs font-mono uppercase tracking-widest text-gray-500 mb-3 flex items-center gap-2">
                                                <FaLightbulb className="text-xs text-accent-amber" /> Focus Competencies
                                            </h4>
                                            <div className="flex flex-wrap gap-1.5">
                                                {selectedCard.skills.map((s) => (
                                                    <span key={s} className="text-xs px-2.5 py-1 bg-purple-500/5 border border-purple-500/10 text-purple-300 rounded-lg">
                                                        {s}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    )}
                </AnimatePresence>
            </div>
        </section>
    );
};
