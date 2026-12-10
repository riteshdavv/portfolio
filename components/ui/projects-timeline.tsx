"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Package, Volleyball, Zap, Github, Brain, Image, Database, KeyRound, Gamepad2, Mic, Code2, Cpu, Radio, AudioLines, Layers } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import VideoPlayer from "@/components/ui/video-player";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { Instrument_Serif } from "next/font/google";
import {
    SiRust,
    SiTauri,
    SiOllama,
    SiNextdotjs,
    SiReact,
    SiDocker,
    SiTypescript,
    SiTailwindcss,
    SiGooglechrome,
    SiFramer,
    SiPrisma,
    SiPostgresql,
    SiOpenai,
    SiElectron,
    SiNodedotjs,
    SiPython,
    SiFigma,
    SiVercel,
    SiShadcnui,
    SiHuggingface,
    SiNestjs,
    SiRedis,
    SiSocketdotio,
    SiVitest,
    SiThreedotjs,
    SiGooglegemini,
    SiSupabase,
    SiWebrtc
} from "react-icons/si";

import { TbApi } from "react-icons/tb";

const instrument = Instrument_Serif({
    subsets: ['latin'],
    variable: '--font-instrument-serif',
    weight: ['400'],
    style: ['normal', 'italic']
})

// Technology type definition
export type Technology = {
    name: string;
    icon: React.ComponentType<{ className?: string }>;
};

// Predefined technologies map
const TECHNOLOGIES: Record<string, Technology> = {
    rust: { name: "RUST", icon: SiRust },
    tauri: { name: "TAURI", icon: SiTauri },
    ollama: { name: "OLLAMA", icon: SiOllama },
    docker: { name: "DOCKER", icon: SiDocker },
    nextjs: { name: "NEXT.JS", icon: SiNextdotjs },
    react: { name: "REACT", icon: SiReact },
    typescript: { name: "TYPESCRIPT", icon: SiTypescript },
    tailwind: { name: "TAILWIND CSS", icon: SiTailwindcss },
    api: { name: "OS LEVEL API", icon: TbApi },
    chrome: { name: "CHROME EXTENSION", icon: SiGooglechrome },
    framer: { name: "MOTION.DEV", icon: SiFramer },
    prisma: { name: "PRISMA", icon: SiPrisma },
    postgres: { name: "POSTGRESQL", icon: SiPostgresql },
    openai: { name: "OPENAI", icon: SiOpenai },
    electron: { name: "ELECTRON", icon: SiElectron },
    nodejs: { name: "NODE.JS", icon: SiNodedotjs },
    python: { name: "PYTHON", icon: SiPython },
    figma: { name: "FIGMA", icon: SiFigma },
    vercel: { name: "VERCEL", icon: SiVercel },
    shadcn: { name: "SHADCN/UI", icon: SiShadcnui },
    huggingface: { name: "HUGGINGFACE", icon: SiHuggingface },
    image: { name: "IMGFLIP - MEME GENERATION API", icon: Image },
    indexeddb: { name: "INDEXEDDB (DEXIE.JS)", icon: Database },
    slack_oauth: { name: "SLACK OAUTH 2.0", icon: KeyRound },
    nestjs: { name: "NESTJS", icon: SiNestjs },
    redis: { name: "REDIS", icon: SiRedis },
    bullmq: { name: "BULLMQ", icon: Layers },
    socketio: { name: "SOCKET.IO", icon: SiSocketdotio },
    vitest: { name: "VITEST", icon: SiVitest },
    gemini: { name: "GEMINI API", icon: SiGooglegemini },
    threejs: { name: "THREE.JS / R3F", icon: SiThreedotjs },
    monaco: { name: "MONACO EDITOR", icon: Code2 },
    livekit: { name: "LIVEKIT (WEBRTC)", icon: SiWebrtc },
    deepgram: { name: "DEEPGRAM", icon: AudioLines },
    silero: { name: "SILERO VAD", icon: Mic },
    groq: { name: "GROQ", icon: Cpu },
    openrouter: { name: "OPENROUTER", icon: TbApi },
    vapi: { name: "VAPI", icon: Radio },
    supabase: { name: "SUPABASE", icon: SiSupabase },
};

export type ProjectEntry = {
    icon: any;
    title: string;
    subtitle: string;
    description: string;
    items?: string[];
    image?: string;
    video?: string;
    videoPoster?: string;
    technologies?: string[]; // Array of technology keys
    projectUrl?: string;
    githubUrl?: string;
};

export interface ProjectProps {
    title?: string;
    description?: string;
    entries?: ProjectEntry[];
    className?: string;
}

export const defaultEntries: ProjectEntry[] = [
    {
        icon: Gamepad2,
        title: "Zekko - Gamified 3D Debugging Arena",
        subtitle: "Multiplayer 3D Arena • Featured",
        description:
            "A multiplayer web game where players compete to fix bugs in real code inside a 3D spacecraft arena, featuring an in-browser Monaco editor, leaderboards, and a 4-tier AI debugging assistant.",
        items: [
            "Real-time 1v1 ranked duels (Elo ratings, replays), co-op debugging, and tournaments via Socket.IO and JWT auth",
            "GitHub repo imports with automated secret scanning for community debugging challenges",
            "Secure BullMQ + Redis auto-grader running untrusted submissions against Vitest in isolated Docker workers",
            "4-tier AI debugging assistant powered by Gemini and OpenAI APIs inside a React Three Fiber 3D cockpit",
        ],
        image: undefined,
        technologies: ["typescript", "nestjs", "postgres", "prisma", "redis", "bullmq", "socketio", "docker", "vitest", "gemini", "openai", "nextjs", "react", "threejs", "monaco"],
        projectUrl: "https://zekko.vercel.app",
        githubUrl: "https://github.com/riteshdavv/zekko-game",
    },
    {
        icon: Mic,
        title: "Voice-Enabled AI Recruitment System",
        subtitle: "AI Voice Platform • Featured",
        description:
            "A hiring platform where recruiters create AI-run voice interviews and candidates take them in the browser, with dedicated recruiter, candidate, and admin portals plus automated email invites.",
        items: [
            "Real-time AI interviewer built with Python, LiveKit (WebRTC), Deepgram (STT/TTS), and Groq",
            "Adaptive follow-up questions with natural interruption handling via Silero VAD and Vapi/OpenRouter fallbacks",
            "Automated PDF resume parsing (unpdf + LLM) and tailored interview question generation",
            "Structured JSON candidate scoring, CSV report exports, and automated hiring decision emails (Nodemailer)",
        ],
        image: undefined,
        technologies: ["python", "livekit", "deepgram", "silero", "groq", "openrouter", "vapi", "supabase", "postgres", "nextjs", "react", "tailwind"],
        projectUrl: "https://recruit-ai-system.vercel.app",
        githubUrl: "https://github.com/riteshdavv/ai-recruitment-system",
    },
    {
        icon: Package,
        title: "Slack Memory - Chrome Extension",
        subtitle: "Completed • Feb 2026",
        description:
            "A Manifest V3 Chrome extension that enables instant search and offline access across Slack workspace files, with OAuth authentication and local-first data architecture.",
        items: [
            "Reduced file search time by 95% with Manifest V3 Chrome extension",
            "OAuth 2.0 + chrome.identity for concurrent multi-workspace authentication",
            "Async file sync via Slack REST API with batched requests, syncing 500+ files in <60s",
            "Local-first IndexedDB architecture with <100ms search latency and offline access",
        ],
        video: "/slackmemory-demo.mp4",
        videoPoster: "/slackmemory-poster.jpg",
        technologies: ["chrome", "react", "typescript", "indexeddb", "slack_oauth", "tailwind"],
        projectUrl: "https://riteshsingh.vercel.app/slackmemory",
        githubUrl: "https://github.com/riteshdavv/slackmemory",
    },
];

// Technology badge component
function TechBadge({ techKey }: { techKey: string }) {
    const tech = TECHNOLOGIES[techKey];
    if (!tech) return null;

    const IconComponent = tech.icon;
    return (
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-md border border-gray-700 bg-gray-900/50 text-xs font-medium text-gray-300 hover:border-gray-600 transition-colors">
            <IconComponent className="h-3.5 w-3.5" />
            <span>{tech.name}</span>
        </div>
    );
}

// Fallback visual card when a project has no video or image
function ProjectPreviewCard({ entry, className }: { entry: ProjectEntry; className?: string }) {
    const Icon = entry.icon;
    return (
        <div
            className={cn(
                "relative flex h-full w-full flex-col justify-between overflow-hidden rounded-xl border border-[#bd925d]/30 bg-gradient-to-br from-neutral-950 via-neutral-900 to-[#1a140d] p-8 shadow-lg",
                className
            )}
        >
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#bd925d]/10 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-[#ffcfa5]/10 blur-3xl" />

            <div className="relative z-10 flex items-center justify-between">
                <span className="flex items-center justify-center rounded-xl border border-[#bd925d]/50 bg-[#bd925d]/10 p-3">
                    <Icon size={28} color="#ffcfa5" />
                </span>
                {entry.projectUrl && (
                    <Link
                        href={entry.projectUrl}
                        target="_blank"
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#bd925d]/40 bg-neutral-900/80 px-3.5 py-1.5 text-xs font-medium text-[#ffcfa5] transition-colors hover:border-[#ffcfa5]"
                    >
                        <span>{entry.projectUrl.replace(/^https?:\/\//, "")}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                )}
            </div>

            <div className="relative z-10 my-auto py-8 space-y-3">
                <p className="text-xs font-medium uppercase tracking-widest text-[#bd925d]">
                    {entry.subtitle}
                </p>
                <h3 className={cn("text-3xl md:text-4xl font-bold tracking-tight text-[#ffcfa5]", instrument.className)}>
                    {entry.title}
                </h3>
                <p className="text-sm text-neutral-300/90 leading-relaxed max-w-lg">
                    {entry.description}
                </p>
            </div>

            {entry.technologies && entry.technologies.length > 0 && (
                <div className="relative z-10 flex flex-wrap gap-2">
                    {entry.technologies.slice(0, 6).map((techKey, i) => (
                        <TechBadge key={i} techKey={techKey} />
                    ))}
                    {entry.technologies.length > 6 && (
                        <span className="flex items-center px-2.5 py-1 rounded-md border border-gray-700/70 bg-gray-900/50 text-xs font-medium text-gray-400">
                            +{entry.technologies.length - 6} more
                        </span>
                    )}
                </div>
            )}
        </div>
    );
}

// Content panel component for the active entry
function ContentPanel({ entry }: { entry: ProjectEntry }) {
    const Icon = entry.icon;
    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="space-y-3">
                <div className="flex items-center gap-3">
                    <span className="flex items-center justify-center rounded-lg border-2 border-[#bd925d] p-[6px]">
                        <Icon size={28} color="#bd925d" />
                    </span>
                    <h2 className={cn("text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-[#ffcfa5]", instrument.className)}>
                        {entry.title}
                    </h2>
                </div>

                <p className="text-xs font-medium text-[#bd925d] uppercase tracking-wider">
                    {entry.subtitle}
                </p>

                <p className="text-base text-muted-foreground leading-relaxed">
                    {entry.description}
                </p>
            </div>

            {/* Bullet Points */}
            {entry.items && entry.items.length > 0 && (
                <ul className="space-y-3">
                    {entry.items.map((item, i) => (
                        <motion.li
                            key={i}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.1 + i * 0.05, duration: 0.3 }}
                            className="flex items-start gap-2 text-sm text-muted-foreground/90"
                        >
                            <span className="mt-[2.5px] flex h-4 w-4 shrink-0 items-center justify-center text-[#ffcfa5]">
                                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" />
                                </svg>
                            </span>
                            <span>{item}</span>
                        </motion.li>
                    ))}
                </ul>
            )}

            {/* Technology Badges */}
            {entry.technologies && entry.technologies.length > 0 && (
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.3 }}
                    className="flex flex-wrap gap-2"
                >
                    {entry.technologies.map((techKey, i) => (
                        <TechBadge key={i} techKey={techKey} />
                    ))}
                </motion.div>
            )}

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap justify-center gap-1 md:justify-start md:gap-3">
                {entry.projectUrl && (
                    <Button asChild size="sm" className="md:h-10 md:px-6 md:has-[>svg]:px-4 md:gap-2">
                        <Link href={entry.projectUrl} target="_blank">View {entry.title.split(' - ')[0]}</Link>
                    </Button>
                )}
                {entry.githubUrl && (
                    <Button
                        asChild
                        size="sm"
                        variant="secondary"
                        className="border border-border bg-transparent md:h-10 md:px-6 md:has-[>svg]:px-4 md:gap-2"
                    >
                        <Link href={entry.githubUrl} target="_blank"><Github className="scale-110 dark:text-white" />GitHub Repository</Link>
                    </Button>
                )}
            </div>
        </div>
    );
}

export default function ProjectTimeline({
    title = "Curated Projects.",
    description = "Featured Applications",
    entries = defaultEntries,
}: ProjectProps) {
    const [activeIndex, setActiveIndex] = useState(0);
    const imageRefs = useRef<(HTMLDivElement | null)[]>([]);

    // Set up a single IntersectionObserver with better threshold detection
    useEffect(() => {
        // Store visibility ratios for each element
        const visibilityMap = new Map<number, number>();

        const observer = new IntersectionObserver(
            (observerEntries) => {
                // Update visibility ratios for each entry
                observerEntries.forEach((entry) => {
                    const index = imageRefs.current.findIndex((ref) => ref === entry.target);
                    if (index !== -1) {
                        visibilityMap.set(index, entry.intersectionRatio);
                    }
                });

                // Find the most visible element
                let maxRatio = 0;
                let mostVisibleIndex = 0;

                visibilityMap.forEach((ratio, index) => {
                    if (ratio > maxRatio) {
                        maxRatio = ratio;
                        mostVisibleIndex = index;
                    }
                });

                // Only update if we have a clearly visible element
                if (maxRatio > 0.1) {
                    setActiveIndex(mostVisibleIndex);
                }
            },
            {
                // Use multiple thresholds for smoother detection
                threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1],
                // Observe the center portion of the viewport
                rootMargin: "-20% 0px -20% 0px",
            }
        );

        // Observe all image refs
        imageRefs.current.forEach((ref) => {
            if (ref) observer.observe(ref);
        });

        return () => {
            observer.disconnect();
        };
    }, [entries.length]);

    return (
        <section className="py-20 md:py-32">
            <div className="container mx-auto px-4 md:px-6">
                {/* Header */}
                <div className="mx-auto max-w-3xl text-center mb-8 md:mb-12">
                    <p className="mb-2 font-medium tracking-widest text-xs text-muted-foreground uppercase">
                        {description}
                    </p>
                    <h1 className={cn("mb-4 text-5xl font-bold tracking-tight md:text-6xl italic", instrument.className)}>
                        {title}
                    </h1>
                </div>

                {/* Two-column layout */}
                <div className="flex flex-col lg:mx-6 md:grid md:grid-cols-7 gap-8 md:gap-7 lg:gap-14">
                    {/* Left Column - Images (Scrollable) */}
                    <div className="hidden md:flex flex-col w-full md:col-span-4">
                        {entries.map((entry, index) => (
                            <div
                                key={index}
                                ref={(el) => {
                                    imageRefs.current[index] = el;
                                }}
                                className="min-h-[85vh] flex items-start py-12"
                            >
                                <div
                                    className={`relative w-full overflow-hidden rounded-xl ${entry.video ? "h-auto" : entry.image ? "h-[70vh] bg-amber-200" : "h-[70vh] bg-neutral-950"} will-change-[transform,opacity] ${activeIndex === index
                                        ? "opacity-100 scale-100"
                                        : "opacity-40 scale-95"
                                        }`}
                                    style={{
                                        transition: 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.5s ease-out',
                                    }}
                                >
                                    {entry.video ? (
                                        <div className="w-full overflow-hidden rounded-xl shadow-lg border border-white/20">
                                            <VideoPlayer src={entry.video} poster={entry.videoPoster} />
                                        </div>
                                    ) : entry.image ? (
                                        <div className="absolute inset-0 w-full h-full overflow-hidden rounded-xl shadow-lg border border-white/20 bg-background/5">
                                            <img
                                                src={entry.image}
                                                alt={`${entry.title} visual`}
                                                className="w-full h-full object-cover"
                                                loading="lazy"
                                            />
                                        </div>
                                    ) : (
                                        <ProjectPreviewCard entry={entry} />
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Right Column - Content (Sticky) */}
                    <div className="hidden md:flex md:col-span-3 sticky top-24 h-[calc(100vh-8rem)] items-center">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeIndex}
                                initial={{ opacity: 0, y: 15 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -15 }}
                                transition={{
                                    duration: 0.3,
                                    ease: [0.16, 1, 0.3, 1],
                                }}
                                className="w-full will-change-[transform,opacity]"
                            >
                                <ContentPanel entry={entries[activeIndex]} />
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>

                {/* Mobile: Show content below each image */}
                <div className="md:hidden space-y-16 mt-8">
                    {entries.map((entry, index) => (
                        <div key={index} className="space-y-8">
                            <div className="relative w-full overflow-hidden">
                                {entry.video ? (
                                    <div className="relative w-full overflow-hidden rounded-lg shadow-lg border border-white/20 bg-background/5">
                                        <VideoPlayer src={entry.video} poster={entry.videoPoster} />
                                    </div>
                                ) : entry.image ? (
                                    <div className="relative w-full overflow-hidden rounded-lg shadow-lg border border-white/20 bg-background/5">
                                        <img
                                            src={entry.image}
                                            alt={`${entry.title} visual`}
                                            className="h-auto w-full object-cover"
                                            loading="lazy"
                                        />
                                    </div>
                                ) : (
                                    <ProjectPreviewCard entry={entry} className="min-h-[300px]" />
                                )}
                            </div>
                            <ContentPanel entry={entry} />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
