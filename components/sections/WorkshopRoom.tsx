'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaCamera, FaLaptop, FaBookOpen, FaCoffee, FaGlobe, FaRocket, FaTimes, FaPalette, FaMicrochip } from 'react-icons/fa';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface RoomObject {
    id: string;
    title: string;
    icon: React.ReactNode;
    color: string; // Tailwind hex matching brand colors
    accentClass: string;
    shortDesc: string;
    narrative: string;
}

const roomObjects: RoomObject[] = [
    {
        id: 'laptop',
        title: 'Software Lab (Laptop)',
        icon: <FaLaptop className="w-8 h-8" />,
        color: '#4F8CFF', // Electric Blue: Engineering
        accentClass: 'border-accent-blue/30 text-accent-blue hover:shadow-accent-blue/10 bg-accent-blue/5',
        shortDesc: 'Production SaaS architectures, Chrome API tools, and performance tuning.',
        narrative: 'Software engineering is my main workbench. I write production-grade Next.js, React, and TypeScript. Over the years, I\'ve owned client integrations, compiled complex datasets inside Web Workers, and architected Stripe billing portals. My goal is to build codebases that scale, loading in milliseconds.'
    },
    {
        id: 'camera',
        title: 'Creative Eye (Camera)',
        icon: <FaCamera className="w-8 h-8" />,
        color: '#FB923C', // Creative Orange
        accentClass: 'border-accent-orange/30 text-accent-orange hover:shadow-accent-orange/10 bg-accent-orange/5',
        shortDesc: 'Shadow play, visual framing, and spatial composition.',
        narrative: 'Photography is where I explore contrast and lighting. Shooting landscape and street architecture taught me how human eyes read a frame—guiding focus, framing weights, and spacing relationships. I translate this graphic understanding directly back to user interfaces and page layouts.'
    },
    {
        id: 'sketchbook',
        title: 'Concepts (Sketchbook)',
        icon: <FaBookOpen className="w-8 h-8" />,
        color: '#FB923C', // Creative Orange
        accentClass: 'border-accent-orange/30 text-accent-orange hover:shadow-accent-orange/10 bg-accent-orange/5',
        shortDesc: 'Paper wireframing, component splits, and raw idea mapping.',
        narrative: 'I never start by writing React code immediately. Every feature starts on paper. Sketching user flows, column sizes, and container breakdowns helps map logical paths and corner-cases before editor configurations. It bridges engineering requirements with design realities.'
    },
    {
        id: 'coffee',
        title: 'Concentration (Coffee)',
        icon: <FaCoffee className="w-8 h-8" />,
        color: '#8B5CF6', // Purple: Innovation
        accentClass: 'border-accent-purple/30 text-accent-purple hover:shadow-accent-purple/10 bg-accent-purple/5',
        shortDesc: 'Midnight build sessions and deep focus cycles.',
        narrative: 'Coffee represents the momentum of building. I enjoy diving deep into technical details during long concentration periods—debugging memory leaks, compiling custom dynamic creative feeds, or building custom Chrome extensions from scratch.'
    },
    {
        id: 'globe',
        title: 'Global Scale (Globe)',
        icon: <FaGlobe className="w-8 h-8" />,
        color: '#4F8CFF', // Electric Blue: Technology
        accentClass: 'border-accent-blue/30 text-accent-blue hover:shadow-accent-blue/10 bg-accent-blue/5',
        shortDesc: 'International collaboration and remote product delivery.',
        narrative: 'I build tools used globally. From working with design teams in Europe to deployment systems serving stakeholders in the US, I scale code and user experience to perform reliably across multi-lingual platforms and regional data network conditions.'
    },
    {
        id: 'rocket',
        title: 'Startup Intent (Rocket)',
        icon: <FaRocket className="w-8 h-8" />,
        color: '#8B5CF6', // Purple: AI & Future
        accentClass: 'border-accent-purple/30 text-accent-purple hover:shadow-accent-purple/10 bg-accent-purple/5',
        shortDesc: 'Product ownership and bootstrap builder mentality.',
        narrative: 'My long-term goal is to design and build standalone products, not just work as a frontend executor. I treat every project with founder-mode ownership—analyzing analytics curves, interviewing users, checking SEO structures, and driving speed to market.'
    }
];

export const WorkshopRoom: React.FC = () => {
    const [selectedObject, setSelectedObject] = useState<RoomObject | null>(null);
    const sectionRef = useRef<HTMLDivElement>(null);
    const gridRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from('.room-header', {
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
                    scale: 0.9,
                    y: 40,
                    rotationX: 10,
                    stagger: 0.1,
                    duration: 1.2,
                    ease: 'power4.out'
                });
            }
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    // Outer card hover tilt effect
    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>, card: HTMLDivElement) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        gsap.to(card, {
            rotationY: x * 0.1,
            rotationX: -y * 0.1,
            transformPerspective: 500,
            ease: 'power2.out',
            duration: 0.3
        });
    };

    const handleMouseLeave = (card: HTMLDivElement) => {
        gsap.to(card, {
            rotationY: 0,
            rotationX: 0,
            ease: 'power2.out',
            duration: 0.5
        });
    };

    return (
        <section
            id="room"
            ref={sectionRef}
            className="py-32 bg-[#09090b] relative border-b border-white/5 overflow-hidden"
        >
            <div className="noise-bg"></div>

            <div className="container relative z-10">
                <div className="room-header mb-20 text-center md:text-left">
                    <span className="text-xs font-mono tracking-widest text-accent-blue uppercase mb-2 block">
                        Interactive Space
                    </span>
                    <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight uppercase">
                        The Developer Workshop
                    </h2>
                    <p className="text-gray-400 max-w-xl">
                        Click on any workshop item to examine my developer philosophy, workflows, and interests.
                    </p>
                </div>

                <div 
                    ref={gridRef}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-4"
                    style={{ perspective: '1000px' }}
                >
                    {roomObjects.map((obj) => {
                        const cardRef = useRef<HTMLDivElement>(null);
                        return (
                            <div
                                key={obj.id}
                                ref={cardRef}
                                onClick={() => setSelectedObject(obj)}
                                onMouseMove={(e) => cardRef.current && handleMouseMove(e, cardRef.current)}
                                onMouseLeave={() => cardRef.current && handleMouseLeave(cardRef.current)}
                                className={`cursor-pointer border rounded-2xl p-8 flex flex-col justify-between min-h-[260px] transition-all duration-300 shadow-lg ${obj.accentClass}`}
                                style={{ transformStyle: 'preserve-3d' }}
                            >
                                <div style={{ transform: 'translateZ(20px)' }}>
                                    <div className="mb-6 inline-block">
                                        {obj.icon}
                                    </div>
                                    <h3 className="text-xl font-bold text-white mb-2 tracking-tight">
                                        {obj.title}
                                    </h3>
                                </div>
                                <p 
                                    className="text-xs md:text-sm text-gray-400 leading-relaxed"
                                    style={{ transform: 'translateZ(10px)' }}
                                >
                                    {obj.shortDesc}
                                </p>
                            </div>
                        );
                    })}
                </div>

                {/* Details modal */}
                <AnimatePresence>
                    {selectedObject && (
                        <div
                            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
                            onClick={() => setSelectedObject(null)}
                        >
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                className="w-full max-w-lg bg-zinc-950 border border-white/10 p-8 rounded-3xl shadow-2xl relative"
                                onClick={(e) => e.stopPropagation()}
                            >
                                <button
                                    onClick={() => setSelectedObject(null)}
                                    className="absolute top-6 right-6 p-2 bg-white/5 hover:bg-white/10 text-white rounded-full transition-colors"
                                >
                                    <FaTimes className="w-3.5 h-3.5" />
                                </button>

                                <div className="flex items-center gap-3 mb-6">
                                    <div style={{ color: selectedObject.color }}>
                                        {selectedObject.icon}
                                    </div>
                                    <h3 className="text-2xl font-bold text-white tracking-tight">
                                        {selectedObject.title}
                                    </h3>
                                </div>

                                <p className="text-sm md:text-base text-gray-300 leading-relaxed font-sans border-l-2 pl-4" style={{ borderColor: selectedObject.color }}>
                                    {selectedObject.narrative}
                                </p>

                                <div className="mt-8 flex justify-end">
                                    <button
                                        onClick={() => setSelectedObject(null)}
                                        className="px-5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-white font-mono text-xs uppercase tracking-wider transition-colors border border-white/5"
                                    >
                                        Close Catalog
                                    </button>
                                </div>
                            </motion.div>
                        </div>
                    )}
                </AnimatePresence>
            </div>
        </section>
    );
};
