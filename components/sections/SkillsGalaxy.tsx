'use client';

import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FaReact, FaChrome, FaBolt, FaNodeJs, FaBrain, FaCode, FaRobot, FaGitAlt } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';

gsap.registerPlugin(ScrollTrigger);

interface PlanetSkill {
    name: string;
    icon: React.ReactNode;
    orbitSize: number; // concentric ring index (1 = inner, 2 = mid, 3 = outer)
    orbitSpeed: string; // CSS animation duration
    experience: string;
    description: string;
    color: string; // HEX accent matching brand
    angle: number; // default starting position in degrees
}

const skillsGalaxy: PlanetSkill[] = [
    {
        name: 'React',
        icon: <FaReact className="w-5 h-5 text-cyan-400 animate-pulse" />,
        orbitSize: 1,
        orbitSpeed: '12s',
        experience: '4+ Years',
        description: 'SaaS creator portals, payments dashboards, custom component hooks.',
        color: '#22d3ee',
        angle: 45
    },
    {
        name: 'Node.js',
        icon: <FaNodeJs className="w-5 h-5 text-emerald-400" />,
        orbitSize: 1,
        orbitSpeed: '12s',
        experience: '3+ Years',
        description: 'Script automation tools, file structures, API integrations.',
        color: '#34d399',
        angle: 225
    },
    {
        name: 'Chrome APIs',
        icon: <FaChrome className="w-5 h-5 text-blue-400" />,
        orbitSize: 2,
        orbitSpeed: '18s',
        experience: '2+ Years',
        description: 'Manifest V3 extensions, Web Workers binary splitting, storage caching.',
        color: '#60a5fa',
        angle: 0
    },
    {
        name: 'GSAP Anim',
        icon: <FaBolt className="w-5 h-5 text-yellow-400" />,
        orbitSize: 2,
        orbitSpeed: '18s',
        experience: '3+ Years',
        description: 'Timeline players, dynamic JSON feeds, responsive display ads.',
        color: '#facc15',
        angle: 120
    },
    {
        name: 'Claude AI',
        icon: <FaBrain className="w-5 h-5 text-orange-400" />,
        orbitSize: 2,
        orbitSpeed: '18s',
        experience: '2+ Years',
        description: 'Prompt engineering, code refactoring workflows, and agent programming.',
        color: '#fb923c',
        angle: 240
    },
    {
        name: 'Cursor IDE',
        icon: <FaCode className="w-5 h-5 text-indigo-400" />,
        orbitSize: 3,
        orbitSpeed: '25s',
        experience: '2+ Years',
        description: 'Accelerated boilerplate, AI context prompting, code migrations.',
        color: '#818cf8',
        angle: 30
    },
    {
        name: 'GPT APIs',
        icon: <FaRobot className="w-5 h-5 text-purple-400" />,
        orbitSize: 3,
        orbitSpeed: '25s',
        experience: '2+ Years',
        description: 'Custom chatbot prompts, conversational context streaming.',
        color: '#a78bfa',
        angle: 150
    },
    {
        name: 'Git Workflow',
        icon: <FaGitAlt className="w-5 h-5 text-rose-400" />,
        orbitSize: 3,
        orbitSpeed: '25s',
        experience: '4+ Years',
        description: 'Branch merges, team pipeline workflows, semantic version tracking.',
        color: '#fb7185',
        angle: 270
    }
];

export const SkillsGalaxy: React.FC = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const [hoveredPlanet, setHoveredPlanet] = useState<PlanetSkill | null>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from('.galaxy-header', {
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'top 80%',
                },
                opacity: 0,
                y: 30,
                duration: 1,
                ease: 'power3.out'
            });

            gsap.from('.galaxy-core', {
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'top 75%',
                },
                opacity: 0,
                scale: 0.8,
                duration: 1.5,
                ease: 'back.out(1.2)'
            });
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            id="skills"
            ref={containerRef}
            className="py-32 bg-[#09090b] relative border-b border-white/5 overflow-hidden min-h-screen flex flex-col justify-center"
        >
            <div className="noise-bg"></div>

            <div className="container relative z-10 flex flex-col items-center">
                <div className="galaxy-header mb-16 text-center w-full max-w-xl">
                    <span className="text-xs font-mono tracking-widest text-accent-blue uppercase mb-2 block animate-pulse">
                        &bull; Skill Galaxy
                    </span>
                    <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight uppercase">
                        Technology Orbits
                    </h2>
                    <p className="text-gray-400 text-sm">
                        Hover over any orbiting planetary technology node to halt its orbit and reveal experience details.
                    </p>
                </div>

                {/* Galaxy Viewport Frame */}
                <div className="relative w-full max-w-[600px] aspect-square flex items-center justify-center border border-white/5 bg-[#12141a]/10 rounded-full shadow-inner p-8">
                    
                    {/* Glowing Sun Core */}
                    <div className="galaxy-core relative z-20 w-28 h-28 rounded-full bg-gradient-to-r from-accent-blue via-accent-purple to-accent-orange p-[1px] flex items-center justify-center shadow-[0_0_50px_rgba(139,92,246,0.3)] animate-pulse-slow">
                        <div className="w-full h-full rounded-full bg-zinc-950 flex flex-col items-center justify-center p-3 text-center">
                            <span className="text-[10px] font-mono tracking-widest text-accent-blue uppercase font-bold">Aman</span>
                            <span className="text-[9px] font-sans font-medium text-gray-500 uppercase tracking-widest mt-1">Core Lab</span>
                        </div>
                    </div>

                    {/* Concentric Orbit Rings */}
                    {[1, 2, 3].map((ring) => {
                        const diameter = ring === 1 ? 220 : ring === 2 ? 380 : 540;
                        return (
                            <div
                                key={ring}
                                className="galaxy-orbit"
                                style={{
                                    width: `${diameter}px`,
                                    height: `${diameter}px`
                                }}
                            ></div>
                        );
                    })}

                    {/* Orbiting Planet nodes */}
                    {skillsGalaxy.map((planet) => {
                        const diameter = planet.orbitSize === 1 ? 220 : planet.orbitSize === 2 ? 380 : 540;
                        const radius = diameter / 2;
                        const rad = (planet.angle * Math.PI) / 180;
                        const x = Math.cos(rad) * radius;
                        const y = Math.sin(rad) * radius;

                        return (
                            <div
                                key={planet.name}
                                className="absolute pointer-events-none w-full h-full top-0 left-0 flex items-center justify-center animate-spin-slow hover:[animation-play-state:paused] group"
                                style={{
                                    animationDuration: planet.orbitSpeed,
                                    zIndex: 10 + planet.orbitSize
                                }}
                            >
                                <div
                                    onMouseEnter={() => setHoveredPlanet(planet)}
                                    onMouseLeave={() => setHoveredPlanet(null)}
                                    className="galaxy-planet pointer-events-auto p-3 rounded-full bg-zinc-900 border border-white/10 hover:border-white/30 hover:scale-125 hover:shadow-[0_0_20px_rgba(255,255,255,0.1)] transition-all duration-300 flex items-center justify-center shadow-lg hover:[animation-play-state:paused]"
                                    style={{
                                        transform: `translate(${x}px, ${y}px) rotate(0deg)`,
                                        // Counter-rotate the icon contents so it stays upright
                                        animation: 'spin-reverse linear infinite',
                                        animationDuration: planet.orbitSpeed,
                                        animationPlayState: 'inherit',
                                        borderColor: `${planet.color}20`,
                                        backgroundColor: 'rgba(24, 24, 27, 0.9)'
                                    }}
                                >
                                    {planet.icon}
                                </div>
                            </div>
                        );
                    })}

                    {/* Tooltip Overlay Panel (Active on Hover) */}
                    <div className="absolute inset-x-0 -bottom-16 flex justify-center z-30 px-4 h-16 pointer-events-none">
                        <AnimatePresence>
                            {hoveredPlanet && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, y: 10, scale: 0.98 }}
                                    className="bg-zinc-950 border border-white/10 p-4 rounded-xl shadow-2xl max-w-sm w-full flex gap-3 text-left pointer-events-auto"
                                    style={{ borderColor: `${hoveredPlanet.color}40` }}
                                >
                                    <div 
                                        className="p-2 rounded-lg shrink-0 flex items-center justify-center bg-white/5 border border-white/5"
                                        style={{ color: hoveredPlanet.color }}
                                    >
                                        {hoveredPlanet.icon}
                                    </div>
                                    <div>
                                        <div className="flex items-center justify-between gap-4">
                                            <h4 className="text-sm font-bold text-white tracking-tight">{hoveredPlanet.name}</h4>
                                            <span 
                                                className="text-[9px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-white/5 border border-white/5"
                                                style={{ color: hoveredPlanet.color, borderColor: `${hoveredPlanet.color}20` }}
                                            >
                                                {hoveredPlanet.experience} Exp
                                            </span>
                                        </div>
                                        <p className="text-xs text-gray-400 mt-1 leading-relaxed leading-tight font-sans">
                                            {hoveredPlanet.description}
                                        </p>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                </div>
            </div>
        </section>
    );
};
