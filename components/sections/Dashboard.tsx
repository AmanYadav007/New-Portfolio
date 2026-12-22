'use client';

import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface Metric {
    value: string;
    label: string;
    description: string;
}

const metrics: Metric[] = [
    { value: '4+ Years', label: 'Engineering Depth', description: 'Designing production SaaS dashboards, ad campaigns, and workflows.' },
    { value: '20+ Products', label: 'Shipped to Production', description: 'Owned end-to-end development, from initial Figma designs to deployments.' },
    { value: '3 Shipped', label: 'Chrome Extensions', description: 'Client-side productivity tooling built on Manifest V3 and Chrome APIs.' },
    { value: '10+ Global', label: 'Brands & Startups', description: 'Collaborated with international teams, delivering solutions worldwide.' },
    { value: '5 AI Tools', label: 'Used & Built Daily', description: 'Automating developer workflows, prompting LLMs, and programming agents.' }
];

export const Dashboard: React.FC = () => {
    const sectionRef = useRef<HTMLDivElement>(null);
    const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

    useEffect(() => {
        // Handle cursor glowing effect inside cards
        const handleMouseMove = (e: MouseEvent, card: HTMLDivElement) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        };

        const activeCards = cardsRef.current;
        const cleanups = activeCards.map((card) => {
            if (!card) return () => {};
            const listener = (e: MouseEvent) => handleMouseMove(e, card);
            card.addEventListener('mousemove', listener);
            return () => card.removeEventListener('mousemove', listener);
        });

        // Entrance animation
        const ctx = gsap.context(() => {
            gsap.from('.dashboard-header', {
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top 80%',
                },
                opacity: 0,
                y: 30,
                duration: 1,
                ease: 'power3.out'
            });

            gsap.from(activeCards, {
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top 70%',
                },
                opacity: 0,
                y: 50,
                stagger: 0.15,
                duration: 1.2,
                ease: 'power4.out'
            });
        }, sectionRef);

        return () => {
            ctx.revert();
            cleanups.forEach((cleanup) => cleanup());
        };
    }, []);

    return (
        <section
            id="dashboard"
            ref={sectionRef}
            className="py-32 bg-[#08080a] relative border-b border-white/5"
        >
            <div className="noise-bg"></div>

            <div className="container relative z-10">
                <div className="dashboard-header mb-16 text-center md:text-left">
                    <span className="text-xs font-mono tracking-widest text-purple-400 uppercase mb-2 block">
                        Live Metrics
                    </span>
                    <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">
                        Proof in Numbers
                    </h2>
                    <p className="text-gray-400 max-w-xl">
                        A real-time snapshot of the scope, scale, and experience I bring to product teams.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
                    {metrics.map((metric, i) => (
                        <div
                            key={metric.label}
                            ref={(el) => {
                                if (el) cardsRef.current[i] = el;
                            }}
                            className="glow-card p-6 md:p-8 flex flex-col justify-between min-h-[220px]"
                        >
                            <div>
                                <span className="text-4xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent block mb-3">
                                    {metric.value}
                                </span>
                                <h3 className="text-lg font-semibold text-white mb-2">
                                    {metric.label}
                                </h3>
                            </div>
                            <p className="text-xs md:text-sm text-gray-400 leading-relaxed mt-2">
                                {metric.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
