'use client';

import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FaLightbulb, FaSearch, FaDraftingCompass, FaFigma, FaReact, FaCheck, FaRocket, FaChartBar, FaRobot, FaKeyboard, FaBrain } from 'react-icons/fa';

gsap.registerPlugin(ScrollTrigger);

interface FlowStep {
    label: string;
    icon: React.ReactNode;
}

const standardFlow: FlowStep[] = [
    { label: 'Idea', icon: <FaLightbulb className="w-4 h-4" /> },
    { label: 'Research', icon: <FaSearch className="w-4 h-4" /> },
    { label: 'Wireframe', icon: <FaDraftingCompass className="w-4 h-4" /> },
    { label: 'Figma', icon: <FaFigma className="w-4 h-4" /> },
    { label: 'React', icon: <FaReact className="w-4 h-4" /> },
    { label: 'Testing', icon: <FaCheck className="w-4 h-4" /> },
    { label: 'Deploy', icon: <FaRocket className="w-4 h-4" /> },
    { label: 'Analytics', icon: <FaChartBar className="w-4 h-4" /> }
];

const aiFlow: FlowStep[] = [
    { label: 'Idea', icon: <FaLightbulb className="w-4 h-4" /> },
    { label: 'ChatGPT', icon: <FaRobot className="w-4 h-4 text-emerald-400" /> },
    { label: 'Cursor', icon: <FaKeyboard className="w-4 h-4 text-cyan-400" /> },
    { label: 'Claude', icon: <FaBrain className="w-4 h-4 text-orange-400" /> },
    { label: 'React', icon: <FaReact className="w-4 h-4 text-indigo-400" /> },
    { label: 'Testing', icon: <FaCheck className="w-4 h-4 text-green-400" /> },
    { label: 'Deployment', icon: <FaRocket className="w-4 h-4 text-purple-400" /> }
];

export const Workflow: React.FC = () => {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from('.workflow-header', {
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'top 80%',
                },
                opacity: 0,
                y: 30,
                duration: 1,
                ease: 'power3.out'
            });

            gsap.from('.flow-node', {
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'top 70%',
                },
                opacity: 0,
                scale: 0.8,
                y: 20,
                stagger: 0.05,
                duration: 0.8,
                ease: 'back.out(1.5)'
            });

            gsap.from('.flow-arrow', {
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'top 65%',
                },
                opacity: 0,
                scaleX: 0,
                stagger: 0.05,
                duration: 1,
                ease: 'power2.out'
            });
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={containerRef} className="py-32 bg-[#08080a] relative border-b border-white/5 overflow-hidden">
            <div className="noise-bg"></div>

            <div className="container relative z-10">
                <div className="workflow-header mb-20 text-center md:text-left">
                    <span className="text-xs font-mono tracking-widest text-purple-400 uppercase mb-2 block">
                        Methodology
                    </span>
                    <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">
                        How I Build
                    </h2>
                    <p className="text-gray-400 max-w-xl">
                        A side-by-side comparison of my product development pipeline and my augmented, AI-native implementation workflow.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
                    
                    {/* Standard Pipeline */}
                    <div className="bg-[#12141a]/20 border border-white/5 p-8 rounded-3xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-3xl pointer-events-none"></div>
                        
                        <h3 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
                            Product Mindset Pipeline
                        </h3>
                        <p className="text-sm text-gray-400 mb-8">
                            My systematic approach to taking product features from concept to production.
                        </p>

                        <div className="flex flex-col gap-3 relative">
                            {standardFlow.map((step, idx) => (
                                <React.Fragment key={step.label}>
                                    <div className="flow-node flex items-center gap-4 bg-[#12141a] border border-white/5 rounded-xl p-4 hover:border-blue-500/20 transition-colors">
                                        <div className="p-2.5 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-400 shrink-0">
                                            {step.icon}
                                        </div>
                                        <div>
                                            <span className="text-xs font-mono text-gray-500 block">Step 0{idx + 1}</span>
                                            <span className="text-sm font-semibold text-white">{step.label}</span>
                                        </div>
                                    </div>
                                    {idx < standardFlow.length - 1 && (
                                        <div className="flow-arrow h-4 w-[2px] bg-gradient-to-b from-blue-500/50 to-transparent ml-8"></div>
                                    )}
                                </React.Fragment>
                            ))}
                        </div>
                    </div>

                    {/* AI-Native pipeline */}
                    <div className="bg-[#12141a]/20 border border-white/5 p-8 rounded-3xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/5 rounded-full blur-3xl pointer-events-none"></div>

                        <h3 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
                            AI-Native Implementation
                        </h3>
                        <p className="text-sm text-gray-400 mb-8">
                            Augmenting repetitive building processes to focus on quality and architecture.
                        </p>

                        <div className="flex flex-col gap-3 relative">
                            {aiFlow.map((step, idx) => (
                                <React.Fragment key={step.label}>
                                    <div className="flow-node flex items-center gap-4 bg-[#12141a] border border-white/5 rounded-xl p-4 hover:border-purple-500/20 transition-colors">
                                        <div className="p-2.5 rounded-lg bg-purple-500/10 border border-purple-500/20 text-purple-400 shrink-0">
                                            {step.icon}
                                        </div>
                                        <div>
                                            <span className="text-xs font-mono text-gray-500 block">Phase 0{idx + 1}</span>
                                            <span className="text-sm font-semibold text-white">{step.label}</span>
                                        </div>
                                    </div>
                                    {idx < aiFlow.length - 1 && (
                                        <div className="flow-arrow h-4 w-[2px] bg-gradient-to-b from-purple-500/50 to-transparent ml-8"></div>
                                    )}
                                </React.Fragment>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Narrative block */}
                <div className="mt-12 bg-purple-500/5 border border-purple-500/10 rounded-2xl p-6 md:p-8 text-center max-w-3xl mx-auto">
                    <h4 className="text-lg font-bold text-white mb-2">My Stance on AI Coding</h4>
                    <p className="text-sm text-gray-400 leading-relaxed font-sans">
                        AI tools speed up boilerplate compilation and syntax scaffolding. 
                        However, the final responsibility for <strong>system architecture, safety review, quality standards, accessibility audits, and product reasoning</strong> stays 100% with me. 
                        This integration lets me ship better solutions, faster, without compromising standard quality benchmarks.
                    </p>
                </div>
            </div>
        </section>
    );
};
