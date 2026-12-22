import React from 'react';
import Image from 'next/image';
import { FaExternalLinkAlt } from 'react-icons/fa';

// Note: globals.css has an unlayered `* { margin:0; padding:0 }` that beats Tailwind's
// padding/margin utilities, so spacing here is set with inline styles.
const stats = [
    { value: '595+', label: 'minutes of real calls' },
    { value: '5.5s \u2192 3.8s', label: 'median reply time (~30% faster)' },
    { value: 'Zero GPU', label: 'for the face, runs on a ~$22/mo server' },
    { value: '$7,200+', label: 'Cartesia Startups Grant for native voices' },
];

const btnBase: React.CSSProperties = {
    padding: '14px 28px',
    borderRadius: 12,
    display: 'inline-flex',
    alignItems: 'center',
    gap: 8,
};

export const BwithUFeature: React.FC = () => (
    <section
        id="bwithu"
        className="bg-[#08080a] relative border-b border-white/5"
        style={{ padding: '144px 0 112px' }}
    >
        <div className="container relative z-10 grid lg:grid-cols-2 items-center" style={{ gap: 56 }}>
            <div>
                <span className="text-xs font-mono tracking-widest text-emerald-400 uppercase block" style={{ marginBottom: 16 }}>
                    &bull; Currently building &middot; Founder &amp; sole engineer
                </span>
                <h2 className="text-5xl md:text-6xl font-bold tracking-tight text-white" style={{ marginBottom: 20 }}>BwithU</h2>
                <p className="text-lg text-gray-300 max-w-xl" style={{ marginBottom: 36, lineHeight: 1.6 }}>
                    An AI companion you video-call in the browser: a live 3D face and a real voice, in English,
                    Hindi/Hinglish and Spanish. I built the whole call end to end. Live with users in India, the US and Europe.
                </p>
                <div className="grid grid-cols-2" style={{ gap: 16, marginBottom: 36 }}>
                    {stats.map((s) => (
                        <div key={s.label} className="bg-[#12141a]/60 border border-white/10 rounded-2xl" style={{ padding: '20px 22px' }}>
                            <div className="text-2xl md:text-3xl font-extrabold text-white">{s.value}</div>
                            <div className="text-xs text-gray-400 leading-snug" style={{ marginTop: 6 }}>{s.label}</div>
                        </div>
                    ))}
                </div>
                <div className="flex flex-wrap" style={{ gap: 12 }}>
                    <a href="https://bwithu.live" target="_blank" rel="noopener noreferrer"
                        className="bg-[#f4f4f5] text-black font-mono text-xs uppercase tracking-wider font-bold hover:bg-white transition-all"
                        style={btnBase}>
                        bwithu.live <FaExternalLinkAlt className="w-3 h-3" />
                    </a>
                    <a href="https://app.bwithu.live" target="_blank" rel="noopener noreferrer"
                        className="bg-white/5 hover:bg-white/10 text-white font-mono text-xs uppercase tracking-wider font-bold border border-white/10 transition-all"
                        style={btnBase}>
                        Try a call <FaExternalLinkAlt className="w-3 h-3" />
                    </a>
                </div>
            </div>
            <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
                <Image src="/images/bwithu/site-home-1270x760.png" alt="BwithU: video call with Aiko, an AI companion" width={1270} height={760} className="w-full h-auto block" />
            </div>
        </div>
    </section>
);
