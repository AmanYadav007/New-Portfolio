'use client';

import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface SkillGroup {
    category: string;
    description: string;
    items: string[];
    useCase: string;
}

const skillGroups: SkillGroup[] = [
    {
        category: 'Frontend Engineering',
        description: 'Building performant, highly interactive, and structured interfaces.',
        items: ['HTML5 & CSS3', 'JavaScript (ES6+)', 'TypeScript', 'React', 'Next.js', 'Vue (Learning)'],
        useCase: 'Developing creator analytics dashboards, static generation layouts, and responsive interfaces.'
    },
    {
        category: 'AdTech & Rich Media',
        description: 'Creating lightweight dynamic display ads and publisher integrations.',
        items: ['HTML5 Banners', 'Celtra', 'DV360', 'DCO (Dynamic Optimization)', 'GSAP Animations', 'Google Ads'],
        useCase: 'Deploying high-impact dynamic campaign creatives rendering within publisher weight limit rules.'
    },
    {
        category: 'AI Collaboration',
        description: 'Applying generative workflows to augment and accelerate implementation cycle speeds.',
        items: ['ChatGPT Prompting', 'Claude SDKs', 'Cursor IDE', 'GitHub Copilot'],
        useCase: 'Offloading boilerplate scripting to AI while maintaining complete ownership of software architecture, security verification, and performance debugging.'
    },
    {
        category: 'Product Thinking',
        description: 'Bridging code with user experiences and design structures.',
        items: ['UI/UX Design', 'Figma Prototyping', 'Performance Auditing', 'Accessibility (a11y)'],
        useCase: 'Collaborating directly with designer teams to wireframe layout systems and optimize conversion funnel steps.'
    }
];

export const Skills: React.FC = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Scroll Trigger slide-in
            gsap.from(cardsRef.current, {
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'top 75%',
                },
                y: 60,
                opacity: 0,
                stagger: 0.15,
                duration: 1.2,
                ease: 'power3.out'
            });
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={containerRef} className="py-32 bg-[#08080a] relative border-b border-white/5 overflow-hidden">
            <div className="noise-bg"></div>
            
            {/* Background glowing gradients */}
            <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-indigo-950/15 rounded-full blur-[100px] pointer-events-none"></div>

            <div className="container relative z-10">
                <div className="mb-16 text-center md:text-left">
                    <span className="text-xs font-mono tracking-widest text-purple-400 uppercase mb-2 block">
                        Capabilities
                    </span>
                    <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">
                        Core Skillset
                    </h2>
                    <p className="text-gray-400 max-w-xl">
                        A structured breakdown of my competencies and how I apply them to build production-grade web products.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {skillGroups.map((group, i) => (
                        <div
                            key={group.category}
                            ref={(el) => {
                                if (el) cardsRef.current[i] = el;
                            }}
                            className="bg-[#12141a]/40 border border-white/5 hover:border-purple-500/20 hover:bg-[#12141a]/70 p-8 rounded-3xl transition-all duration-300 flex flex-col justify-between"
                        >
                            <div>
                                <h3 className="text-2xl font-bold text-white mb-2">
                                    {group.category}
                                </h3>
                                <p className="text-sm text-gray-400 leading-relaxed mb-6">
                                    {group.description}
                                </p>

                                <div className="flex flex-wrap gap-2 mb-6">
                                    {group.items.map((item) => (
                                        <span
                                            key={item}
                                            className="text-xs font-mono px-3 py-1 bg-white/5 border border-white/5 text-gray-300 rounded-full"
                                        >
                                            {item}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div className="pt-4 border-t border-white/5">
                                <h4 className="text-[10px] font-mono uppercase tracking-widest text-purple-400 mb-1">
                                    How I Apply It
                                </h4>
                                <p className="text-xs text-gray-400 leading-relaxed font-sans">
                                    {group.useCase}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

