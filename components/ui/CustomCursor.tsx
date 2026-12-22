'use client';

import React, { useEffect, useState, useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { SoundManager } from './SoundManager';

export const CustomCursor: React.FC = () => {
    const [isVisible, setIsVisible] = useState(false);
    const [isHovered, setIsHovered] = useState(false);
    const [hoverText, setHoverText] = useState('');
    const mouseX = useMotionValue(-100);
    const mouseY = useMotionValue(-100);

    const springConfig = { damping: 30, stiffness: 300, mass: 0.5 };
    const cursorX = useSpring(mouseX, springConfig);
    const cursorY = useSpring(mouseY, springConfig);

    useEffect(() => {
        if (typeof window === 'undefined') return;

        // Only activate cursor tracking on desktop screens
        if (window.innerWidth < 768) return;

        document.body.classList.add('custom-cursor-active');
        setIsVisible(true);

        const handleMouseMove = (e: MouseEvent) => {
            mouseX.set(e.clientX);
            mouseY.set(e.clientY);
        };

        const handleMouseLeave = () => setIsVisible(false);
        const handleMouseEnter = () => setIsVisible(true);

        window.addEventListener('mousemove', handleMouseMove);
        document.addEventListener('mouseleave', handleMouseLeave);
        document.addEventListener('mouseenter', handleMouseEnter);

        // Add magnetic and scaling hover triggers
        const handleHoverStart = (e: Event) => {
            setIsHovered(true);
            SoundManager.playHover();
            const target = e.currentTarget as HTMLElement;
            if (target.getAttribute('data-cursor-text')) {
                setHoverText(target.getAttribute('data-cursor-text') || '');
            }
        };

        const handleHoverEnd = () => {
            setIsHovered(false);
            setHoverText('');
        };

        const attachListeners = () => {
            const interactables = document.querySelectorAll('a, button, select, [role="button"], .interactive-target');
            interactables.forEach((el) => {
                el.addEventListener('mouseenter', handleHoverStart);
                el.addEventListener('mouseleave', handleHoverEnd);
                el.addEventListener('click', () => SoundManager.playClick());
            });

            // Magnetic Buttons calculation logic
            const magneticElements = document.querySelectorAll('.magnetic');
            magneticElements.forEach((el) => {
                const target = el as HTMLElement;
                const onMouseMove = (e: MouseEvent) => {
                    const rect = target.getBoundingClientRect();
                    const centerX = rect.left + rect.width / 2;
                    const centerY = rect.top + rect.height / 2;
                    const distanceX = e.clientX - centerX;
                    const distanceY = e.clientY - centerY;

                    // Pull elements slightly (e.g. 15% of distance) towards cursor
                    gsap.to(target, {
                        x: distanceX * 0.25,
                        y: distanceY * 0.25,
                        duration: 0.3,
                        ease: 'power2.out'
                    });
                };

                const onMouseLeave = () => {
                    gsap.to(target, {
                        x: 0,
                        y: 0,
                        duration: 0.5,
                        ease: 'elastic.out(1, 0.3)'
                    });
                };

                target.addEventListener('mousemove', onMouseMove);
                target.addEventListener('mouseleave', onMouseLeave);
            });
        };

        // Delay slight execution to ensure NextJS layout mounting is finished
        const timeoutId = setTimeout(attachListeners, 500);

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            document.removeEventListener('mouseleave', handleMouseLeave);
            document.removeEventListener('mouseenter', handleMouseEnter);
            document.body.classList.remove('custom-cursor-active');
            clearTimeout(timeoutId);
        };
    }, [mouseX, mouseY]);

    if (!isVisible) return null;

    return (
        <>
            {/* Outer Spring Follower Ring */}
            <motion.div
                className="fixed top-0 left-0 w-8 h-8 rounded-full border border-purple-500/50 pointer-events-none z-50 mix-blend-screen flex items-center justify-center"
                style={{
                    x: cursorX,
                    y: cursorY,
                    translateX: '-50%',
                    translateY: '-50%',
                    scale: isHovered ? 1.5 : 1,
                    backgroundColor: isHovered ? 'rgba(139, 92, 246, 0.08)' : 'rgba(0, 0, 0, 0)',
                    borderColor: isHovered ? '#4f8cff' : '#8b5cf6',
                    boxShadow: isHovered ? '0 0 15px rgba(79, 140, 255, 0.2)' : 'none',
                    width: hoverText ? '80px' : '32px',
                    height: hoverText ? '30px' : '32px',
                    borderRadius: hoverText ? '12px' : '9999px',
                }}
                transition={{ type: 'spring', damping: 20, stiffness: 200 }}
            >
                {hoverText && (
                    <span className="text-[9px] font-mono text-white font-bold uppercase tracking-wider">
                        {hoverText}
                    </span>
                )}
            </motion.div>

            {/* Inner Snappy Dot */}
            <motion.div
                className="fixed top-0 left-0 w-1.5 h-1.5 bg-white rounded-full pointer-events-none z-50"
                style={{
                    x: mouseX,
                    y: mouseY,
                    translateX: '-50%',
                    translateY: '-50%',
                    scale: isHovered ? 0.5 : 1
                }}
            />
        </>
    );
};

// Simple inline conditional load of gsap if window is defined
const gsap = typeof window !== 'undefined' ? require('gsap').gsap : null;
