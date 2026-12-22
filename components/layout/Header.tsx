'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FaBolt, FaBriefcase, FaGraduationCap } from 'react-icons/fa';

const navLinks = [
    { href: '/#', label: 'Home' },
    { href: '/#journey', label: 'Journey' },
    { href: '/#projects', label: 'Projects' },
    { href: '/#labs', label: 'Labs' },
    { href: '/#experience', label: 'Status' },
    { href: '/#skills', label: 'Galaxy' },
    { href: '/#contact', label: 'Contact' },
];

export const Header: React.FC = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isRecruiter, setIsRecruiter] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        if (typeof window === 'undefined') return;

        // Check scroll height to shrink navbar
        const handleScroll = () => {
            if (window.scrollY > 40) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        // Load recruiter mode initial state
        const storedRecruiter = localStorage.getItem('recruiter-mode') === 'true';
        setIsRecruiter(storedRecruiter);

        window.addEventListener('scroll', handleScroll);
        
        // Listen to external toggle events (e.g. from chatbot)
        const handleRecruiterEvent = (e: Event) => {
            const detail = (e as CustomEvent).detail;
            setIsRecruiter(detail);
        };
        window.addEventListener('recruiter-mode-changed', handleRecruiterEvent);

        return () => {
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('recruiter-mode-changed', handleRecruiterEvent);
        };
    }, []);

    const toggleRecruiterMode = () => {
        const nextState = !isRecruiter;
        setIsRecruiter(nextState);
        localStorage.setItem('recruiter-mode', String(nextState));
        window.dispatchEvent(new CustomEvent('recruiter-mode-changed', { detail: nextState }));
    };

    return (
        <header className="fixed top-0 left-0 right-0 z-40 flex justify-center py-6 px-4 pointer-events-none transition-all duration-300">
            <nav 
                className={`w-full flex items-center justify-between px-6 transition-all duration-500 pointer-events-auto rounded-2xl nav-glass ${
                    isScrolled 
                        ? 'max-w-[800px] h-12 py-1 shadow-lg border-white/10' 
                        : 'max-w-[1100px] h-16 py-3 border-transparent'
                }`}
            >
                {/* Brand Logo */}
                <Link 
                    href="/#" 
                    className="text-sm font-black tracking-widest text-white hover:text-accent-blue transition-colors flex items-center gap-1 uppercase font-heading"
                >
                    Aman <span className="text-accent-purple font-light">//</span> Lab
                </Link>

                {/* Desktop Navigation Link Capsules */}
                <div className="hidden md:flex items-center gap-6">
                    {navLinks.map((link) => {
                        const isActive = pathname === '/' && pathname + link.href === pathname + link.href;
                        return (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={`text-xs font-mono uppercase tracking-wider transition-colors hover:text-accent-blue ${
                                    isActive ? 'text-accent-blue font-bold' : 'text-gray-400'
                                }`}
                            >
                                {link.label}
                            </Link>
                        );
                    })}
                </div>

                {/* Switch Actions */}
                <div className="flex items-center gap-4">
                    {/* Toggle Recruiter Mode Switch */}
                    <button
                        onClick={toggleRecruiterMode}
                        className={`group px-3 py-1.5 rounded-lg border transition-all duration-300 flex items-center gap-2 cursor-pointer text-[10px] font-mono font-bold uppercase tracking-wider ${
                            isRecruiter 
                                ? 'bg-accent-green/10 border-accent-green/30 text-accent-green shadow-[0_0_10px_rgba(34,197,94,0.15)]' 
                                : 'bg-white/5 border-white/10 text-gray-400 hover:text-white'
                        }`}
                        title="Toggles between high-speed CV layout and interactive cinematic developer mode."
                    >
                        <FaBolt className={`w-2.5 h-2.5 transition-transform duration-500 ${isRecruiter ? 'rotate-12 scale-110 text-accent-green' : 'group-hover:scale-110'}`} />
                        <span>Recruiter Mode: {isRecruiter ? 'ON' : 'OFF'}</span>
                    </button>
                    
                    {pathname !== '/resume' && (
                        <Link
                            href="/resume"
                            className="text-[10px] font-mono font-bold uppercase tracking-wider px-3 py-1.5 rounded-lg bg-accent-purple hover:bg-accent-purple/90 text-white transition-colors"
                        >
                            Interactive CV
                        </Link>
                    )}
                </div>
            </nav>
        </header>
    );
};

