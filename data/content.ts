export const profile = {
  name: "Aman Yadav",
  title: "Product Engineer · Real-time AI",
  tagline:
    "I build real-time AI products end to end, from the voice and the model to the face on screen. Most recently BwithU, an AI companion you video-call in the browser.",
  location: "Mumbai, India",
  relocation: "Open to relocating to Seattle",
  email: "amanry3000@gmail.com",
  linkedin: "https://www.linkedin.com/in/aman-yadav-9144021a3/",
  github: "https://github.com/AmanYadav007",
  site: "https://bwithu.live",
  app: "https://app.bwithu.live",
  resume: "/Aman-Yadav-Resume.pdf",
};

export const stats = [
  { value: "595+", label: "minutes of real calls", note: "Users in India, the US and Europe." },
  { value: "5.5 s → 3.8 s", label: "median reply time", note: "Measured on real calls, about 30% faster." },
  { value: "$0", label: "GPU for the face", note: "One ~$22/month server plus pay-per-use GPU voice." },
  { value: "$7,200+", label: "Cartesia Startups Grant", note: "Awarded to BwithU." },
];

export const howItWorks = [
  { step: "Mic", text: "Your voice streams to the server. Silence is skipped." },
  { step: "Speech", text: "Speech detection and speech-to-text turn it into words." },
  { step: "LLM", text: "A language model writes her reply, about 0.6 s median." },
  { step: "Voice", text: "The reply streams back as a real voice, sentence by sentence." },
  { step: "3D face", text: "Your own device draws the face, moving in sync." },
];

export const decisions = [
  {
    title: "The face runs on your device, not a GPU",
    text: "Most avatar products render video on a server GPU, one stream per user. BwithU sends tiny motion data and the browser draws a 3D Gaussian-splat head. More users do not mean more GPU bills for the face.",
  },
  {
    title: "Honest about the trade-off",
    text: "It is not photoreal video yet. That is the price of the bet, and the next frontier is a photoreal face test as GPU credits arrive.",
  },
  {
    title: "Next target: under 1 s end to end",
    text: "The best full-duplex systems answer in under a second. English already runs on NVIDIA PersonaPlex, which listens and talks at once. That is the path to close the gap.",
  },
];

export const bwithuHighlights = [
  "Built the whole call alone: mic, speech detection, speech-to-text, LLM, streamed voice and the 3D face, with interruptions and turn-taking.",
  "Full-duplex English voice in production on serverless GPUs, with warm-up and automatic fallback to a CPU voice. India-first, with Hindi/Hinglish.",
  "Built for real load: cap on simultaneous calls, daily free minutes, one-step rollback, Sentry-driven fixes, 600+ server and 450+ web tests.",
  "Private by design: no call audio stored, memory kept on the user's device.",
];

export type Job = {
  company: string;
  role: string;
  place?: string;
  period: string;
  bullets: string[];
};

export const experience: Job[] = [
  {
    company: "Spotter AI",
    role: "Software Engineer, Full-Stack",
    place: "Remote, US-based startup",
    period: "Jun 2025 – Present",
    bullets: [
      "Own the company website and Sentinel product site end to end (React, Next.js, Node/Express, Django, GCP): 1,200+ commits, the most on the repo.",
      "Shipped Stripe checkout with a free plan, real-time MC number validation against FMCSA, and the Sentinel driver app (registration with CDL upload, JWT auto-login, multi-company accounts).",
      "Built LeadLoom (Node.js): collects, validates and deduplicates leads from HubSpot, Meta and Instantly and routes them to Slack and Brevo, with retries.",
      "Lighthouse mobile 26–63 → 77–88 and desktop 73 → 98–99. Lead the customer support team and turn user problems into fixes.",
    ],
  },
  {
    company: "Blis",
    role: "JavaScript Support Engineer II",
    place: "Mumbai",
    period: "Mar 2025 – Jun 2025",
    bullets: [],
  },
  {
    company: "Accenture",
    role: "Web Developer, Adobe Experience Manager & Digital Production",
    place: "Mumbai",
    period: "Dec 2021 – Mar 2025",
    bullets: [
      "Built and maintained 40+ enterprise websites. Created a reusable framework adopted across 15 projects, cutting implementation effort by about 60% and production cost by about 50%.",
    ],
  },
  {
    company: "Merkle",
    role: "Consultant, Data Crawler / QA (Selenium)",
    place: "Mumbai",
    period: "Dec 2020 – Jul 2021",
    bullets: [],
  },
];

export const otherProjects = [
  {
    title: "QuickSideTool",
    stat: "300+ users",
    text: "A browser PDF and image toolkit that handles 500+ page files.",
    href: "https://quicksidetool.online",
    cta: "quicksidetool.online",
  },
  {
    title: "Image Resizer",
    stat: "300+ users",
    text: "A browser extension for resizing images.",
  },
  {
    title: "BwithU browser assistant",
    stat: "Earlier version",
    text: "Chrome side-panel extension and Electron app with real-time two-way voice (OpenAI and xAI Realtime APIs, interruptible replies), tab-aware actions with confirmation, and a serverless key proxy with quotas and rate limits.",
  },
];

export const skills = [
  {
    group: "Real-time & AI",
    items: ["WebSockets", "Web Audio", "WebGL / Three.js", "Full-duplex speech models", "ASR / TTS", "VAD", "LLM APIs (tool calling, structured outputs)", "Serverless GPUs (Modal)"],
  },
  {
    group: "Product engineering",
    items: ["TypeScript", "JavaScript", "Vue", "React", "Next.js", "Python", "Node.js", "Django REST", "Redis", "MySQL", "Docker", "GCP", "Cloudflare"],
  },
  {
    group: "Production",
    items: ["Rollouts and rollback", "Sentry", "PostHog", "Load testing", "Feature flags and kill switches", "Jest", "Vitest", "Playwright"],
  },
  {
    group: "AI-native tooling",
    items: ["Claude Code (custom agents, skills, MCP)", "Cursor", "GitHub Copilot"],
  },
];

export const education = "M.Sc. Computer Science (2020–2022) and B.Sc. Computer Science (2017–2020), University of Mumbai.";
