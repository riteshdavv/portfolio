"use client";

import { useEffect, useState, type ComponentType } from "react";
import {
  AudioLines,
  Box,
  CheckCircle2,
  Cloud,
  Code2,
  Cpu,
  Database,
  GitBranch,
  KeyRound,
  Layers,
  Lock,
  Mic,
  Radio,
  Sparkles,
  Terminal,
  Workflow,
} from "lucide-react";
import {
  SiAppwrite,
  SiDocker,
  SiDrupal,
  SiExpress,
  SiFramer,
  SiGooglechrome,
  SiGooglegemini,
  SiJavascript,
  SiLinux,
  SiMongodb,
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiOpenai,
  SiPhp,
  SiPostgresql,
  SiPrisma,
  SiPython,
  SiReact,
  SiRedis,
  SiSocketdotio,
  SiSupabase,
  SiTailwindcss,
  SiThreedotjs,
  SiTypescript,
  SiVitest,
} from "react-icons/si";
import styles from "./PinnedStackWall.module.css";
import VintagePhotoNotes from "./VintagePhotoNotes";

type CategoryFilter = "ALL" | "FRONTEND" | "BACKEND" | "AI" | "DATA_CLOUD";

interface SkillInfo {
  icon: ComponentType<{ size?: number; className?: string }>;
  project: string;
  proof: string;
}

const SKILL_META: Record<string, SkillInfo> = {
  TypeScript: {
    icon: SiTypescript,
    project: "Zekko · Slack Memory",
    proof: "End-to-end strict typing across NestJS, Next.js, and Chrome MV3 workers.",
  },
  JavaScript: {
    icon: SiJavascript,
    project: "GSoC 2025 · Web Apps",
    proof: "Hybrid client-side OAuth bridges in Drupal 10 and interactive UI pipelines.",
  },
  "React 19": {
    icon: SiReact,
    project: "Zekko · Recruit AI · Slack Memory",
    proof: "Interactive dashboards, real-time arena HUDs, and extension popup search.",
  },
  "Next.js 15": {
    icon: SiNextdotjs,
    project: "Zekko · Recruit AI",
    proof: "App Router portals for recruiters, candidates, admins, and 3D coding arenas.",
  },
  "Three.js / R3F": {
    icon: SiThreedotjs,
    project: "Zekko",
    proof: "Interactive 3D spacecraft arena with real-time state tied to code execution.",
  },
  "Monaco Editor": {
    icon: Code2,
    project: "Zekko",
    proof: "In-browser IDE with multi-file editing, diagnostics, and live duel sync.",
  },
  GSAP: {
    icon: Sparkles,
    project: "Portfolio · Interactive UI",
    proof: "ScrollTrigger camera pans, timeline scrubbing, and tactile motion systems.",
  },
  "Framer Motion": {
    icon: SiFramer,
    project: "Zekko · Recruit AI",
    proof: "Spring-driven HUD transitions, modal reveals, and micro-interactions.",
  },
  "Tailwind CSS": {
    icon: SiTailwindcss,
    project: "Zekko · Recruit AI · Slack Memory",
    proof: "Utility-first design systems across portals and Chrome extension views.",
  },
  "Chrome MV3": {
    icon: SiGooglechrome,
    project: "Slack Memory",
    proof: "Background service workers, chrome.identity OAuth, and offline popup UI.",
  },
  "Node.js": {
    icon: SiNodedotjs,
    project: "Zekko · Recruit AI",
    proof: "Async worker runtimes, WebSocket servers, and API orchestration.",
  },
  NestJS: {
    icon: SiNestjs,
    project: "Zekko",
    proof: "Modular backend powering Elo matchmaking, tournaments, and grading queues.",
  },
  "Express.js": {
    icon: SiExpress,
    project: "REST Services",
    proof: "Lightweight API routes, webhooks, and OAuth callback handlers.",
  },
  Python: {
    icon: SiPython,
    project: "Recruit AI",
    proof: "Real-time LiveKit voice agent runtime with Silero VAD and LLM orchestration.",
  },
  PHP: {
    icon: SiPhp,
    project: "GSoC 2025 · Drupal",
    proof: "Custom Drupal 10 services, event subscribers, and Appwrite SDK integration.",
  },
  "Socket.IO": {
    icon: SiSocketdotio,
    project: "Zekko",
    proof: "Low-latency 1v1 ranked duels, live co-op debugging, and replay streams.",
  },
  BullMQ: {
    icon: Workflow,
    project: "Zekko",
    proof: "Isolated Redis job queue running untrusted code against Vitest workers.",
  },
  "OAuth 2.0": {
    icon: KeyRound,
    project: "GSoC 2025 · Slack Memory",
    proof: "Google/GitHub OAuth in Drupal and multi-workspace Slack auth via chrome.identity.",
  },
  JWT: {
    icon: Lock,
    project: "Zekko · Recruit AI",
    proof: "Stateless session auth for WebSocket rooms and role-based portals.",
  },
  Drupal: {
    icon: SiDrupal,
    project: "GSoC 2025",
    proof: "Built the appwrite_integration module bridging OAuth, Media, and Document DB.",
  },
  "GitHub & Slack APIs": {
    icon: GitBranch,
    project: "Zekko · Slack Memory",
    proof: "Repo imports with secret scanning and batched REST workspace file indexing.",
  },
  "LiveKit (WebRTC)": {
    icon: Radio,
    project: "Recruit AI",
    proof: "Sub-second browser WebRTC audio rooms connecting candidates to AI interviewers.",
  },
  "Deepgram STT/TTS": {
    icon: AudioLines,
    project: "Recruit AI",
    proof: "Streaming speech-to-text and natural low-latency voice synthesis.",
  },
  "Silero VAD": {
    icon: Mic,
    project: "Recruit AI",
    proof: "Accurate voice activity detection for natural turn-taking and barge-ins.",
  },
  Groq: {
    icon: Cpu,
    project: "Recruit AI",
    proof: "Ultra-fast LLM inference for conversational follow-ups and resume scoring.",
  },
  OpenRouter: {
    icon: Layers,
    project: "Recruit AI · Zekko",
    proof: "Multi-model routing for interview evaluation and 4-tier debugging hints.",
  },
  Vapi: {
    icon: AudioLines,
    project: "Voice AI Prototypes",
    proof: "Rapid voice agent workflows and telephony/WebRTC call orchestration.",
  },
  "Gemini API": {
    icon: SiGooglegemini,
    project: "Zekko",
    proof: "Context-aware 4-tier debugging assistant inside the 3D coding arena.",
  },
  "OpenAI API": {
    icon: SiOpenai,
    project: "Zekko · Recruit AI",
    proof: "Structured JSON evaluation outputs and targeted code-hint generation.",
  },
  PostgreSQL: {
    icon: SiPostgresql,
    project: "Zekko · Recruit AI",
    proof: "Relational schemas for Elo ratings, match replays, and candidate scorecards.",
  },
  Redis: {
    icon: SiRedis,
    project: "Zekko",
    proof: "BullMQ job broker and ephemeral state store for live arena matches.",
  },
  MongoDB: {
    icon: SiMongodb,
    project: "Full-Stack Apps",
    proof: "Flexible document storage for unstructured payloads and logs.",
  },
  Supabase: {
    icon: SiSupabase,
    project: "Recruit AI",
    proof: "Auth, Postgres storage, and recruiter/candidate/admin portal data.",
  },
  Appwrite: {
    icon: SiAppwrite,
    project: "GSoC 2025",
    proof: "OAuth sessions, Storage buckets, and Document DB synced with Drupal 10.",
  },
  "Prisma ORM": {
    icon: SiPrisma,
    project: "Zekko",
    proof: "Type-safe Postgres migrations and queries across NestJS services.",
  },
  "IndexedDB (Dexie.js)": {
    icon: Database,
    project: "Slack Memory",
    proof: "Local-first browser store enabling instant offline search across workspaces.",
  },
  "Docker Compose": {
    icon: SiDocker,
    project: "Zekko · GSoC 2025",
    proof: "Sandboxed execution containers and reproducible Lando/DDEV/Docker stacks.",
  },
  AWS: {
    icon: Cloud,
    project: "Cloud Deployments",
    proof: "Container hosting, storage buckets, and scalable backend infrastructure.",
  },
  Vitest: {
    icon: SiVitest,
    project: "Zekko",
    proof: "Automated test-case grading inside isolated Docker worker containers.",
  },
  Linux: {
    icon: SiLinux,
    project: "DevOps & Sandboxing",
    proof: "Containerized worker environments, shell tooling, and server administration.",
  },
};

const FEATURED_SKILLS = [
  "Three.js / R3F",
  "BullMQ",
  "LiveKit (WebRTC)",
  "IndexedDB (Dexie.js)",
  "Drupal",
  "Silero VAD",
];

interface StackGroup {
  num: string;
  key: Exclude<CategoryFilter, "ALL">;
  title: string;
  note: string;
  skills: string[];
}

const STACK_GROUPS: StackGroup[] = [
  {
    num: "01",
    key: "FRONTEND",
    title: "Languages & Frontend",
    note: "3D WebGL, editors & extensions",
    skills: [
      "TypeScript",
      "JavaScript",
      "React 19",
      "Next.js 15",
      "Three.js / R3F",
      "Monaco Editor",
      "GSAP",
      "Framer Motion",
      "Tailwind CSS",
      "Chrome MV3",
    ],
  },
  {
    num: "02",
    key: "BACKEND",
    title: "Backend & APIs",
    note: "queues, sockets & CMS bridges",
    skills: [
      "Node.js",
      "NestJS",
      "Express.js",
      "Python",
      "PHP",
      "Socket.IO",
      "BullMQ",
      "OAuth 2.0",
      "JWT",
      "Drupal",
      "GitHub & Slack APIs",
    ],
  },
  {
    num: "03",
    key: "AI",
    title: "AI & Real-Time",
    note: "voice agents & LLM pipelines",
    skills: [
      "LiveKit (WebRTC)",
      "Deepgram STT/TTS",
      "Silero VAD",
      "Groq",
      "OpenRouter",
      "Vapi",
      "Gemini API",
      "OpenAI API",
    ],
  },
  {
    num: "04",
    key: "DATA_CLOUD",
    title: "Data, Cloud & DevOps",
    note: "isolated workers & storage",
    skills: [
      "PostgreSQL",
      "Redis",
      "MongoDB",
      "Supabase",
      "Appwrite",
      "Prisma ORM",
      "IndexedDB (Dexie.js)",
      "Docker Compose",
      "AWS",
      "Vitest",
      "Linux",
    ],
  },
];

function CardMiniVisual({ kind }: { kind: StackGroup["key"] }) {
  if (kind === "FRONTEND") {
    return (
      <div className={styles.cardMiniDark}>
        <div className={styles.miniRow}>
          <span style={{ display: "inline-flex", alignItems: "center", gap: "6px", color: "#9ed190", fontWeight: 600 }}>
            <span className={styles.miniSpinBox} aria-hidden="true">
              <Box size={12} />
            </span>
            3D + UI
          </span>
          <span className={styles.proofLabel} style={{ fontSize: "9px", color: "#fcfbf5" }}>
            <span className={styles.proofDot} style={{ background: "#84b858" }} /> 60 FPS
          </span>
        </div>
      </div>
    );
  }
  if (kind === "BACKEND") {
    return (
      <div className={styles.cardMiniDark}>
        <div className={styles.miniRow} style={{ gap: "4px" }}>
          <span className={styles.miniNodePill}>WS</span>
          <span className={styles.miniPacketTrack} aria-hidden="true" />
          <span className={styles.miniNodePill}>QUEUE</span>
          <span className={styles.miniPacketTrack} aria-hidden="true" />
          <span className={styles.miniNodePill} style={{ color: "#9ed190" }}>AUTH</span>
        </div>
      </div>
    );
  }
  if (kind === "AI") {
    return (
      <div className={styles.cardMiniDark}>
        <div className={styles.miniRow}>
          <span style={{ display: "inline-flex", alignItems: "center", gap: "5px", color: "#9ed190", fontWeight: 600 }}>
            <Mic size={11} /> VAD + LLM
          </span>
          <div className={styles.miniWave} aria-hidden="true">
            {[8, 14, 10, 16, 9, 15, 11].map((h, i) => (
              <span
                key={i}
                className={styles.miniWaveBar}
                style={{ height: `${h}px`, animationDelay: `${i * 0.1}s` }}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className={styles.cardMiniDark}>
      <div className={styles.miniRow}>
        <span style={{ display: "inline-flex", alignItems: "center", gap: "5px", color: "#9ed190", fontWeight: 600 }}>
          <Terminal size={11} /> SANDBOX
        </span>
        <div style={{ display: "inline-flex", alignItems: "center", gap: "3px" }} aria-hidden="true">
          {[0, 1, 2, 3].map((i) => (
            <span
              key={i}
              className={styles.miniHealthBar}
              style={{ animationDelay: `${i * 0.22}s` }}
            />
          ))}
        </div>
        <span style={{ display: "inline-flex", alignItems: "center", gap: "4px", color: "#fcfbf5", fontWeight: 600 }}>
          <CheckCircle2 size={11} color="#84b858" /> READY
        </span>
      </div>
    </div>
  );
}

export default function PinnedStackWall() {
  const [filter, setFilter] = useState<CategoryFilter>("ALL");
  const [selectedSkill, setSelectedSkill] = useState<string>(FEATURED_SKILLS[0]);
  const [isPinned, setIsPinned] = useState(false);

  useEffect(() => {
    if (isPinned || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let idx = 0;
    const timer = window.setInterval(() => {
      idx = (idx + 1) % FEATURED_SKILLS.length;
      setSelectedSkill(FEATURED_SKILLS[idx]);
    }, 3400);
    return () => window.clearInterval(timer);
  }, [isPinned]);

  const visibleGroups =
    filter === "ALL" ? STACK_GROUPS : STACK_GROUPS.filter((g) => g.key === filter);

  const activeInfo = SKILL_META[selectedSkill] ?? {
    icon: Code2,
    project: "Production Stack",
    proof: "Core engineering tool used across shipped systems.",
  };
  const ActiveIcon = activeInfo.icon;

  return (
    <section
      id="stack-wall"
      className={styles.section}
      aria-labelledby="stack-wall-title"
    >
      <div className={styles.paperTexture} aria-hidden="true" />
      <VintagePhotoNotes section="stack" />

      <div className={styles.inner}>
        <header className={styles.header}>
          <div>
            <div className={styles.eyebrow}>PINNED STUDIO INDEX · TECHNICAL SKILLS</div>
            <h2 id="stack-wall-title">
              The tools behind{" "}
              <span className={styles.handUnderlineWrap}>
                the craft.
                <svg
                  className={styles.handUnderline}
                  viewBox="0 0 220 14"
                  fill="none"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M2 10 C54 3, 128 12, 218 5"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h2>
          </div>

          <div className={styles.filterRow} role="group" aria-label="Filter tech stack">
            {(
              [
                { id: "ALL", label: "ALL" },
                { id: "FRONTEND", label: "FRONTEND" },
                { id: "BACKEND", label: "BACKEND" },
                { id: "AI", label: "AI & VOICE" },
                { id: "DATA_CLOUD", label: "DATA & CLOUD" },
              ] as const
            ).map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setFilter(cat.id)}
                className={`${styles.filterBtn} ${filter === cat.id ? styles.filterBtnActive : ""}`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </header>

        <div className={styles.proofStrip} aria-live="polite">
          <div className={styles.proofLeft}>
            <span className={styles.proofLabel}>
              <span className={styles.proofDot} aria-hidden="true" />
              SHIPPED IN PRODUCTION
            </span>
            <span className={styles.proofSkillTag}>
              <ActiveIcon size={12} />
              {selectedSkill}
            </span>
            <span className={styles.proofProjectBadge}>{activeInfo.project}</span>
          </div>
          <p className={styles.proofText}>{activeInfo.proof}</p>
        </div>

        <div className={styles.cardsGrid}>
          {visibleGroups.map((group) => (
            <article key={group.key} className={styles.stackCard}>
              <div className={styles.cardHeaderRow}>
                <div className={styles.cardTitleGroup}>
                  <div className={styles.cardTitleLine}>
                    <span className={styles.cardNum}>{group.num}</span>
                    <h3>{group.title}</h3>
                  </div>
                  <p className={styles.cardNote}>{group.note}</p>
                </div>
                <CardMiniVisual kind={group.key} />
              </div>

              <div className={styles.skillsWrap}>
                {group.skills.map((skill) => {
                  const meta = SKILL_META[skill];
                  const Icon = meta?.icon ?? Code2;
                  const isActive = selectedSkill === skill;
                  const activeProjects = activeInfo.project.split(" · ");
                  const isSibling =
                    !isActive &&
                    Boolean(meta?.project.split(" · ").some((p) => activeProjects.includes(p)));
                  return (
                    <button
                      key={skill}
                      type="button"
                      onMouseEnter={() => {
                        setIsPinned(true);
                        setSelectedSkill(skill);
                      }}
                      onClick={() => {
                        setIsPinned(true);
                        setSelectedSkill(skill);
                      }}
                      aria-pressed={isActive}
                      className={`${styles.skillPill} ${isSibling ? styles.skillPillSibling : ""} ${isActive ? styles.skillPillActive : ""}`}
                    >
                      <Icon size={12} />
                      <span>{skill}</span>
                    </button>
                  );
                })}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
