'use client';

import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ExperienceItem {
    company: string;
    role: string;
    timeline: string;
    focus: string;
    achievements: string[];
    technologies: string[];
    skills: string[];
}

const experiences: ExperienceItem[] = [
    {
        company: 'Accenture',
        role: 'Web Developer, AEM & Digital Production',
        timeline: 'Dec 2021 - Mar 2025',
        focus: 'Enterprise & Reliability',
        achievements: [
            'Built and maintained 40+ enterprise websites on Adobe Experience Manager.',
            'Created a reusable framework adopted across 15 projects, cutting implementation effort by about 60% and production cost by about 50%.'
        ],
        technologies: ['Veeva Vault', 'AEM', 'HTML5', 'CSS3', 'JavaScript', 'Gulp', 'Git'],
        skills: ['Enterprise Systems', 'Regulatory Compliance', 'CMS Architecture', 'Reliability']
    },
    {
        company: 'Blis',
        role: 'JavaScript Support Engineer II',
        timeline: 'Mar 2025 - Jun 2025',
        focus: 'AdTech & Core Performance',
        achievements: [
            'JavaScript support for AdTech integrations and rich media ad delivery.'
        ],
        technologies: ['Vanilla JS', 'GSAP', 'Node.js', 'DV360', 'Google Ads', 'JSON Feed', 'SQL'],
        skills: ['Rich Media Ads', 'Performance Tuning', 'Campaign Delivery Pipelines', 'Data APIs']
    },
    {
        company: 'Spotter AI',
        role: 'Software Engineer, Full-Stack',
        timeline: 'Jun 2025 - Present',
        focus: 'SaaS, Payments & AI Integrations',
        achievements: [
            'Own the company website and Sentinel product site end to end: build, deploy, analytics and production support (React, Next.js, Node/Express, Django, GCP), 1,200+ commits.',
            'Shipped Stripe checkout with a free plan, real-time MC number validation against FMCSA, and the Sentinel driver app (Next.js, TypeScript, Django REST).',
            'Built LeadLoom (Node.js): a scheduled service that collects, validates and deduplicates leads from HubSpot, Meta and Instantly and routes them to Slack and Brevo.',
            'Lighthouse mobile 26-63 to 77-88, desktop 73 to 98-99; ran GCP deployments and lead customer support, turning user problems into fixes.'
        ],
        technologies: ['React', 'Next.js', 'TypeScript', 'GraphQL', 'Stripe API', 'Tailwind', 'GSAP', 'Framer Motion'],
        skills: ['SaaS Architectures', 'Design Systems', 'Stripe Billing Flows', 'Product Thinking']
    }
];

export const Experience: React.FC = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const scrollContainerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const cards = gsap.utils.toArray('.exp-card');

            gsap.to(cards, {
                xPercent: -100 * (cards.length - 1),
                ease: 'none',
                scrollTrigger: {
                    trigger: containerRef.current,
                    pin: true,
                    scrub: 0.5,
                    snap: 1 / (cards.length - 1),
                    start: 'top top',
                    end: () => `+=${scrollContainerRef.current?.scrollWidth || window.innerWidth}`
                }
            });

        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={containerRef} className="h-screen bg-[#08080a] overflow-hidden flex flex-col justify-center relative border-b border-white/5">
            <div className="noise-bg"></div>

            <div className="absolute top-16 left-6 md:left-20 max-w-xl z-20 pointer-events-none">
                <span className="text-xs font-mono tracking-widest text-purple-400 uppercase mb-2 block">
                    Career Timeline
                </span>
                <h2 className="text-4xl md:text-5xl font-bold mb-2 tracking-tight">
                    The Product Journey
                </h2>
                <p className="text-sm text-gray-400">
                    Reliability &bull; Scale &bull; Interactive AdTech &bull; SaaS Ownership
                </p>
            </div>

            <div ref={scrollContainerRef} className="flex items-center px-6 md:px-20 gap-8 md:gap-12 w-max z-10">
                {experiences.map((exp, i) => (
                    <div
                        key={i}
                        className="exp-card w-[90vw] md:w-[650px] h-[72vh] bg-[#12141a]/60 border border-white/5 rounded-3xl p-6 md:p-10 flex flex-col justify-between shrink-0 hover:border-purple-500/20 hover:bg-[#12141a]/80 transition-all duration-300 shadow-2xl relative overflow-hidden"
                    >
                        {/* Background subtle blur */}
                        <div className="absolute -top-10 -right-10 w-32 h-32 bg-purple-500/5 rounded-full blur-2xl pointer-events-none"></div>

                        <div>
                            <div className="flex items-center justify-between mb-4">
                                <span className="text-purple-400 font-mono text-xs px-2.5 py-1 rounded-full bg-purple-500/10 border border-purple-500/20">
                                    {exp.focus}
                                </span>
                                <span className="text-gray-500 font-mono text-sm">
                                    {exp.timeline}
                                </span>
                            </div>

                            <h3 className="text-3xl md:text-4xl font-bold text-white mb-1 tracking-tight">
                                {exp.company}
                            </h3>
                            <p className="text-sm text-gray-400 font-medium mb-6 uppercase tracking-wider">
                                {exp.role}
                            </p>

                            <div className="space-y-3 mb-6">
                                <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-500">Key Achievements</h4>
                                <ul className="space-y-2">
                                    {exp.achievements.map((ach, idx) => (
                                        <li key={idx} className="text-sm text-gray-300 leading-relaxed flex items-start">
                                            <span className="text-purple-500 mr-2 mt-1 shrink-0">&bull;</span>
                                            <span>{ach}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        <div className="space-y-4 pt-4 border-t border-white/5">
                            <div>
                                <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">Technologies</h4>
                                <div className="flex flex-wrap gap-1.5">
                                    {exp.technologies.map((tech) => (
                                        <span key={tech} className="text-xs px-2 py-0.5 rounded bg-white/5 border border-white/5 text-gray-400">
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>
                            
                            <div>
                                <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">Skills Core</h4>
                                <div className="flex flex-wrap gap-1.5">
                                    {exp.skills.map((skill) => (
                                        <span key={skill} className="text-xs px-2 py-0.5 rounded bg-purple-500/5 border border-purple-500/10 text-purple-300">
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

