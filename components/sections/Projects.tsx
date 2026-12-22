'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaArrowRight, FaTimes, FaPlay, FaPause, FaUndo, FaExternalLinkAlt, FaGithub, FaChrome, FaBolt } from 'react-icons/fa';
import { gsap } from 'gsap';

interface Project {
    id: string;
    title: string;
    tag: string;
    desc: string;
    problem: string;
    solution: string;
    result: string;
    architecture?: string;
    tech: string[];
    links?: { live?: string; github?: string; extension?: string };
}

const projectsList: Project[] = [
    {
        id: 'bwithu',
        title: 'BwithU',
        tag: 'Founder \u00b7 Real-time AI Avatars & Voice',
        desc: 'AI companion you video-call in the browser: live 3D face, real voice, English, Hindi/Hinglish and Spanish.',
        problem: 'Most avatar products render video on a server GPU, one stream per user, which does not scale cheaply.',
        solution: 'Built the whole call end to end (mic, speech detection, speech-to-text, LLM, streamed voice, synced 3D face). The face renders on the user\'s device; the server sends only small motion data.',
        result: '595+ minutes of real calls; reply time 5.5 s to 3.8 s median (~30% faster); zero GPU for the face on a ~$22/month server; Cartesia Startups Grant ($7,200+).',
        architecture: 'Vue, TypeScript, Python, WebSockets, WebGL (Gaussian-splat head), Docker, serverless GPU voice.',
        tech: ['TypeScript', 'Python', 'WebSockets', 'WebGL', 'Docker'],
        links: { live: 'https://bwithu.live' }
    },
    {
        id: 'spotter',
        title: 'Spotter.ai Platform',
        tag: 'SaaS & AI Workspace',
        desc: 'Production fleet systems, modular landing pages, and AI creator dashboards.',
        problem: 'Spotter\'s customer-facing interfaces and creator data pipelines were not scalable, leading to laggy dashboard interactions and slow marketing deployment times.',
        solution: 'Architected reusable, high-performance React layouts, integrated GraphQL query caching, custom Stripe payment subscription pipelines, and deployed custom AI-driven landing page templates.',
        result: 'Achieved 40% faster development times for marketing initiatives, enhanced PageSpeed metrics by 25 points, and automated creator billing processing securely.',
        architecture: 'React, Next.js, GraphQL, Stripe API, Tailwind, Node.js, Vercel deployments.',
        tech: ['React', 'Next.js', 'GraphQL', 'Stripe API', 'Framer Motion', 'Tailwind']
    },
    {
        id: 'quicktool',
        title: 'Quick Side Tool (Chrome Extension)',
        tag: 'Productivity Utility',
        desc: 'In-browser tool suite comprising PDF tools, image optimization, screen capture, and QR generator.',
        problem: 'Users lacked private, quick tools to process large documents (500+ pages) or crop images without uploading sensitive data to third-party servers.',
        solution: 'Developed a client-side Chrome Extension (Manifest V3) offloading heavy compilation processes to browser Web Workers and utilizing local canvas parsing.',
        result: 'Processed 500+ page PDFs in under 4 seconds completely client-side, achieving 100% data privacy with 0kb server upload latency.',
        architecture: 'Chrome Extension APIs (Manifest V3, Background Service Workers), Web Workers, PDF.js, Canvas API, HTML5.',
        tech: ['JavaScript', 'Chrome APIs', 'Web Workers', 'PDF.js', 'Canvas API']
    },
    {
        id: 'html5-banners',
        title: 'HTML5 Banner Showcase',
        tag: 'Interactive AdTech',
        desc: 'GSAP-powered rich media templates, responsive sizing, and feed-driven dynamic creatives.',
        problem: 'Ad creatives needed to scale across numerous responsive aspect ratios while rendering custom dynamic text fields via JSON feeds under a strict 150KB weight limit.',
        solution: 'Built a modular banner generation workflow using vanilla GSAP timelines, responsive CSS framing, and lightweight JSON feed parses.',
        result: 'Deployed banner campaigns rendering lightning-fast animations (under 1.5s first paint) and maintaining full visual responsiveness across desktop and mobile placements.',
        architecture: 'Vanilla JS, GSAP timelines, Webpack bundling, JSON dynamic feeds, Google Ads/DV360 compatibility.',
        tech: ['GSAP Animation', 'HTML5/CSS3', 'JSON Feeds', 'DV360', 'Webpack']
    },
    {
        id: 'ai-workflows',
        title: 'Internal AI Automation tools',
        tag: 'AI Workflows',
        desc: 'Custom automated prompt engines and developer pipeline accelerations.',
        problem: 'Developer teams wasted significant hours handling repetitive code migrations, lint checking, and drafting routine layout assets.',
        solution: 'Engineered a system of customized AI agent prompts, automated script generators, and Cursor/Claude workflow extensions configured for our tech stack.',
        result: 'Cut standard boilerplate scripting cycles by 50% and allowed engineers to focus 100% on software architecture, UX details, and high-priority debugging.',
        architecture: 'LLM APIs, Custom system prompts, node scripts, automated workflows.',
        tech: ['ChatGPT APIs', 'Claude SDKs', 'Cursor Workspace', 'Node.js']
    }
];

export const Projects: React.FC = () => {
    const [selectedId, setSelectedId] = useState<string | null>(null);
    const [activeBannerSize, setActiveBannerSize] = useState<'250' | '600'>('250');
    const [isAnimating, setIsAnimating] = useState(true);
    const bannerRef = useRef<HTMLDivElement>(null);
    const bannerTimeline = useRef<gsap.core.Timeline | null>(null);

    // Live GSAP Banner Simulator inside the modal
    useEffect(() => {
        if (selectedId !== 'html5-banners' || !bannerRef.current) return;

        // Clean up previous animation
        if (bannerTimeline.current) {
            bannerTimeline.current.kill();
        }

        const banner = bannerRef.current;
        const textElements = banner.querySelectorAll('.sim-text');
        const ctaBtn = banner.querySelector('.sim-cta');
        const bgGlow = banner.querySelector('.sim-glow');

        // Reset elements
        gsap.set([textElements, ctaBtn], { opacity: 0, y: 15 });
        gsap.set(bgGlow, { scale: 0.8, opacity: 0.1 });

        // Initialize GSAP Timeline
        const tl = gsap.timeline({
            repeat: -1,
            repeatDelay: 1.5,
            onStart: () => setIsAnimating(true),
            onComplete: () => setIsAnimating(false)
        });

        bannerTimeline.current = tl;

        tl.to(bgGlow, { scale: 1.2, opacity: 0.4, duration: 1.5, ease: 'power2.out' })
          .to(textElements[0], { opacity: 1, y: 0, duration: 0.6, ease: 'back.out(1.5)' }, '-=1')
          .to(textElements[1], { opacity: 1, y: 0, duration: 0.6, ease: 'back.out(1.5)' }, '-=0.3')
          .to(ctaBtn, { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: 'elastic.out(1, 0.7)' })
          .to(ctaBtn, { scale: 1.05, duration: 0.3, yoyo: true, repeat: 3, ease: 'sine.inOut', delay: 0.5 });

        if (!isAnimating) {
            tl.pause();
        }

        return () => {
            if (tl) tl.kill();
        };
    }, [selectedId, activeBannerSize]);

    const handlePlayPause = () => {
        if (!bannerTimeline.current) return;
        if (isAnimating) {
            bannerTimeline.current.pause();
            setIsAnimating(false);
        } else {
            bannerTimeline.current.play();
            setIsAnimating(true);
        }
    };

    const handleRestart = () => {
        if (!bannerTimeline.current) return;
        bannerTimeline.current.restart();
        setIsAnimating(true);
    };

    return (
        <section id="projects" className="py-32 bg-[#08080a] relative border-b border-white/5">
            <div className="noise-bg"></div>

            <div className="container relative z-10">
                <div className="mb-16 text-center md:text-left">
                    <span className="text-xs font-mono tracking-widest text-purple-400 uppercase mb-2 block">
                        Case Studies
                    </span>
                    <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">
                        Featured Projects
                    </h2>
                    <p className="text-gray-400 max-w-xl">
                        Click on any card to explore the full case study including architectural breakdowns, technical challenges, and live animations.
                    </p>
                </div>

                {/* Projects Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {projectsList.map((project) => (
                        <div
                            key={project.id}
                            onClick={() => setSelectedId(project.id)}
                            className="group cursor-pointer bg-[#12141a]/40 border border-white/5 hover:border-purple-500/30 hover:bg-[#12141a]/80 p-8 rounded-3xl transition-all duration-300 relative overflow-hidden flex flex-col justify-between h-[300px]"
                        >
                            {/* Glow element */}
                            <div className="absolute top-0 right-0 w-24 h-24 bg-purple-500/5 rounded-full blur-2xl group-hover:bg-purple-500/10 transition-colors duration-500"></div>

                            <div>
                                <span className="text-xs font-mono text-purple-400 uppercase tracking-widest block mb-3">
                                    {project.tag}
                                </span>
                                <h3 className="text-2xl md:text-3xl font-bold text-white group-hover:text-purple-300 transition-colors mb-3">
                                    {project.title}
                                </h3>
                                <p className="text-gray-400 text-sm leading-relaxed max-w-md">
                                    {project.desc}
                                </p>
                            </div>

                            <div className="flex items-center text-xs font-bold text-white/50 group-hover:text-white transition-colors gap-2">
                                EXPLORE CASE STUDY <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
                            </div>
                        </div>
                    ))}
                </div>

                {/* Case Study Full Modal */}
                <AnimatePresence>
                    {selectedId && (
                        <div
                            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-black/85 backdrop-blur-md overflow-y-auto"
                            onClick={() => setSelectedId(null)}
                        >
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                                transition={{ type: 'spring', duration: 0.5 }}
                                className="w-full max-w-5xl bg-[#12141a] border border-white/10 rounded-3xl shadow-2xl relative overflow-hidden max-h-[90vh] flex flex-col"
                                onClick={(e) => e.stopPropagation()}
                            >
                                {/* Header */}
                                <div className="p-6 md:p-8 border-b border-white/5 flex items-center justify-between sticky top-0 bg-[#12141a] z-30">
                                    <div>
                                        <span className="text-xs font-mono text-purple-400 uppercase tracking-widest">
                                            {projectsList.find(p => p.id === selectedId)?.tag}
                                        </span>
                                        <h2 className="text-2xl md:text-3xl font-bold text-white mt-1">
                                            {projectsList.find(p => p.id === selectedId)?.title}
                                        </h2>
                                    </div>
                                    <button
                                        onClick={() => setSelectedId(null)}
                                        className="p-3 bg-white/5 hover:bg-white/10 text-white rounded-full transition-colors"
                                    >
                                        <FaTimes className="w-4 h-4" />
                                    </button>
                                </div>

                                {/* Body */}
                                <div className="p-6 md:p-10 overflow-y-auto space-y-10 flex-1">
                                    
                                    {/* GSAP BANNER TIMELINE SIMULATOR - RENDERED INLINE FOR HTML5-BANNERS */}
                                    {selectedId === 'html5-banners' && (
                                        <div className="bg-[#08080a] border border-white/5 rounded-2xl p-6 flex flex-col items-center">
                                            <div className="w-full flex justify-between items-center mb-6">
                                                <h4 className="text-sm font-semibold tracking-wider text-purple-400 uppercase">
                                                    Live GSAP Timeline Preview
                                                </h4>
                                                {/* Size Selector */}
                                                <div className="flex gap-2">
                                                    <button
                                                        onClick={() => setActiveBannerSize('250')}
                                                        className={`text-xs px-3 py-1.5 rounded-lg border transition-colors ${activeBannerSize === '250' ? 'bg-purple-600 border-purple-500 text-white' : 'bg-white/5 border-white/5 text-gray-400 hover:text-white'}`}
                                                    >
                                                        300 × 250
                                                    </button>
                                                    <button
                                                        onClick={() => setActiveBannerSize('600')}
                                                        className={`text-xs px-3 py-1.5 rounded-lg border transition-colors ${activeBannerSize === '600' ? 'bg-purple-600 border-purple-500 text-white' : 'bg-white/5 border-white/5 text-gray-400 hover:text-white'}`}
                                                    >
                                                        300 × 600
                                                    </button>
                                                </div>
                                            </div>

                                            {/* Simulated Banner Container */}
                                            <div className="relative border border-white/10 rounded-xl overflow-hidden bg-black flex items-center justify-center py-8 w-full min-h-[300px]">
                                                <div
                                                    ref={bannerRef}
                                                    className="bg-zinc-950 border border-white/10 flex flex-col justify-between p-4 relative overflow-hidden transition-all duration-300 shadow-2xl"
                                                    style={{
                                                        width: '300px',
                                                        height: activeBannerSize === '250' ? '250px' : '380px'
                                                    }}
                                                >
                                                    {/* Background Glow */}
                                                    <div className="sim-glow absolute -bottom-10 -right-10 w-40 h-40 bg-purple-600/20 rounded-full blur-3xl pointer-events-none"></div>
                                                    
                                                    <div>
                                                        <div className="text-zinc-600 font-mono text-[9px] uppercase tracking-widest mb-1 flex items-center gap-1">
                                                            <FaBolt className="text-yellow-400 text-[8px]" /> Dynamic creative
                                                        </div>
                                                        <h5 className="sim-text text-xl md:text-2xl font-bold tracking-tight text-white leading-tight">
                                                            Premium Products
                                                        </h5>
                                                        <p className="sim-text text-xs text-purple-300 font-medium mt-1">
                                                            Built in record speed.
                                                        </p>
                                                    </div>

                                                    <div className="w-full flex flex-col gap-2 mt-auto">
                                                        <button className="sim-cta w-full py-2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold text-xs rounded uppercase tracking-wider hover:opacity-90 transition-opacity">
                                                            Claim Free Trial
                                                        </button>
                                                        <span className="text-[8px] text-zinc-500 text-center font-sans">
                                                            www.spotter.ai &bull; Subject to T&C
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Timeline Controls */}
                                            <div className="flex gap-4 mt-6">
                                                <button
                                                    onClick={handlePlayPause}
                                                    className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 text-white rounded-lg text-xs font-mono border border-white/5"
                                                >
                                                    {isAnimating ? <><FaPause className="text-[10px]" /> Pause Timeline</> : <><FaPlay className="text-[10px]" /> Play Timeline</>}
                                                </button>
                                                <button
                                                    onClick={handleRestart}
                                                    className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 text-white rounded-lg text-xs font-mono border border-white/5"
                                                >
                                                    <FaUndo className="text-[10px]" /> Restart
                                                </button>
                                            </div>
                                        </div>
                                    )}

                                    {/* Dynamic Project Content */}
                                    {(() => {
                                        const proj = projectsList.find(p => p.id === selectedId);
                                        if (!proj) return null;

                                        return (
                                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                                                {/* Left column: Study details */}
                                                <div className="lg:col-span-2 space-y-8">
                                                    <div>
                                                        <h3 className="text-xs font-mono uppercase tracking-widest text-purple-400 mb-2">
                                                            The Problem
                                                        </h3>
                                                        <p className="text-gray-300 leading-relaxed text-base">
                                                            {proj.problem}
                                                        </p>
                                                    </div>

                                                    <div>
                                                        <h3 className="text-xs font-mono uppercase tracking-widest text-purple-400 mb-2">
                                                            The Solution
                                                        </h3>
                                                        <p className="text-gray-300 leading-relaxed text-base">
                                                            {proj.solution}
                                                        </p>
                                                    </div>

                                                    <div>
                                                        <h3 className="text-xs font-mono uppercase tracking-widest text-purple-400 mb-2">
                                                            The Result
                                                        </h3>
                                                        <p className="text-emerald-400 font-medium leading-relaxed text-base bg-emerald-500/5 border border-emerald-500/10 p-4 rounded-xl">
                                                            🚀 {proj.result}
                                                        </p>
                                                    </div>

                                                    {proj.architecture && (
                                                        <div>
                                                            <h3 className="text-xs font-mono uppercase tracking-widest text-purple-400 mb-2">
                                                                Technical Architecture
                                                            </h3>
                                                            <p className="text-gray-400 leading-relaxed text-sm">
                                                                {proj.architecture}
                                                            </p>
                                                        </div>
                                                    )}
                                                </div>

                                                {/* Right column: Tech & Links */}
                                                <div className="space-y-6">
                                                    <div className="bg-white/5 border border-white/5 rounded-2xl p-6">
                                                        <h4 className="text-xs font-mono uppercase tracking-widest text-gray-400 mb-4">
                                                            Technologies Used
                                                        </h4>
                                                        <div className="flex flex-wrap gap-2">
                                                            {proj.tech.map((t) => (
                                                                <span
                                                                    key={t}
                                                                    className="px-3 py-1.5 bg-[#12141a] border border-white/5 text-xs text-gray-300 rounded-lg"
                                                                >
                                                                    {t}
                                                                </span>
                                                            ))}
                                                        </div>
                                                    </div>

                                                    {/* Links */}
                                                    {proj.id === 'quicktool' && (
                                                        <a
                                                            href="/browser-extension"
                                                            className="w-full py-4 bg-purple-600 hover:bg-purple-500 text-white font-semibold rounded-xl text-center flex items-center justify-center gap-2 text-sm transition-colors"
                                                        >
                                                            <FaChrome /> Read Extension Architecture Page
                                                        </a>
                                                    )}
                                                </div>
                                            </div>
                                        );
                                    })()}
                                </div>
                            </motion.div>
                        </div>
                    )}
                </AnimatePresence>
            </div>
        </section>
    );
};

