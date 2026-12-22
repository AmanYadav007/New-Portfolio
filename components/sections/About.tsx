'use client';

import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const About: React.FC = () => {
    const sectionRef = useRef<HTMLDivElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(contentRef.current?.children || [], {
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top 75%',
                },
                opacity: 0,
                y: 40,
                stagger: 0.2,
                duration: 1.2,
                ease: 'power3.out'
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            id="about"
            ref={sectionRef}
            className="py-32 bg-[#08080a] relative border-b border-white/5 overflow-hidden"
        >
            <div className="noise-bg"></div>
            
            {/* Soft decorative background circles */}
            <div className="absolute top-1/2 -right-64 w-[500px] h-[500px] bg-purple-900/5 rounded-full blur-[100px] pointer-events-none"></div>

            <div className="container relative z-10">
                <div ref={contentRef} className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
                    
                    {/* Sticky Sidebar Title */}
                    <div className="lg:col-span-4 lg:sticky lg:top-24">
                        <span className="text-xs font-mono tracking-widest text-purple-400 uppercase mb-2 block">
                            About Me
                        </span>
                        <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
                            My Engineering Story
                        </h2>
                        <div className="h-[2px] w-20 bg-gradient-to-r from-purple-600 to-indigo-600 rounded"></div>
                    </div>

                    {/* Narrative & Pillars */}
                    <div className="lg:col-span-8 space-y-12">
                        {/* The narrative */}
                        <div className="prose prose-invert max-w-none">
                            <p className="text-xl md:text-2xl text-gray-200 font-light leading-relaxed mb-6">
                                I'm a frontend engineer with 4+ years of experience building products, browser extensions, AI-powered tools, and digital campaigns.
                            </p>
                            <p className="text-base md:text-lg text-gray-400 leading-relaxed mb-6">
                                I enjoy turning ideas into polished user experiences and taking ownership from concept to production. Currently, I work with <strong className="text-white font-medium">Spotter</strong>, where I contribute to product development, website initiatives, and AI-driven workflows.
                            </p>
                            <p className="text-base md:text-lg text-gray-400 leading-relaxed">
                                I specialize in React, Next.js, and TypeScript, with a deep background in GSAP-based animation, Chrome Extensions, and performance optimization. For me, code is a tool to solve problems, build user delight, and enable business growth.
                            </p>
                        </div>

                        {/* Mindset Pillars */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6">
                            <div className="bg-[#12141a]/40 border border-white/5 rounded-2xl p-6 hover:border-white/10 transition-colors">
                                <h4 className="text-lg font-bold text-white mb-2">🚀 Product Builder</h4>
                                <p className="text-sm text-gray-400 leading-relaxed">
                                    I don't just write HTML/CSS. I participate in product roadmap scoping, design iterations in Figma, and build systems that work for users.
                                </p>
                            </div>
                            
                            <div className="bg-[#12141a]/40 border border-white/5 rounded-2xl p-6 hover:border-white/10 transition-colors">
                                <h4 className="text-lg font-bold text-white mb-2">🤖 AI-Native Integration</h4>
                                <p className="text-sm text-gray-400 leading-relaxed">
                                    I incorporate generative AI workflows to speed up boilerplate development and spend more time refining architectures, animations, and UX features.
                                </p>
                            </div>

                            <div className="bg-[#12141a]/40 border border-white/5 rounded-2xl p-6 hover:border-white/10 transition-colors">
                                <h4 className="text-lg font-bold text-white mb-2">⚡ Performance & Scale</h4>
                                <p className="text-sm text-gray-400 leading-relaxed">
                                    Focused on lightning-fast load times, SEO best practices, structured layouts, and client-side computational optimization.
                                </p>
                            </div>

                            <div className="bg-[#12141a]/40 border border-white/5 rounded-2xl p-6 hover:border-white/10 transition-colors">
                                <h4 className="text-lg font-bold text-white mb-2">📈 AdTech & Rich Media</h4>
                                <p className="text-sm text-gray-400 leading-relaxed">
                                    Extensive history building GSAP animations, HTML5 templates, and interactive media pipelines trusted by enterprise brands.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
