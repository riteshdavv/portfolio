"use client";

import { useEffect, useLayoutEffect, useRef, useState, type ComponentType } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  AudioLines,
  Award,
  CheckCircle2,
  Code2,
  Cpu,
  Database,
  FileSpreadsheet,
  FileText,
  Github,
  GraduationCap,
  KeyRound,
  Layers,
  Mail,
  Mic,
  Radio,
  RefreshCw,
  Search,
  ShieldCheck,
  Sparkles,
  Swords,
  Terminal,
  Trophy,
  Users,
} from "lucide-react";
import {
  SiDocker,
  SiDrupal,
  SiGooglechrome,
  SiNextdotjs,
  SiNestjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiRedis,
  SiSocketdotio,
  SiSupabase,
  SiTailwindcss,
  SiThreedotjs,
  SiTypescript,
} from "react-icons/si";
import styles from "./ProjectsScrapbook.module.css";
import VintagePhotoNotes from "./VintagePhotoNotes";

type ProjectKey = "zekko" | "recruit" | "slack" | "credentials";

interface HighlightItem {
  tag: string;
  tabLabel?: string;
  text: string;
}

const TECH_ICONS: Record<string, ComponentType<{ size?: number; className?: string }>> = {
  TypeScript: SiTypescript,
  "Next.js 15": SiNextdotjs,
  "Next.js": SiNextdotjs,
  "Three.js / R3F": SiThreedotjs,
  NestJS: SiNestjs,
  PostgreSQL: SiPostgresql,
  "Redis + BullMQ": SiRedis,
  "Socket.IO": SiSocketdotio,
  Docker: SiDocker,
  Python: SiPython,
  "LiveKit WebRTC": Radio,
  "Deepgram STT/TTS": AudioLines,
  "Silero VAD": Mic,
  Groq: Cpu,
  OpenRouter: Sparkles,
  Supabase: SiSupabase,
  React: SiReact,
  "Chrome MV3": SiGooglechrome,
  "Slack OAuth 2.0": KeyRound,
  "REST API": Layers,
  "IndexedDB (Dexie.js)": Database,
  "Tailwind CSS": SiTailwindcss,
  "IET DAVV '27": GraduationCap,
  "GSoC 2025": Award,
  "Drupal Association": SiDrupal,
  "Invento 3rd Place": Trophy,
  "SIH Team Lead": Users,
};

function TechIcon({ name }: { name: string }) {
  const Icon = TECH_ICONS[name] ?? Code2;
  return <Icon size={12} />;
}

interface ScrapbookProject {
  key: ProjectKey;
  number: string;
  eyebrow: string;
  timeline: string;
  title: string;
  description: string;
  image?: string;
  diagramType?: "zekko" | "recruit" | "credentials";
  imageBadge: string;
  highlights: HighlightItem[];
  stack: string[];
  liveUrl: string;
  liveLabel: string;
  githubUrl: string;
  githubLabel?: string;
  cardClass: string;
}

const PROJECTS: ScrapbookProject[] = [
  {
    key: "zekko",
    number: "01",
    eyebrow: "3D MULTIPLAYER ARENA · AUTO-GRADER",
    timeline: "Next.js 15 · NestJS · BullMQ",
    title: "Zekko",
    description:
      "Gamified 3D competitive debugging and coding arena where players fix real bugs inside a 3D spacecraft with Monaco Editor, Elo duels, and a 4-tier AI debugging assistant.",
    image: "/zekko.jpg",
    diagramType: "zekko",
    imageBadge: "1v1 Elo Duels · BullMQ Isolated Worker",
    highlights: [
      {
        tag: "MULTIPLAYER DUELS",
        text: "Real-time 1v1 ranked duels (Elo ratings, replays), co-op debugging, and tournaments via Socket.IO & JWT.",
      },
      {
        tag: "ISOLATED AUTO-GRADER",
        text: "BullMQ + Redis queue runs untrusted code against Vitest in sanitized workers containerized with Docker Compose.",
      },
      {
        tag: "GITHUB + 4-TIER AI",
        text: "GitHub repo imports with automated secret scanning and a 4-tier Gemini/OpenAI debugging assistant.",
      },
    ],
    stack: [
      "TypeScript",
      "Next.js 15",
      "Three.js / R3F",
      "NestJS",
      "PostgreSQL",
      "Redis + BullMQ",
      "Socket.IO",
      "Docker",
    ],
    liveUrl: "https://zekko.vercel.app",
    liveLabel: "Live Arena",
    githubUrl: "https://github.com/riteshdavv/zekko-game",
    cardClass: styles.scrapCardSlack,
  },
  {
    key: "recruit",
    number: "02",
    eyebrow: "VOICE AI · WEBRTC AGENTS",
    timeline: "Python · LiveKit · Deepgram",
    title: "Recruit AI",
    description:
      "Hiring platform where recruiters create AI-run voice interviews and candidates take them in-browser, with recruiter, candidate, and admin portals plus automated email decisions.",
    image: "/recruitai.png",
    diagramType: "recruit",
    imageBadge: "LiveKit WebRTC · Silero VAD · Groq",
    highlights: [
      {
        tag: "REAL-TIME VOICE AGENT",
        text: "Speaks with candidates via Python, LiveKit/WebRTC, Deepgram, and Groq; handles interruptions with Silero VAD.",
      },
      {
        tag: "RESUME SCREENING",
        text: "Parses PDF resumes (unpdf + LLM), generates interview questions, and scores with structured JSON output.",
      },
      {
        tag: "PORTALS + EXPORTS",
        text: "Separate recruiter, candidate, and admin portals with automated Nodemailer invites and CSV exports.",
      },
    ],
    stack: [
      "Python",
      "LiveKit WebRTC",
      "Deepgram STT/TTS",
      "Silero VAD",
      "Groq",
      "OpenRouter",
      "Supabase",
      "Next.js",
    ],
    liveUrl: "https://recruit-ai-system.vercel.app",
    liveLabel: "Live Platform",
    githubUrl: "https://github.com/riteshdavv/ai-recruitment-system",
    cardClass: styles.scrapCardElysium,
  },
  {
    key: "slack",
    number: "03",
    eyebrow: "CHROME EXTENSION · LOCAL-FIRST",
    timeline: "Manifest V3 · IndexedDB",
    title: "Slack Memory",
    description:
      "A Manifest V3 Chrome extension enabling instant search across all Slack workspaces, including offline, backed by a local-first IndexedDB store.",
    image: "/slackmemory-poster.jpg",
    imageBadge: "Multi-Workspace OAuth · Offline Search",
    highlights: [
      {
        tag: "OFFLINE INDEXEDDB",
        text: "Instant file search across all Slack workspaces, including offline, using a local-first IndexedDB store.",
      },
      {
        tag: "MULTI-WORKSPACE AUTH",
        text: "Slack OAuth 2.0 with chrome.identity for concurrent multi-workspace login without switching sessions.",
      },
      {
        tag: "BATCHED REST SYNC",
        text: "Background file sync through the Slack REST API with batched requests for responsive indexing.",
      },
    ],
    stack: [
      "TypeScript",
      "React",
      "Chrome MV3",
      "Slack OAuth 2.0",
      "REST API",
      "IndexedDB (Dexie.js)",
      "Tailwind CSS",
    ],
    liveUrl: "/slackmemory",
    liveLabel: "Case Study",
    githubUrl: "https://github.com/riteshdavv/slackmemory",
    cardClass: styles.scrapCardCerebral,
  },
  {
    key: "credentials",
    number: "04",
    eyebrow: "EDUCATION · HACKATHONS · OPEN SOURCE",
    timeline: "IET DAVV (2023 - 2027)",
    title: "Foundations & Leadership",
    description:
      "B.E. in Electronics & Telecommunication Engineering at IET DAVV (CGPA 7.3), alongside Google Summer of Code 2025 and national hackathon leadership.",
    diagramType: "credentials",
    imageBadge: "GSoC '25 · Invento 3rd · SIH Lead",
    highlights: [
      {
        tag: "GSOC 2025",
        text: "Open Source Contributor with Drupal Association (May to Aug 2025) building the Appwrite Integration Module.",
      },
      {
        tag: "INVENTO HACKATHON",
        text: "Team Leader at IET DAVV inter-college hackathon, securing 3rd position across competing engineering teams.",
      },
      {
        tag: "SMART INDIA HACKATHON",
        tabLabel: "SIH",
        text: "Led a 6-member engineering team and earned selection at the college-level SIH qualification round.",
      },
    ],
    stack: [
      "IET DAVV '27",
      "GSoC 2025",
      "Drupal Association",
      "Invento 3rd Place",
      "SIH Team Lead",
    ],
    liveUrl: "https://summerofcode.withgoogle.com/archive/2025/projects/5QrB2MPf",
    liveLabel: "GSoC Archive",
    githubUrl: "https://gist.github.com/riteshdavv/a4530c8e44162db6a3e3ac64ab8c3b25",
    githubLabel: "Project Report",
    cardClass: styles.scrapCardBugged,
  },
];

function ProjectDiagram({
  type,
  activeIndex = 0,
}: {
  type: "zekko" | "recruit" | "credentials";
  activeIndex?: number;
}) {
  if (type === "zekko") {
    return (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#f8f6ee",
          padding: "16px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontFamily: "var(--mono)",
            fontSize: "10px",
            color: "#315f45",
            letterSpacing: "0.08em",
          }}
        >
          <span>SYSTEM TOPOLOGY</span>
          <span>3D ARENA + SANDBOX</span>
        </div>
        <svg className="handDiagram" viewBox="0 0 360 150" fill="none" style={{ width: "100%", height: "auto" }}>
          <g stroke="#1d211c" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
            <rect x="14" y="20" width="96" height="44" rx="6" fill="#fcfbf5" />
            <rect x="132" y="20" width="96" height="44" rx="6" fill="#fcfbf5" />
            <rect x="250" y="20" width="96" height="44" rx="6" fill="#fcfbf5" />
            <rect x="74" y="94" width="212" height="40" rx="6" fill="rgba(49,95,69,0.08)" stroke="#315f45" />
            <path d="M110 42 L132 42" stroke="#a63428" />
            <path d="M228 42 L250 42" stroke="#a63428" />
            <path d="M180 64 L180 94" stroke="#315f45" />
          </g>
          <g fill="#1d211c" fontSize="9.5" fontFamily="monospace" textAnchor="middle">
            <text x="62" y="40">THREE.JS +</text>
            <text x="62" y="52">MONACO</text>
            <text x="180" y="40">SOCKET.IO</text>
            <text x="180" y="52">1v1 DUELS</text>
            <text x="298" y="40">4-TIER AI</text>
            <text x="298" y="52">HINTS</text>
            <text x="180" y="118" fill="#224631">BULLMQ + REDIS + VITEST SANDBOX</text>
          </g>
        </svg>
      </div>
    );
  }

  if (type === "recruit") {
    return (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#f8f6ee",
          padding: "16px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontFamily: "var(--mono)",
            fontSize: "10px",
            color: "#315f45",
            letterSpacing: "0.08em",
          }}
        >
          <span>REAL-TIME VOICE PIPELINE</span>
          <span>WEBRTC + LLM</span>
        </div>
        <svg className="handDiagram" viewBox="0 0 360 150" fill="none" style={{ width: "100%", height: "auto" }}>
          <g stroke="#1d211c" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
            <rect x="12" y="48" width="76" height="48" rx="6" fill="#fcfbf5" />
            <rect x="104" y="18" width="144" height="44" rx="6" fill="rgba(49,95,69,0.08)" stroke="#315f45" />
            <rect x="104" y="84" width="144" height="44" rx="6" fill="#fcfbf5" />
            <rect x="266" y="48" width="82" height="48" rx="6" fill="#fcfbf5" />
            <path d="M88 66 L104 42" stroke="#a63428" />
            <path d="M88 78 L104 104" stroke="#315f45" />
            <path d="M248 42 L266 66" stroke="#a63428" />
            <path d="M248 104 L266 78" stroke="#315f45" />
          </g>
          <g fill="#1d211c" fontSize="9.5" fontFamily="monospace" textAnchor="middle">
            <text x="50" y="70">BROWSER</text>
            <text x="50" y="82">WEBRTC</text>
            <text x="176" y="38" fill="#224631">LIVEKIT + SILERO VAD</text>
            <text x="176" y="51" fill="#224631">DEEPGRAM STT/TTS</text>
            <text x="176" y="104">GROQ / OPENROUTER</text>
            <text x="176" y="117">RESUME LLM SCORING</text>
            <text x="307" y="70">SUPABASE</text>
            <text x="307" y="82">+ CSV</text>
          </g>
        </svg>
      </div>
    );
  }

  return (
    <div className={styles.credBoard}>
      <div className={styles.credBoardTop}>
        <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
          <GraduationCap size={13} color="#315f45" />
          B.E. ETC · IET DAVV (CGPA 7.3)
        </span>
        <span>2023 - 2027</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
        <div className={styles.fillBarTrack}>
          <div className={styles.fillBarValue} style={{ width: "75%" }} />
        </div>
      </div>
      <div className={styles.credGrid}>
        <div className={`${styles.credTile} ${activeIndex === 0 ? styles.topoNodeActive : ""}`}>
          <span className={styles.credTileStamp}>GSOC 2025</span>
          <strong>Drupal Association</strong>
          <span>Appwrite Integration</span>
        </div>
        <div className={`${styles.credTile} ${activeIndex === 1 ? styles.topoNodeActive : ""}`}>
          <span className={styles.credTileStamp}>3RD PLACE</span>
          <strong>Invento Hackathon</strong>
          <span>Team Leader · IET DAVV</span>
        </div>
        <div className={`${styles.credTile} ${activeIndex === 2 ? styles.topoNodeActive : ""}`}>
          <span className={styles.credTileStamp}>TEAM OF 6</span>
          <strong>Smart India Hackathon</strong>
          <span>College-Level Selection</span>
        </div>
        <div className={styles.credTile}>
          <span className={styles.credTileStamp}>OPEN SOURCE</span>
          <strong>10+ Shipped Docs</strong>
          <span>Weekly Reports &amp; Blogs</span>
        </div>
      </div>
    </div>
  );
}

const WORLD_WIDTH = 2600;
const WORLD_HEIGHT = 1600;
const CAMERA_TRIGGER_ID = "projects-scrapbook-camera";

const CAMERA_PROGRESS: Record<ProjectKey, number> = {
  zekko: 0.13,
  recruit: 0.34,
  slack: 0.55,
  credentials: 0.76,
};

const CARD_ZOOM: Record<ProjectKey, { padW: number; padH: number; maxMultiplier: number }> = {
  zekko: { padW: 1.01, padH: 1.08, maxMultiplier: 3.35 },
  recruit: { padW: 1.01, padH: 1.08, maxMultiplier: 3.35 },
  slack: { padW: 1.01, padH: 1.08, maxMultiplier: 3.35 },
  credentials: { padW: 1.12, padH: 1.24, maxMultiplier: 2.55 },
};

const CARD_TILTS: Record<ProjectKey, number> = {
  zekko: -4.2,
  recruit: 3.8,
  slack: -3.2,
  credentials: 3.4,
};

function ZekkoHighlightDiagram({ index }: { index: number }) {
  if (index === 0) {
    return (
      <div className={styles.graphicStageDark}>
        <div className={styles.graphicHeader}>
          <span className={styles.graphicLivePill}>
            <span className={styles.graphicLiveDot} />
            LIVE 1v1 ARENA
          </span>
          <span className={styles.graphicBadgeDark}>
            <SiSocketdotio size={11} /> WS SYNC
          </span>
        </div>
        <div className={styles.duelRow}>
          <div className={styles.duelPlayer}>
            <strong>P1 · @ritesh</strong>
            <span>1420</span>
          </div>
          <div className={styles.duelVs} aria-hidden="true">
            <Swords size={13} />
          </div>
          <div className={styles.duelPlayer}>
            <strong>P2 · @alex</strong>
            <span>1412</span>
          </div>
        </div>
      </div>
    );
  }
  if (index === 1) {
    return (
      <div className={styles.graphicStageLight}>
        <div className={styles.graphicHeader}>
          <span style={{ color: "#315f45", fontWeight: 600 }}>EXECUTION PIPELINE</span>
          <span className={styles.graphicBadgeLight}>
            <CheckCircle2 size={11} /> 14/14 PASS
          </span>
        </div>
        <div className={styles.pipelineRow}>
          <div className={styles.pipeCard}>
            <SiTypescript size={13} color="#3178c6" />
            <span>code.ts</span>
          </div>
          <div className={styles.pipeArrow} aria-hidden="true" />
          <div className={styles.pipeCard}>
            <SiRedis size={13} color="#a63428" />
            <span>BullMQ</span>
          </div>
          <div className={styles.pipeArrow} aria-hidden="true" />
          <div className={styles.pipeCardDark}>
            <SiDocker size={13} color="#9ed190" />
            <span>Vitest</span>
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className={styles.graphicStageLight}>
      <div className={styles.graphicHeader}>
        <span style={{ color: "#315f45", fontWeight: 600 }}>REPO + 4-TIER AI</span>
        <span className={styles.graphicBadgeLight}>
          <ShieldCheck size={11} /> SECRET SCAN OK
        </span>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1.25fr", gap: "8px", alignItems: "center" }}>
        <div className={styles.pipeCardDark} style={{ justifyContent: "flex-start" }}>
          <Github size={14} color="#fcfbf5" />
          <span>main · repo</span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "4px", alignItems: "end", height: "30px" }}>
          {[42, 62, 82, 100].map((pct, i) => (
            <div
              key={pct}
              style={{
                height: `${pct}%`,
                borderRadius: "3px",
                background: i === 3 ? "#a63428" : i === 2 ? "#315f45" : "#8fa48d",
                display: "grid",
                placeItems: "center",
                color: "#fff",
                fontFamily: "var(--mono)",
                fontSize: "8px",
              }}
            >
              T{i + 1}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function RecruitHighlightDiagram({ index }: { index: number }) {
  if (index === 0) {
    return (
      <div className={styles.graphicStageDark}>
        <div className={styles.graphicHeader}>
          <span className={styles.graphicLivePill}>
            <span className={styles.graphicLiveDot} />
            WEBRTC VOICE STREAM
          </span>
          <span className={styles.graphicBadgeDark}>
            <Radio size={11} /> LIVEKIT + VAD
          </span>
        </div>
        <div className={styles.voiceStage}>
          <div className={styles.voiceMicRing}>
            <Mic size={15} />
          </div>
          <div className={styles.voiceBars} aria-hidden="true">
            {[16, 26, 20, 30, 18, 28, 22, 26, 16, 24, 18].map((h, i) => (
              <span
                key={i}
                className={styles.voiceBar}
                style={{
                  height: `${h}px`,
                  animationDelay: `${i * 0.08}s`,
                  background: i % 4 === 0 ? "#e67e6e" : "#9ed190",
                }}
              />
            ))}
          </div>
          <span className={styles.graphicBadgeDark}>
            <AudioLines size={11} /> ACTIVE
          </span>
        </div>
      </div>
    );
  }
  if (index === 1) {
    return (
      <div className={styles.graphicStageLight}>
        <div className={styles.graphicHeader}>
          <span style={{ color: "#315f45", fontWeight: 600 }}>RESUME SCREENING</span>
          <span className={styles.graphicBadgeLight}>
            <Sparkles size={11} /> GROQ LLM
          </span>
        </div>
        <div className={styles.pipelineRow} style={{ gridTemplateColumns: "minmax(0, 1fr) 20px minmax(0, 1.3fr)" }}>
          <div className={styles.pipeCard}>
            <FileText size={13} color="#a63428" />
            <span>resume.pdf</span>
          </div>
          <div className={styles.pipeArrow} aria-hidden="true" />
          <div className={styles.pipeCardDark}>
            <span style={{ color: "#9ed190" }}>{"{ score: 92 }"}</span>
            <span style={{ fontSize: "8px", opacity: 0.85 }}>JSON + CSV</span>
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className={styles.graphicStageLight}>
      <div className={styles.graphicHeader}>
        <span style={{ color: "#315f45", fontWeight: 600 }}>ROLE PORTALS &amp; EXPORTS</span>
        <span className={styles.graphicBadgeLight}>
          <SiSupabase size={11} color="#315f45" /> SUPABASE
        </span>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "6px" }}>
        <div className={styles.pipeCard}>
          <Users size={12} color="#315f45" />
          <span>Recruiter</span>
        </div>
        <div className={styles.pipeCard}>
          <Mic size={12} color="#315f45" />
          <span>Candidate</span>
        </div>
        <div className={styles.pipeCardDark}>
          <Mail size={12} color="#9ed190" />
          <span>CSV</span>
        </div>
      </div>
    </div>
  );
}

function SlackHighlightDiagram({ index }: { index: number }) {
  if (index === 0) {
    return (
      <div className={styles.graphicStageLight}>
        <div className={styles.graphicHeader}>
          <span style={{ color: "#315f45", fontWeight: 600 }}>LOCAL SEARCH</span>
          <span className={styles.graphicBadgeLight}>
            <Database size={11} /> DEXIE.JS OFFLINE
          </span>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px", padding: "6px 9px", borderRadius: "99px", background: "#f5f3ea", border: "1px solid rgba(49, 95, 69, 0.25)", fontFamily: "var(--mono)", fontSize: "9.5px" }}>
          <span style={{ display: "inline-flex", alignItems: "center", gap: "6px", color: "#1d211c" }}>
            <Search size={12} color="#315f45" /> design_spec.pdf
          </span>
          <span style={{ color: "#315f45", fontSize: "8.5px", fontWeight: 600 }}>✓ CACHED</span>
        </div>
      </div>
    );
  }
  if (index === 1) {
    return (
      <div className={styles.graphicStageLight}>
        <div className={styles.graphicHeader}>
          <span style={{ color: "#315f45", fontWeight: 600 }}>MULTI-WORKSPACE AUTH</span>
          <span className={styles.graphicBadgeLight}>
            <KeyRound size={11} /> OAUTH 2.0
          </span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px" }}>
          <div className={styles.pipeCard} style={{ justifyContent: "space-between" }}>
            <span># eng-hq</span>
            <CheckCircle2 size={12} color="#315f45" />
          </div>
          <div className={styles.pipeCardDark}>
            <span># design-ops</span>
            <CheckCircle2 size={12} color="#9ed190" />
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className={styles.graphicStageLight}>
      <div className={styles.graphicHeader}>
        <span style={{ display: "inline-flex", alignItems: "center", gap: "5px", color: "#315f45", fontWeight: 600 }}>
          <RefreshCw size={11} className={styles.spinIcon} /> BATCHED REST SYNC
        </span>
        <span className={styles.graphicBadgeLight}>
          <FileSpreadsheet size={11} /> INDEXEDDB
        </span>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "4px", fontFamily: "var(--mono)", fontSize: "8.5px" }}>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span>Batch 01</span>
            <span style={{ color: "#315f45", fontWeight: 600 }}>100%</span>
          </div>
          <div className={styles.fillBarTrack}>
            <div className={styles.fillBarValue} style={{ width: "100%" }} />
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "4px", fontFamily: "var(--mono)", fontSize: "8.5px" }}>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span>Batch 02</span>
            <span style={{ color: "#315f45", fontWeight: 600 }}>SYNCED</span>
          </div>
          <div className={styles.fillBarTrack}>
            <div className={styles.fillBarValue} style={{ width: "86%" }} />
          </div>
        </div>
      </div>
    </div>
  );
}

function CredentialsHighlightDiagram({ index }: { index: number }) {
  if (index === 0) {
    return (
      <div className={styles.graphicStageDark}>
        <div className={styles.graphicHeader}>
          <span className={styles.graphicLivePill}>
            <span className={styles.graphicLiveDot} />
            GSOC 2025 · DRUPAL
          </span>
          <span className={styles.graphicBadgeDark}>
            <SiDrupal size={11} /> 9 WEEKS
          </span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "6px" }}>
          <div className={styles.duelPlayer} style={{ justifyContent: "center" }}>
            <strong>OAuth 2.0</strong>
          </div>
          <div className={styles.duelPlayer} style={{ justifyContent: "center" }}>
            <strong>Buckets</strong>
          </div>
          <div className={styles.duelPlayer} style={{ justifyContent: "center" }}>
            <strong>Doc DB</strong>
          </div>
        </div>
      </div>
    );
  }
  if (index === 1) {
    return (
      <div className={styles.graphicStageLight}>
        <div className={styles.graphicHeader}>
          <span style={{ color: "#315f45", fontWeight: 600 }}>INVENTO HACKATHON</span>
          <span className={styles.graphicBadgeLight}>
            <Trophy size={11} color="#a63428" /> 3RD PLACE
          </span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: "6px" }}>
          <div className={styles.pipeCard}>
            <Award size={13} color="#a63428" />
            <span>IET DAVV Finals</span>
          </div>
          <div className={styles.pipeCardDark}>
            <span>Team Lead</span>
            <CheckCircle2 size={12} color="#9ed190" />
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className={styles.graphicStageLight}>
      <div className={styles.graphicHeader}>
        <span style={{ color: "#315f45", fontWeight: 600 }}>SMART INDIA HACKATHON</span>
        <span className={styles.graphicBadgeLight}>
          <Users size={11} /> TEAM OF 6
        </span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "var(--mono)", fontSize: "8.5px" }}>
          <span>College Qualification Round</span>
          <span style={{ color: "#315f45", fontWeight: 600 }}>SELECTED ✓</span>
        </div>
        <div className={styles.fillBarTrack}>
          <div className={styles.fillBarValue} style={{ width: "100%" }} />
        </div>
      </div>
    </div>
  );
}

export default function ProjectsScrapbook() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeTabByCard, setActiveTabByCard] = useState<Record<ProjectKey, number>>({
    zekko: 0,
    recruit: 0,
    slack: 0,
    credentials: 0,
  });

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setActiveTabByCard((prev) => ({
        zekko: (prev.zekko + 1) % 3,
        recruit: (prev.recruit + 1) % 3,
        slack: (prev.slack + 1) % 3,
        credentials: (prev.credentials + 1) % 3,
      }));
    }, 3200);
    return () => window.clearInterval(timer);
  }, []);

  const zekkoIdx = activeTabByCard.zekko;
  const recruitIdx = activeTabByCard.recruit;
  const slackIdx = activeTabByCard.slack;

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      const motion = gsap.matchMedia();

      motion.add("(min-width: 861px) and (prefers-reduced-motion: no-preference)", () => {
        const pin = section.querySelector<HTMLElement>("[data-camera-pin]");
        const viewport = section.querySelector<HTMLElement>("[data-camera-viewport]");
        const world = section.querySelector<HTMLElement>("[data-camera-world]");
        if (!pin || !viewport || !world) return;

        const cards = new Map<ProjectKey, HTMLElement>();
        PROJECTS.forEach((p) => {
          const card = world.querySelector<HTMLElement>(`[data-camera-target="${p.key}"]`);
          if (card) {
            cards.set(p.key, card);
            gsap.set(card, {
              rotation: CARD_TILTS[p.key],
              scale: 1,
              transformOrigin: "50% 50%",
              force3D: true,
            });
          }
        });

        const getCameraState = (key?: ProjectKey) => {
          const vw = viewport.clientWidth;
          const vh = viewport.clientHeight;
          const baseScale = Math.min(vw / WORLD_WIDTH, vh / WORLD_HEIGHT);

          const target = key ? cards.get(key) ?? null : null;
          const focusX = target ? target.offsetLeft + target.offsetWidth / 2 : WORLD_WIDTH / 2;
          const focusY = target ? target.offsetTop + target.offsetHeight / 2 : WORLD_HEIGHT / 2;

          let scale = baseScale;
          if (target && key) {
            const zoom = CARD_ZOOM[key];
            const focusedWidth = target.offsetWidth * 1.02;
            const focusedHeight = target.offsetHeight * 1.02;
            const fitScale = Math.min(
              vw / (focusedWidth * zoom.padW),
              vh / (focusedHeight * zoom.padH),
            );
            scale = Math.min(fitScale, baseScale * zoom.maxMultiplier);
          }

          return {
            x: vw / 2 - focusX * scale,
            y: vh / 2 - focusY * scale,
            scale,
          };
        };

        gsap.set(world, {
          ...getCameraState(),
          transformOrigin: "0 0",
          force3D: true,
        });

        const camera = gsap.timeline({
          scrollTrigger: {
            id: CAMERA_TRIGGER_ID,
            trigger: pin,
            start: "top top",
            end: () => `+=${Math.round(window.innerHeight * 6.2)}`,
            pin: true,
            pinSpacing: true,
            scrub: 0.2,
            anticipatePin: 1,
            fastScrollEnd: true,
            invalidateOnRefresh: true,
            onRefreshInit: () => {
              gsap.set(world, {
                ...getCameraState(),
                transformOrigin: "0 0",
                force3D: true,
              });
            },
          },
        });

        const moveCameraTo = (key?: ProjectKey, at: string | number = ">") => {
          let cached: { x: number; y: number; scale: number } | null = null;
          const resolve = () => {
            cached = getCameraState(key);
            return cached;
          };
          camera.to(
            world,
            {
              x: () => resolve().x,
              y: () => (cached ?? resolve()).y,
              scale: () => (cached ?? resolve()).scale,
              duration: key ? 1.2 : 1.3,
              ease: "power2.inOut",
            },
            at,
          );
        };

        let previous: ProjectKey | undefined;

        PROJECTS.forEach((p) => {
          const card = cards.get(p.key);
          if (!card) return;

          moveCameraTo(p.key, ">");
          camera.to(
            card,
            { rotation: 0, scale: 1.015, duration: 1.1, ease: "power2.out" },
            "<",
          );

          if (previous) {
            const prevCard = cards.get(previous);
            if (prevCard) {
              camera.to(
                prevCard,
                { rotation: CARD_TILTS[previous], scale: 1, duration: 0.85, ease: "power2.inOut" },
                "<",
              );
            }
          }

          camera.to({}, { duration: 0.45 });
          previous = p.key;
        });

        moveCameraTo(undefined, ">");
        cards.forEach((card, key) => {
          camera.to(
            card,
            { rotation: CARD_TILTS[key], scale: 1, duration: 1.0, ease: "power2.inOut" },
            "<",
          );
        });

        return () => {
          ScrollTrigger.getById(CAMERA_TRIGGER_ID)?.kill();
        };
      });

      return () => motion.revert();
    }, section);

    return () => context.revert();
  }, []);

  const scrollToProject = (key: ProjectKey) => {
    const trigger = ScrollTrigger.getById(CAMERA_TRIGGER_ID);
    if (trigger && trigger.end > trigger.start) {
      window.scrollTo({
        top: trigger.start + (trigger.end - trigger.start) * CAMERA_PROGRESS[key],
        behavior: "smooth",
      });
      return;
    }
    document.getElementById(`project-${key}`)?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  };

  return (
    <section
      ref={sectionRef}
      id="projects-scrapbook"
      className={styles.section}
      aria-labelledby="projects-scrapbook-title"
    >
      <div className={styles.paperTexture} aria-hidden="true" />
      <div className={styles.draftingArc} aria-hidden="true" />
      <div className={styles.coffeeRing} aria-hidden="true" />
      <VintagePhotoNotes section="capabilities" />

      <div className={styles.inner}>
        <header className={styles.header}>
          <div className={styles.headerMain}>
            <div className={styles.eyebrow}>
              <span className={styles.eyebrowDot} aria-hidden="true" />
              <span>SELECTED ENGINEERING WORK · SCRAPBOOK</span>
            </div>
            <h2 id="projects-scrapbook-title">
              Systems built for{" "}
              <span className={styles.handUnderlineWrap}>
                real-world speed.
                <svg
                  className={styles.handUnderline}
                  viewBox="0 0 320 14"
                  fill="none"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M2 10 C80 3, 180 12, 318 5"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h2>
            <div className={styles.headlineMarginNote} aria-hidden="true">
              3D arenas, voice AI agents &amp; local-first tools
            </div>
          </div>

          <div className={styles.introCol}>
            <p className={styles.intro}>
              Each sheet on the drafting table represents a shipped system from my
              resume. Scroll to pan across the scrapbook, or jump directly to any
              project below.
            </p>
            <div className={styles.quickJump}>
              {PROJECTS.map((p) => (
                <button
                  key={p.key}
                  type="button"
                  onClick={() => scrollToProject(p.key)}
                  className={styles.jumpBtn}
                >
                  {p.number} · {p.title}
                </button>
              ))}
            </div>
          </div>
        </header>
      </div>

      <div className={styles.cameraPin} data-camera-pin>
        <div className={styles.cameraFrame}>
          <div
            className={styles.cameraViewport}
            data-camera-viewport
            role="group"
            aria-label="Illustrated scrapbook of featured engineering projects"
          >
            <div className={styles.cameraWorld} data-camera-world>
              <div className={styles.sceneLinedPaper} aria-hidden="true" />

              <div className={`${styles.sceneSheet} ${styles.sceneSheetLeft}`} aria-hidden="true">
                <svg className="handDiagram" viewBox="0 0 460 470" fill="none">
                  <g stroke="#50574e" strokeWidth="1.15" strokeLinecap="round" strokeLinejoin="round" opacity=".72">
                    <path d="M65 345 L104 137 L210 70 L340 104 L390 308 L286 388 Z" />
                    <path d="M85 328 L123 151 L211 95 L324 126 L367 294 L278 363 Z" />
                    <path d="M122 151 L206 179 L324 126 M206 179 L278 363" />
                  </g>
                </svg>
              </div>

              <div className={`${styles.sceneSheet} ${styles.sceneSheetElevation}`} aria-hidden="true">
                <svg className="handDiagram" viewBox="0 0 700 330" fill="none">
                  <g stroke="#434b43" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" opacity=".68">
                    <path d="M68 258 L626 258 M90 251 L90 108 L604 108 L604 252" />
                    <path d="M110 148 L583 148 M110 198 L583 198" />
                  </g>
                </svg>
              </div>

              <svg
                className={styles.sceneLeaders}
                viewBox={`0 0 ${WORLD_WIDTH} ${WORLD_HEIGHT}`}
                fill="none"
                aria-hidden="true"
              >
                <g stroke="#a65348" strokeWidth="1.35" strokeDasharray="5 7" strokeLinecap="round" opacity=".58">
                  <path d="M960 360 C1140 380 1240 430 1300 500" />
                  <path d="M1640 380 C1500 420 1400 470 1300 520" />
                  <path d="M980 1120 C1120 1020 1210 910 1300 790" />
                  <path d="M1630 1110 C1490 1010 1390 900 1300 790" />
                </g>
              </svg>

              <div className={styles.sceneMarginNote} aria-hidden="true">
                shipped systems &amp; architecture
              </div>

              <VintagePhotoNotes section="scrapbook" />

              {PROJECTS.map((project) => {
                const isExternal = project.liveUrl.startsWith("http");
                return (
                  <article
                    key={project.key}
                    id={`project-${project.key}`}
                    className={`${styles.scrapCard} ${project.cardClass}`}
                    data-camera-target={project.key}
                  >
                    <div className={styles.scrapCardMeta}>
                      <span>
                        <b>{project.number}</b> &nbsp; {project.eyebrow}
                      </span>
                      <span>{project.timeline}</span>
                    </div>

                    <div className={styles.scrapCardPaper}>
                      <div className={styles.scrapCardHeading}>
                        <div>
                          <h3>{project.title}</h3>
                          <p>{project.description}</p>
                        </div>
                        <span className={styles.cardNum}>
                          {project.number}
                          <small> / 04</small>
                        </span>
                      </div>

                      <div className={styles.artworkGrid}>
                        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                          <div className={styles.previewFrame}>
                            {project.image ? (
                              <>
                                <img src={project.image} alt={`${project.title} preview`} />
                                <span className={styles.previewBadge}>{project.imageBadge}</span>
                              </>
                            ) : project.diagramType ? (
                              <ProjectDiagram
                                type={project.diagramType}
                                activeIndex={project.diagramType === "credentials" ? activeTabByCard.credentials : 0}
                              />
                            ) : null}
                          </div>

                          {project.image && project.diagramType === "zekko" && (
                            <div
                              style={{
                                background: "#f8f6ee",
                                border: "1px dashed rgba(29, 33, 28, 0.22)",
                                borderRadius: "6px",
                                padding: "8px 10px",
                              }}
                            >
                              <div
                                style={{
                                  display: "flex",
                                  justifyContent: "space-between",
                                  fontFamily: "var(--mono)",
                                  fontSize: "9px",
                                  color: "#315f45",
                                  letterSpacing: "0.08em",
                                  marginBottom: "6px",
                                }}
                              >
                                <span>SYSTEM TOPOLOGY</span>
                                <span>3D ARENA + SANDBOX</span>
                              </div>
                              <div
                                style={{
                                  display: "grid",
                                  gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                                  gap: "5px",
                                  fontFamily: "var(--mono)",
                                  fontSize: "8.5px",
                                  textAlign: "center",
                                  color: "#1d211c",
                                }}
                              >
                                <span
                                  className={`${styles.topoNode} ${zekkoIdx === 0 ? styles.topoNodeActive : ""}`}
                                >
                                  THREE.JS + MONACO
                                </span>
                                <span
                                  className={`${styles.topoNode} ${zekkoIdx === 0 ? styles.topoNodeActive : ""}`}
                                >
                                  SOCKET.IO 1v1 DUELS
                                </span>
                                <span
                                  className={`${styles.topoNode} ${zekkoIdx === 2 ? styles.topoNodeActive : ""}`}
                                >
                                  4-TIER AI HINTS
                                </span>
                              </div>
                              <div
                                className={`${styles.topoNode} ${zekkoIdx === 1 ? styles.topoNodeActive : ""}`}
                                style={{
                                  marginTop: "5px",
                                  fontFamily: "var(--mono)",
                                  fontSize: "8.5px",
                                  textAlign: "center",
                                }}
                              >
                                BULLMQ + REDIS + VITEST SANDBOX
                              </div>
                            </div>
                          )}

                          {project.image && project.diagramType === "recruit" && (
                            <div
                              style={{
                                background: "#f8f6ee",
                                border: "1px dashed rgba(29, 33, 28, 0.22)",
                                borderRadius: "6px",
                                padding: "8px 10px",
                              }}
                            >
                              <div
                                style={{
                                  display: "flex",
                                  justifyContent: "space-between",
                                  fontFamily: "var(--mono)",
                                  fontSize: "9px",
                                  color: "#315f45",
                                  letterSpacing: "0.08em",
                                  marginBottom: "6px",
                                }}
                              >
                                <span>REAL-TIME VOICE PIPELINE</span>
                                <span>WEBRTC + LLM</span>
                              </div>
                              <div
                                style={{
                                  display: "grid",
                                  gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                                  gap: "5px",
                                  fontFamily: "var(--mono)",
                                  fontSize: "8.5px",
                                  textAlign: "center",
                                  color: "#1d211c",
                                }}
                              >
                                <span
                                  className={`${styles.topoNode} ${recruitIdx === 0 ? styles.topoNodeActive : ""}`}
                                >
                                  BROWSER WEBRTC
                                </span>
                                <span
                                  className={`${styles.topoNode} ${recruitIdx === 0 ? styles.topoNodeActive : ""}`}
                                >
                                  LIVEKIT + SILERO VAD
                                </span>
                                <span
                                  className={`${styles.topoNode} ${recruitIdx === 1 ? styles.topoNodeActive : ""}`}
                                >
                                  DEEPGRAM STT/TTS
                                </span>
                                <span
                                  className={`${styles.topoNode} ${recruitIdx === 2 ? styles.topoNodeActive : ""}`}
                                >
                                  GROQ + SUPABASE + CSV
                                </span>
                              </div>
                            </div>
                          )}
                        </div>

                        <div className={styles.highlightsBox}>
                          {(() => {
                            const tabKey = project.key;
                            const activeIdx = activeTabByCard[tabKey];
                            return (
                              <div>
                                <div className={styles.highlightsTitle}>KEY HIGHLIGHTS</div>
                                <div className={styles.zekkoShowcase}>
                                  <div className={styles.zekkoTabs} role="tablist" aria-label={`${project.title} highlights`}>
                                    {project.highlights.map((item, idx) => (
                                      <button
                                        key={item.tag}
                                        type="button"
                                        role="tab"
                                        aria-selected={activeIdx === idx}
                                        onClick={() =>
                                          setActiveTabByCard((prev) => ({ ...prev, [tabKey]: idx }))
                                        }
                                        className={`${styles.zekkoTab} ${activeIdx === idx ? styles.zekkoTabActive : ""}`}
                                      >
                                        {String(idx + 1).padStart(2, "0")} · {item.tabLabel ?? item.tag.split(" ")[0]}
                                      </button>
                                    ))}
                                  </div>

                                  <div className={styles.zekkoStageCard}>
                                    <div className={styles.zekkoDiagramBox}>
                                      {tabKey === "zekko" && <ZekkoHighlightDiagram index={activeIdx} />}
                                      {tabKey === "recruit" && <RecruitHighlightDiagram index={activeIdx} />}
                                      {tabKey === "slack" && <SlackHighlightDiagram index={activeIdx} />}
                                      {tabKey === "credentials" && <CredentialsHighlightDiagram index={activeIdx} />}
                                    </div>
                                    <span className={styles.highlightTag}>
                                      {project.highlights[activeIdx].tag}
                                    </span>
                                    <p className={styles.highlightText}>
                                      {project.highlights[activeIdx].text}
                                    </p>
                                    <span className={styles.zekkoStageProgress} key={`${tabKey}-${activeIdx}`} aria-hidden="true" />
                                  </div>
                                </div>
                              </div>
                            );
                          })()}

                          <div className={styles.cardLinks}>
                            {isExternal ? (
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noreferrer"
                                className={styles.cardLinkPrimary}
                              >
                                <span>{project.liveLabel}</span>
                                <ArrowUpRight size={13} />
                              </a>
                            ) : (
                              <Link href={project.liveUrl} className={styles.cardLinkPrimary}>
                                <span>{project.liveLabel}</span>
                                <ArrowUpRight size={13} />
                              </Link>
                            )}
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noreferrer"
                              className={styles.cardLinkSecondary}
                            >
                              <Github size={13} />
                              <span>{project.githubLabel ?? "Source"}</span>
                            </a>
                          </div>
                        </div>
                      </div>

                      <div className={styles.deliverableRow}>
                        <span className={styles.deliverableLabel}>
                          {project.key === "credentials" ? "milestones" : "tech stack"}
                        </span>
                        <div className={styles.deliverables}>
                          {project.stack.map((tech) => (
                            <span key={tech}>
                              <TechIcon name={tech} />
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
