'use client';

import React, { useState, useEffect } from 'react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { CustomCursor } from '@/components/ui/CustomCursor';
import { SoundManager } from '@/components/ui/SoundManager';
import { AiConsole } from '@/components/sections/AiConsole';

// Cinematic V2 sections
import { Hero } from '@/components/sections/Hero';
import { WorkshopRoom } from '@/components/sections/WorkshopRoom';
import { Journey3D } from '@/components/sections/Journey3D';
import { SkillsGalaxy } from '@/components/sections/SkillsGalaxy';
import { Projects } from '@/components/sections/Projects';
import { AdTechShowcase } from '@/components/sections/AdTechShowcase';
import { ChromeStoreMock } from '@/components/sections/ChromeStoreMock';
import { Testimonials } from '@/components/sections/Testimonials';
import { CreativeGallery } from '@/components/sections/CreativeGallery';

// Recruiter Mode Section layouts
import { Dashboard } from '@/components/sections/Dashboard';
import { CurrentlyBuilding } from '@/components/sections/CurrentlyBuilding';
import { BwithUFeature } from '@/components/sections/BwithUFeature';
import { About } from '@/components/sections/About';
import { Experience } from '@/components/sections/Experience';
import { Skills } from '@/components/sections/Skills';

export default function Home() {
    const [isRecruiter, setIsRecruiter] = useState(false);

    useEffect(() => {
        if (typeof window === 'undefined') return;

        // Load initial state
        const storedRecruiter = localStorage.getItem('recruiter-mode') === 'true';
        setIsRecruiter(storedRecruiter);

        // Listen for layout changes
        const handleLayoutChange = (e: Event) => {
            const detail = (e as CustomEvent).detail;
            setIsRecruiter(detail);
        };
        
        window.addEventListener('recruiter-mode-changed', handleLayoutChange);
        return () => window.removeEventListener('recruiter-mode-changed', handleLayoutChange);
    }, []);

    return (
        <>
            <Header />
            <AiConsole />

            {isRecruiter ? (
                /* High-Speed Recruiter Mode (Optimized layout) */
                <main className="bg-[#09090b] min-h-screen text-foreground pt-24 pb-16 space-y-16 animate-fade-in relative z-10">
                    <div className="noise-bg"></div>
                    <div className="container max-w-4xl space-y-20">
                        
                        {/* Title header */}
                        <div className="border-b border-white/5 pb-8">
                            <span className="text-xs font-mono tracking-widest text-accent-green uppercase mb-2 block animate-pulse">
                                &bull; Recruiter Fast Mode Active
                            </span>
                            <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-none uppercase">
                                Aman Yadav
                            </h1>
                            <p className="text-gray-400 mt-2">
                                Product Engineer &bull; Real-time AI &bull; Full-Stack
                            </p>
                        </div>

                        {/* Flat statistical highlights */}
                        <Dashboard />

                        <BwithUFeature />

                        {/* Active work checklist */}
                        <CurrentlyBuilding />

                        {/* Flat Narrative bio */}
                        <About />

                        {/* Flat technical experience cards */}
                        <Experience />

                        {/* Core Skills categorized layout */}
                        <Skills />

                        {/* Projects Explorer */}
                        <Projects />

                        {/* Creative toggle */}
                        <CreativeGallery />

                        {/* Recommendations */}
                        <Testimonials />

                    </div>
                </main>
            ) : (
                /* Cinematic Developer Mode (Default layout) */
                <>
                    <CustomCursor />
                    <main className="bg-[#09090b] min-h-screen text-foreground relative z-10">
                        <div className="noise-bg"></div>
                        <Hero />
                        <BwithUFeature />
                        <WorkshopRoom />
                        <Journey3D />
                        <SkillsGalaxy />
                        <Projects />
                        <AdTechShowcase />
                        <ChromeStoreMock />
                        <CreativeGallery />
                        <Testimonials />
                    </main>
                </>
            )}

            <Footer />
        </>
    );
}
