'use client';

import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ActiveProject {
    title: string;
    description: string;
    status: 'In Progress' | 'Beta Testing' | 'Refining';
    progress: number; // percentage
    tags: string[];
}

const activeProjects: ActiveProject[] = [
    {
        title: '🤖 AI Browser Assistant',
        description: 'Building a Chrome Extension assistant running model prompting inside the browser to automate workflows and read web layouts.',
        status: 'In Progress',
        progress: 75,
        tags: ['Chrome APIs', 'LLMs', 'React', 'TypeScript']
    },
    {
        title: '📄 PDF Toolkit V2',
        description: 'Optimizing client-side document compilers to compile, split, and parse huge PDFs (500+ pages) without a backend.',
        status: 'Refining',
        progress: 90,
        tags: ['Web Workers', 'PDF.js', 'Canvas API']
    },
    {
        title: '🌐 Spotter Website Expansion',
        description: 'Architecting modular, highly reusable React layouts and responsive page systems to improve speed and conversion rates.',
        status: 'In Progress',
        progress: 60,
        tags: ['Next.js', 'Framer Motion', 'Tailwind']
    },
    {
        title: '🎨 HTML5 GSAP Banner Framework',
        description: 'Refactoring modular banner templates using JSON feed feeds and custom responsive timeline player controllers.',
        status: 'Beta Testing',
        progress: 85,
        tags: ['GSAP', 'Rich Media', 'Webpack', 'CSS3']
    }
];

export const CurrentlyBuilding: React.FC = () => {
    const sectionRef = useRef<HTMLDivElement>(null);
    const gridRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from('.building-header', {
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top 80%',
                },
                opacity: 0,
                y: 30,
                duration: 1,
                ease: 'power3.out'
            });

            if (gridRef.current) {
                gsap.from(gridRef.current.children, {
                    scrollTrigger: {
                        trigger: gridRef.current,
                        start: 'top 75%',
                    },
                    opacity: 0,
                    scale: 0.95,
                    y: 40,
                    stagger: 0.15,
                    duration: 1.2,
                    ease: 'power4.out'
                });
            }
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={sectionRef}
            className="py-32 bg-[#08080a] relative border-b border-white/5"
        >
            <div className="noise-bg"></div>

            <div className="container relative z-10">
                <div className="building-header mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div>
                        <span className="text-xs font-mono tracking-widest text-emerald-400 uppercase mb-2 block animate-pulse">
                            &bull; Active Workspaces
                        </span>
                        <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">
                            Currently Building
                        </h2>
                        <p className="text-gray-400 max-w-xl">
                            What occupies my terminal today. These are active initiatives and tools I am shipping right now.
                        </p>
                    </div>
                </div>

                <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {activeProjects.map((project) => (
                        <div
                            key={project.title}
                            className="bg-[#12141a]/60 border border-white/5 rounded-2xl p-8 hover:border-emerald-500/20 hover:bg-[#12141a]/80 transition-all duration-300 group"
                        >
                            <div className="flex items-center justify-between mb-4">
                                <span className="text-xs font-mono text-emerald-400 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center gap-1.5">
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                                    {project.status}
                                </span>
                                <span className="text-xs font-mono text-gray-500">
                                    Progress: {project.progress}%
                                </span>
                            </div>

                            <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-emerald-400 transition-colors">
                                {project.title}
                            </h3>

                            <p className="text-sm text-gray-400 leading-relaxed mb-6">
                                {project.description}
                            </p>

                            {/* Custom progress bar */}
                            <div className="w-full bg-white/5 h-[3px] rounded-full overflow-hidden mb-6">
                                <div
                                    className="bg-gradient-to-r from-emerald-500 to-teal-400 h-full rounded-full transition-all duration-1000"
                                    style={{ width: `${project.progress}%` }}
                                ></div>
                            </div>

                            <div className="flex flex-wrap gap-2">
                                {project.tags.map((tag) => (
                                    <span
                                        key={tag}
                                        className="text-xs font-mono px-2.5 py-1 rounded bg-white/5 border border-white/5 text-gray-400"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
