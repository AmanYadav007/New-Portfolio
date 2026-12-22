export const profile = {
  name: "Aman Yadav",
  title: "Product Engineer",
  tagline:
    "I build things people use, from enterprise websites to AI products. I start with the problem, not the code, and I like owning what I ship.",
  location: "Mumbai, India",
  relocation: "Open to relocating",
  email: "amanry3000@gmail.com",
  linkedin: "https://www.linkedin.com/in/aman-yadav-9144021a3/",
  github: "https://github.com/AmanYadav007",
  instagram: "https://www.instagram.com/i_m.aman.yadav/",
  bwithuEmail: "aman.y@bwithu.live",
  site: "https://bwithu.live",
  app: "https://app.bwithu.live",
  resume: "/Aman-Yadav-Resume.pdf",
};

export const stats = [
  { value: "595+", label: "minutes of real calls", note: "Users in India, the US and Europe." },
  { value: "5.5 s → 3.8 s", label: "median reply time", note: "Measured on real calls, about 30% faster." },
  { value: "$0", label: "GPU for the face", note: "One ~$22/month server plus pay-per-use GPU voice." },
  { value: "$17,200+", label: "in startup credits", note: "AWS Activate $10,000 and Cartesia Startups Grant $7,200+." },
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
  },
  {
    title: "Image Resizer",
    stat: "300+ users",
    text: "A Chrome extension for resizing, optimizing and converting images, processed on your device.",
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

export const story = [
  "I'm Aman, a product engineer from Mumbai. I studied computer science at the University of Mumbai (B.Sc. 2017–2020, M.Sc. 2020–2022) and have been shipping production web code since 2020.",
  "It started at Merkle, writing data crawlers and QA automation in Selenium. At Accenture I spent more than three years building 40+ enterprise websites, and a reusable framework that ended up in 15 projects and cut the effort by about 60%. After a short stint at Blis as a JavaScript support engineer, I joined Spotter AI as a full-stack engineer, where I own the company website and the Sentinel product site end to end.",
  "Alongside the job I started BwithU, an AI companion you video-call in the browser, and built the whole thing myself. It taught me a lot about real-time systems, cost and product judgment.",
];

export const drives = [
  { title: "What drives me", text: "I don't start with code. I start with the problem: messy requirements, real users, real constraints. I believe good software starts with empathy and ends with clarity." },
  { title: "How I work", text: "AI-native. I set the approach, check the work and own what ships. I use Claude Code with custom agents, skills and MCP every day, and I stay close to users, including leading customer support at Spotter AI." },
  { title: "What's next", text: "I want to build real-time AI products at an AI lab, where models are designed for it from the ground up. I'm based in Mumbai and open to relocating." },
];

export const journey = [
  { label: "Merkle", period: "2020–21" },
  { label: "Accenture", period: "2021–25" },
  { label: "Blis", period: "2025" },
  { label: "Spotter AI", period: "2025–now" },
  { label: "BwithU (founder)", period: "2025–now" },
];

export const beyondCode = [
  { title: "Photography", text: "Composition teaches me balance in UI." },
  { title: "Video", text: "I make videos and think in visual stories." },
  { title: "Sketching", text: "I sketch ideas in a notebook before I code them." },
  { title: "Psychology", text: "Psychology-inspired thinking shapes how I design products." },
  { title: "Space", text: "I'm endlessly curious about space." },
  { title: "Gaming", text: "Games taught me systems thinking and feedback loops." },
];

export type Project = {
  title: string;
  kind: string;
  text: string;
  metrics?: string[];
  href?: string;
  cta?: string;
  links?: { label: string; href: string }[];
  featured?: boolean;
};

export const projects: Project[] = [
  {
    title: "BwithU",
    kind: "Founder project",
    text: "An AI companion you video-call in the browser: a live 3D face and a real voice, in English, Hindi/Hinglish or Spanish. Built and run alone, live with real users. NVIDIA Inception member, launching on Product Hunt on 13 Jan 2027.",
    metrics: ["595+ minutes of real calls", "Reply time 5.5 s → 3.8 s", "$17,200+ in credits: AWS Activate + Cartesia"],
    href: "/work/bwithu",
    cta: "Read the case study",
    featured: true,
  },
  {
    title: "QuickSideTool",
    kind: "Side project",
    text: "A browser PDF and image toolkit that handles 500+ page files.",
    metrics: ["300+ users"],
    links: [
      { label: "Website", href: "https://www.ilovetools.website/" },
      { label: "Chrome Web Store", href: "https://chromewebstore.google.com/detail/quick-side-tool/ednlokciemgblchidkhbhhndphgjkoip" },
    ],
  },
  {
    title: "Image Resizer",
    kind: "Side project",
    text: "A compact Chrome extension for resizing, optimizing and converting images, processed on your device.",
    metrics: ["300+ users"],
    links: [
      { label: "Chrome Web Store", href: "https://chromewebstore.google.com/detail/image-resizer-resize-opti/bmooadknflpjeaagpaaclbcgdpgglagn" },
    ],
  },
];

export const leadership = [
  { title: "Product strategy & roadmap", proof: "Founder of BwithU, solo, end to end." },
  { title: "Shipping & launch", proof: "A live product with real users, and a Product Hunt launch on 13 Jan 2027." },
  { title: "Partnerships & grants", proof: "NVIDIA Inception member; won AWS Activate ($10,000) and the Cartesia Startups Grant ($7,200+)." },
  { title: "Leading people", proof: "Lead the customer support team and email marketing support at Spotter AI." },
  { title: "Running an AI-agent team", proof: "Direct coding and marketing agents and review their work." },
  { title: "Budget & cost ownership", proof: "BwithU runs on a ~$22/month server, with zero GPU for the face." },
  { title: "Building in public", proof: "Share the BwithU journey on LinkedIn; my top post reached 5,938 impressions." },
];
