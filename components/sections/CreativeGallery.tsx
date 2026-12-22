'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';

interface GalleryItem {
    id: string;
    title: string;
    description: string;
    src: string;
}

const photographyList: GalleryItem[] = [
    {
        id: 'photo1',
        title: 'Alpine Peak Silence',
        description: 'Black & white minimalist mountain photography capturing high elevations above cloud cover.',
        src: '/images/gallery/photo1.png'
    },
    {
        id: 'photo2',
        title: 'Shibuya Reflections',
        description: 'Moody neon refractions and rainy night street photography in Tokyo.',
        src: '/images/gallery/photo2.png'
    }
];

const sketchesList: GalleryItem[] = [
    {
        id: 'sketch1',
        title: 'SaaS Dashboard Layout Mockup',
        description: 'Initial hand-drawn UI wireframe outlining stat cards, line charts, and activity feeds.',
        src: '/images/gallery/sketch1.png'
    },
    {
        id: 'sketch2',
        title: 'Dynamic Homepage Wireframe',
        description: 'Conceptual page layout sketching out sticky navigation bars and content columns.',
        src: '/images/gallery/sketch2.png'
    }
];

export const CreativeGallery: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'photography' | 'sketches'>('photography');

    const currentList = activeTab === 'photography' ? photographyList : sketchesList;

    return (
        <section id="gallery" className="py-32 bg-[#08080a] relative border-b border-white/5 overflow-hidden">
            <div className="noise-bg"></div>

            <div className="container relative z-10">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
                    <div>
                        <span className="text-xs font-mono tracking-widest text-purple-400 uppercase mb-2 block">
                            Creative Outlets
                        </span>
                        <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">
                            Photography & Sketches
                        </h2>
                        <p className="text-gray-400 max-w-xl">
                            A look into my creative processes. Exploring shadows and geometry through camera lenses and paper mockups.
                        </p>
                    </div>

                    {/* Toggle Selector tabs */}
                    <div className="flex bg-[#12141a] p-1 border border-white/5 rounded-xl self-start md:self-auto">
                        <button
                            onClick={() => setActiveTab('photography')}
                            className={`px-6 py-2.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-colors ${activeTab === 'photography' ? 'bg-purple-600 text-white' : 'text-gray-400 hover:text-white'}`}
                        >
                            Photography
                        </button>
                        <button
                            onClick={() => setActiveTab('sketches')}
                            className={`px-6 py-2.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-colors ${activeTab === 'sketches' ? 'bg-purple-600 text-white' : 'text-gray-400 hover:text-white'}`}
                        >
                            Sketches
                        </button>
                    </div>
                </div>

                {/* Tab grids */}
                <div className="min-h-[500px]">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeTab}
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -15 }}
                            transition={{ duration: 0.4 }}
                            className="grid grid-cols-1 md:grid-cols-2 gap-8"
                        >
                            {currentList.map((item) => (
                                <div
                                    key={item.id}
                                    className="group relative bg-[#12141a]/40 border border-white/5 rounded-3xl overflow-hidden shadow-2xl flex flex-col justify-between"
                                >
                                    {/* Responsive Image frame */}
                                    <div className="relative w-full aspect-square md:h-[450px] overflow-hidden">
                                        <Image
                                            src={item.src}
                                            alt={item.title}
                                            fill
                                            className="object-cover group-hover:scale-105 transition-transform duration-700"
                                            sizes="(max-width: 768px) 100vw, 50vw"
                                        />
                                    </div>

                                    {/* Text Info overlay/footer */}
                                    <div className="p-6 md:p-8 bg-[#12141a]/90 border-t border-white/5 backdrop-blur-md">
                                        <h3 className="text-xl font-bold text-white mb-2">
                                            {item.title}
                                        </h3>
                                        <p className="text-sm text-gray-400 leading-relaxed">
                                            {item.description}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </section>
    );
};
