'use client';

import React, { useState } from 'react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Section } from '@/components/ui/Section';
import { FaDownload, FaChevronDown, FaChevronUp, FaBriefcase, FaGraduationCap, FaAward } from 'react-icons/fa';

interface WorkHistory {
    company: string;
    role: string;
    period: string;
    category: 'saas' | 'adtech' | 'enterprise';
    bullets: string[];
}

const workExperience: WorkHistory[] = [
    {
        company: 'BwithU (bwithu.live)',
        role: 'Founder & Sole Engineer',
        period: 'Jun 2025 - Present',
        category: 'saas',
        bullets: [
            'AI companion you video-call in the browser: built the whole call end to end (mic, speech detection, speech-to-text, LLM, streamed voice, synced 3D face). 595+ minutes of real calls; users in India, the US and Europe.',
            'Cut reply time from 5.5 s to 3.8 s (median on real calls, about 30% faster).',
            'Face renders on the user\'s device: zero GPU for the face, one ~$22/month server. Native voices per language via the Cartesia Startups Grant ($7,200+).',
            'No call audio stored; memory kept on the user\'s device. 1,000+ tests. NVIDIA Inception member; Product Hunt launch 13 Jan 2027.'
        ]
    },
    {
        company: 'Spotter AI',
        role: 'Software Engineer, Full-Stack',
        period: 'Jun 2025 - Present',
        category: 'saas',
        bullets: [
            'Own the company website and Sentinel product site end to end: build, deploy, analytics and production support (React, Next.js, Node/Express, Django, GCP), 1,200+ commits.',
            'Shipped Stripe checkout with a free plan, real-time MC number validation against FMCSA, and the Sentinel driver app (Next.js, TypeScript, Django REST).',
            'Built LeadLoom (Node.js): a scheduled service that collects, validates and deduplicates leads from HubSpot, Meta and Instantly and routes them to Slack and Brevo.',
            'Lighthouse mobile 26-63 to 77-88, desktop 73 to 98-99; ran GCP deployments and lead customer support, turning user problems into fixes.'
        ]
    },
    {
        company: 'Blis',
        role: 'JavaScript Support Engineer II',
        period: 'Mar 2025 - Jun 2025',
        category: 'adtech',
        bullets: [
            'JavaScript support for AdTech integrations and rich media ad delivery.'
        ]
    },
    {
        company: 'Accenture',
        role: 'Web Developer, AEM & Digital Production',
        period: 'Dec 2021 - Mar 2025',
        category: 'enterprise',
        bullets: [
            'Built and maintained 40+ enterprise websites on Adobe Experience Manager.',
            'Created a reusable framework adopted across 15 projects, cutting implementation effort by about 60% and production cost by about 50%.'
        ]
    },
    {
        company: 'Merkle',
        role: 'Consultant, Data Crawler / QA (Selenium)',
        period: 'Dec 2020 - Jul 2021',
        category: 'enterprise',
        bullets: [
            'Data crawling and QA automation with Selenium.'
        ]
    },
];

export default function ResumePage() {
    const [filter, setFilter] = useState<'all' | 'saas' | 'adtech' | 'enterprise'>('all');
    const [expandedAccordion, setExpandedAccordion] = useState<string | null>(null);

    const filteredExperience = filter === 'all' 
        ? workExperience 
        : workExperience.filter(exp => exp.category === filter);

    const toggleAccordion = (id: string) => {
        setExpandedAccordion(expandedAccordion === id ? null : id);
    };

    return (
        <>
            <Header />
            <main className="bg-[#08080a] min-h-screen text-foreground pt-12">
                <div className="noise-bg"></div>

                <Section>
                    <div className="max-w-4xl mx-auto space-y-12 relative z-10">
                        
                        {/* Header Panel */}
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-white/5">
                            <div>
                                <span className="text-xs font-mono tracking-widest text-purple-400 uppercase mb-2 block">
                                    Interactive CV
                                </span>
                                <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-2">
                                    Aman Yadav
                                </h1>
                                <p className="text-gray-400">
                                    Product Engineer &bull; Real-time AI Avatars &amp; Voice &bull; Full-Stack (TypeScript, Python)
                                </p>
                            </div>
                            <a
                                href="/Aman-Yadav-Resume.pdf"
                                download
                                className="px-6 py-3 bg-purple-600 hover:bg-purple-500 text-white font-semibold rounded-xl text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors self-start md:self-auto"
                            >
                                <FaDownload className="w-3 h-3" /> Download Resume PDF
                            </a>
                        </div>

                        {/* Interactive Work Experience Filters */}
                        <div className="space-y-6">
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                                    <FaBriefcase className="text-purple-400 text-lg" /> Professional Experience
                                </h2>
                                
                                {/* Filter Pills */}
                                <div className="flex flex-wrap bg-[#12141a] p-1 border border-white/5 rounded-xl gap-1">
                                    {[
                                        { id: 'all', label: 'All' },
                                        { id: 'saas', label: 'SaaS & React' },
                                        { id: 'adtech', label: 'AdTech & GSAP' },
                                        { id: 'enterprise', label: 'Enterprise' }
                                    ].map((btn) => (
                                        <button
                                            key={btn.id}
                                            onClick={() => setFilter(btn.id as any)}
                                            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${filter === btn.id ? 'bg-purple-600 text-white' : 'text-gray-400 hover:text-white'}`}
                                        >
                                            {btn.label}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Job list */}
                            <div className="space-y-8">
                                {filteredExperience.map((job) => (
                                    <div 
                                        key={job.company} 
                                        className="bg-[#12141a]/40 border border-white/5 rounded-2xl p-6 md:p-8 space-y-4 hover:border-purple-500/10 transition-colors"
                                    >
                                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                                            <div>
                                                <h3 className="text-xl font-bold text-white">{job.role}</h3>
                                                <span className="text-sm text-purple-400 font-medium">{job.company}</span>
                                            </div>
                                            <span className="text-xs font-mono text-gray-500 bg-white/5 border border-white/5 px-2.5 py-1 rounded-full self-start sm:self-auto">
                                                {job.period}
                                            </span>
                                        </div>
                                        <ul className="space-y-2.5">
                                            {job.bullets.map((bullet, index) => (
                                                <li key={index} className="text-sm text-gray-400 leading-relaxed flex items-start">
                                                    <span className="text-purple-500 mr-2.5 mt-1 shrink-0">&bull;</span>
                                                    <span>{bullet}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Interactive Accordion for Education & Certifications */}
                        <div className="space-y-6">
                            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                                <FaGraduationCap className="text-purple-400 text-xl" /> Education & Credentials
                            </h2>

                            <div className="space-y-4">
                                {/* Education */}
                                <div className="border border-white/5 bg-[#12141a]/20 rounded-2xl overflow-hidden">
                                    <button
                                        onClick={() => toggleAccordion('education')}
                                        className="w-full p-6 flex items-center justify-between text-left text-white hover:bg-white/5 transition-colors"
                                    >
                                        <span className="font-semibold text-base flex items-center gap-3">
                                            🎓 University Education
                                        </span>
                                        {expandedAccordion === 'education' ? <FaChevronUp className="w-3 h-3 text-gray-500" /> : <FaChevronDown className="w-3 h-3 text-gray-500" />}
                                    </button>

                                    {expandedAccordion === 'education' && (
                                        <div className="p-6 pt-0 border-t border-white/5 text-sm text-gray-400 space-y-4">
                                            <div>
                                                <h4 className="text-white font-bold text-base">M.Sc. Computer Science (2020 - 2022)</h4>
                                                <h4 className="text-white font-bold text-base mt-3">B.Sc. Computer Science (2017 - 2020)</h4>
                                                <p className="text-xs mt-2 text-gray-500">University of Mumbai</p>
                                            </div>
                                        </div>
                                    )}
                                </div>

                                {/* Certifications */}
                                <div className="border border-white/5 bg-[#12141a]/20 rounded-2xl overflow-hidden">
                                    <button
                                        onClick={() => toggleAccordion('certifications')}
                                        className="w-full p-6 flex items-center justify-between text-left text-white hover:bg-white/5 transition-colors"
                                    >
                                        <span className="font-semibold text-base flex items-center gap-3">
                                            <FaAward className="text-yellow-500/80" /> Recognition
                                        </span>
                                        {expandedAccordion === 'certifications' ? <FaChevronUp className="w-3 h-3 text-gray-500" /> : <FaChevronDown className="w-3 h-3 text-gray-500" />}
                                    </button>

                                    {expandedAccordion === 'certifications' && (
                                        <div className="p-6 pt-0 border-t border-white/5 text-sm text-gray-400 space-y-4">
                                            <ul className="space-y-3 list-disc pl-5">
                                                <li><strong>NVIDIA Inception</strong> member (BwithU).</li>
                                                <li><strong>Cartesia Startups Grant</strong> (worth $7,200+) for native voices in American English, Hindi and Mexican Spanish.</li>
                                                <li><strong>Product Hunt launch</strong> scheduled for 13 Jan 2027.</li>
                                            </ul>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>

                    </div>
                </Section>
            </main>
            <Footer />
        </>
    );
}
