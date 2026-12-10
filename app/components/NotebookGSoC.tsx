"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./NotebookGSoC.module.css";
import VintagePhotoNotes from "./VintagePhotoNotes";

const WAVEFORM_HEIGHTS = [35, 62, 48, 84, 52, 92, 66, 78, 44, 88, 60, 72, 40, 82, 58, 68];

type ThreadIndex = 0 | 1 | 2;

const DEVELOP_THREADS: {
  index: ThreadIndex;
  phaseLabel: string;
  outputLabel: string;
  pathD: string;
  duration: string;
}[] = [
  {
    index: 0,
    phaseLabel: "W1-4 · OAUTH 2.0",
    outputLabel: "OAUTH SESSIONS",
    pathD: "M125 96 C230 96 270 185 350 185 C430 185 470 96 575 96",
    duration: "4.4s",
  },
  {
    index: 1,
    phaseLabel: "W5 · MEDIA STORAGE",
    outputLabel: "STORAGE BUCKETS",
    pathD: "M145 190 C245 190 285 185 350 185 C415 185 455 190 555 190",
    duration: "3.8s",
  },
  {
    index: 2,
    phaseLabel: "W6-7 · DB SYNC",
    outputLabel: "DOCUMENT DB",
    pathD: "M125 288 C230 288 270 185 350 185 C430 185 470 288 575 288",
    duration: "5.0s",
  },
];

const MODULE_VERIFICATIONS: {
  key: string;
  thread: ThreadIndex | null;
  title: string;
  meta: string;
}[] = [
  { key: "auth", thread: 0, title: "OAuth 2.0", meta: "W1-4 · Google & GitHub" },
  { key: "storage", thread: 1, title: "Media Storage", meta: "W5 · Bucket API + ACL" },
  { key: "db", thread: 2, title: "Database Sync", meta: "W6-7 · Node ↔ Doc Map" },
  { key: "qa", thread: null, title: "PHPUnit + Envs", meta: "W8-9 · Lando/DDEV/Docker" },
];

function ModuleArtwork({
  kind,
}: {
  kind: "users" | "media" | "nodes" | "oauth" | "db";
}) {
  if (kind === "users") {
    return (
      <svg viewBox="0 0 160 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className={styles.developSvg}>
        <rect width="160" height="100" fill="#dde5d9" />
        <circle cx="80" cy="36" r="16" fill="#4f6c54" />
        <path d="M46 86 C46 64 114 64 114 86" fill="#6f8772" />
        <rect x="22" y="14" width="38" height="12" rx="3" fill="#fcfbf5" />
      </svg>
    );
  }
  if (kind === "media") {
    return (
      <svg viewBox="0 0 160 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className={styles.developSvg}>
        <rect width="160" height="100" fill="#e9e2d4" />
        <rect x="24" y="18" width="112" height="64" rx="5" fill="#fcfbf5" stroke="#8b9a85" strokeWidth="2.5" />
        <path d="M36 70 L68 42 L94 62 L114 48 L128 70 Z" fill="#7c947b" />
        <circle cx="54" cy="34" r="7" fill="#a63428" opacity="0.75" />
      </svg>
    );
  }
  if (kind === "nodes") {
    return (
      <svg viewBox="0 0 160 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className={styles.developSvg}>
        <rect width="160" height="100" fill="#f1efe5" />
        <g stroke="#58765e" strokeWidth="2.5" fill="none">
          <rect x="22" y="18" width="116" height="64" rx="4" />
          <path d="M38 38 H122 M38 52 H104 M38 66 H90" />
        </g>
        <path d="M22 11 H138" stroke="#a94c3c" strokeWidth="1.5" />
      </svg>
    );
  }
  if (kind === "oauth") {
    return (
      <svg viewBox="0 0 160 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className={styles.developSvg}>
        <rect width="160" height="100" fill="#2c3e31" />
        <rect x="18" y="16" width="124" height="68" rx="6" fill="#3a5240" stroke="rgba(255,255,255,0.28)" />
        <circle cx="56" cy="50" r="14" fill="#fcfbf5" />
        <rect x="82" y="38" width="44" height="8" rx="4" fill="#b7d3b0" />
        <rect x="82" y="54" width="32" height="7" rx="3.5" fill="rgba(255,255,255,0.45)" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 160 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className={styles.developSvg}>
      <rect width="160" height="100" fill="#e7ebe0" />
      <rect x="22" y="16" width="116" height="18" rx="4" fill="#315f45" />
      <rect x="22" y="41" width="116" height="18" rx="4" fill="#fcfbf5" stroke="#8fa18a" strokeWidth="2" />
      <rect x="22" y="66" width="116" height="18" rx="4" fill="#fcfbf5" stroke="#8fa18a" strokeWidth="2" />
    </svg>
  );
}

const WEEKLY_DOCS = [
  { tag: "W1", kind: "weekly", label: "OAuth Setup", url: "https://docs.google.com/document/d/1eWEPsByuh6juz3m8tkamoyeEH1RX8fKGEMVmPujVaCI/edit?usp=sharing" },
  { tag: "W2-3", kind: "weekly", label: "OAuth Sessions", url: "https://docs.google.com/document/d/1LFGc44OB4POJOAgY6ZcvxjYMZDni4uER3Hr0r2ZClHE/edit?usp=sharing" },
  { tag: "W4-5", kind: "weekly", label: "Media Storage", url: "https://docs.google.com/document/d/1EH5dA49-IgxqxCjckPusqxurs_mYvFSBm_sN_QAxaiM/edit?usp=sharing" },
  { tag: "W6", kind: "weekly", label: "Document DB", url: "https://docs.google.com/document/d/1N3f9LPNSqy2lf8RYsuDNmBfnpoClR28LiSdyKBYubnM/edit?usp=sharing" },
  { tag: "W7", kind: "weekly", label: "DB Event Sync", url: "https://docs.google.com/document/d/165wIYwH4ynDwH7fCamA5N-dOHhG29S3yZMn19ST2Q8U/edit?usp=sharing" },
  { tag: "W8", kind: "weekly", label: "PHPUnit & UI", url: "https://docs.google.com/document/d/1FTTa_SVME2SXMDwyeBS04rDCYpndy4Bl3amP2GgSwSY/edit?usp=sharing" },
  { tag: "W9", kind: "weekly", label: "Final Package", url: "https://docs.google.com/document/d/1acXuqdmsAAiNCB3EhPVmVDPVEqEHGdRhxxA5E05XCqY/edit?usp=sharing" },
  { tag: "MID", kind: "eval", label: "Medium Blog", url: "https://medium.com/@ritesh.davv/appwrite-integration-module-for-drupal-gsoc-2025-mid-term-evaluation-report-6fcebe6e936f" },
  { tag: "DOC", kind: "eval", label: "Mid-Term Guide", url: "https://docs.google.com/document/d/1M8hOkZW0Zd3uu_ptFqM1yN_fEYuN0x2Mch_EDNQ4Ims/edit?usp=sharing" },
  { tag: "FINAL", kind: "eval", label: "Final Walkthrough", url: "https://docs.google.com/document/d/1edpB4i-g3kwrAoHYNLomKzJi6u-Cm29oGM98MWXPt3A/edit?usp=sharing" },
] as const;

type DeliverableId = "oauth" | "storage" | "db" | "qa";

const DELIVERABLES: {
  id: DeliverableId;
  title: string;
  tag: string;
  meta: string;
  items: { label: string; badge: string }[];
}[] = [
  {
    id: "oauth",
    title: "OAuth 2.0",
    tag: "W1-4 · AUTH",
    meta: "Google & GitHub Login",
    items: [
      { label: "Hybrid JS + PHP session flow", badge: "DONE" },
      { label: "field_appwrite_user_id mapping", badge: "MAPPED" },
      { label: "Forced logout-before-login guard", badge: "SAFE" },
    ],
  },
  {
    id: "storage",
    title: "Media Storage",
    tag: "W5 · STORAGE",
    meta: "Bucket API + Drupal Media",
    items: [
      { label: "Real-time file upload & listing UI", badge: "LIVE" },
      { label: "Scoped bucket access control", badge: "ACL" },
      { label: "Integrated Drupal page error logs", badge: "LOGGED" },
    ],
  },
  {
    id: "db",
    title: "Database Sync",
    tag: "W6-7 · DB SYNC",
    meta: "AppwriteDocumentService",
    items: [
      { label: "Event Subscriber: Node -> Doc", badge: "CRUD" },
      { label: "Node ID <-> Document ID table", badge: "SYNCED" },
      { label: "view appwrite documents perms", badge: "RBAC" },
    ],
  },
  {
    id: "qa",
    title: "PHPUnit & Envs",
    tag: "W8-9 · VERIFIED",
    meta: "Lando · DDEV · Docker",
    items: [
      { label: "PHPUnit suite with mock services", badge: "PASS" },
      { label: "Lando, DDEV & Docker verified", badge: "3 ENVS" },
      { label: "Responsive config UI & docs", badge: "SHIPPED" },
    ],
  },
];

function NotebookIllustration() {
  const reactId = useId();
  const prefix = `notebook-${reactId.replace(/:/g, "")}`;
  const ids = {
    cover: `${prefix}-cover`,
    leftPaper: `${prefix}-left-paper`,
    rightPaper: `${prefix}-right-paper`,
    spine: `${prefix}-spine`,
    dots: `${prefix}-dots`,
    leftClip: `${prefix}-left-clip`,
    rightClip: `${prefix}-right-clip`,
  };

  const leftPagePath =
    "M103 31 C255 28 449 31 638 32 C704 33 744 40 768 55 L768 951 C738 962 698 966 645 966 L104 966 C85 966 74 954 74 936 L77 69 C78 47 86 36 103 31 Z";
  const rightPagePath =
    "M769 55 C791 40 832 30 900 29 L1430 29 C1451 29 1462 42 1462 64 L1464 936 C1464 955 1452 966 1433 966 L895 966 C839 966 797 962 769 951 Z";

  return (
    <svg
      className={styles.notebookArtwork}
      viewBox="0 0 1536 1024"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={ids.cover} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#171b1b" />
          <stop offset="0.035" stopColor="#343735" />
          <stop offset="0.5" stopColor="#202421" />
          <stop offset="0.97" stopColor="#343735" />
          <stop offset="1" stopColor="#171b1b" />
        </linearGradient>
        <linearGradient id={ids.leftPaper} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#e7e3d8" />
          <stop offset="0.025" stopColor="#f7f4ea" />
          <stop offset="0.82" stopColor="#f3f0e6" />
          <stop offset="0.97" stopColor="#e9e5d9" />
          <stop offset="1" stopColor="#d8d3c6" />
        </linearGradient>
        <linearGradient id={ids.rightPaper} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#d9d4c7" />
          <stop offset="0.035" stopColor="#f0ede2" />
          <stop offset="0.13" stopColor="#f6f3e9" />
          <stop offset="0.96" stopColor="#f2efe5" />
          <stop offset="1" stopColor="#e4dfd3" />
        </linearGradient>
        <linearGradient id={ids.spine} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#4a473e" stopOpacity="0.05" />
          <stop offset="0.24" stopColor="#5e5749" stopOpacity="0.22" />
          <stop offset="0.5" stopColor="#292923" stopOpacity="0.30" />
          <stop offset="0.76" stopColor="#5a5346" stopOpacity="0.18" />
          <stop offset="1" stopColor="#4a473e" stopOpacity="0.03" />
        </linearGradient>
        <pattern id={ids.dots} width="24" height="24" patternUnits="userSpaceOnUse">
          <circle cx="12" cy="12" r="1.15" fill="#c8c8c8" opacity="0.62" />
        </pattern>
        <clipPath id={ids.leftClip}>
          <path d={leftPagePath} />
        </clipPath>
        <clipPath id={ids.rightClip}>
          <path d={rightPagePath} />
        </clipPath>
      </defs>

      <rect x="70" y="50" width="1412" height="937" rx="34" fill="#282820" opacity="0.09" />
      <rect x="76" y="56" width="1400" height="925" rx="30" fill="#282820" opacity="0.14" />

      <rect x="61" y="40" width="1414" height="933" rx="28" fill={`url(#${ids.cover})`} />
      <path d="M77 67 Q79 47 96 43 L96 957 Q77 954 76 934 Z" fill="#111515" opacity="0.72" />
      <path d="M1452 62 Q1467 65 1468 88 L1468 931 Q1467 952 1450 958 Z" fill="#121615" opacity="0.68" />

      <path d="M75 76 Q76 51 91 45 L96 953 Q79 950 77 931 Z" fill="#d9d3c6" opacity="0.92" />
      <path d="M80 68 Q82 48 99 43 L102 958 Q84 953 82 934 Z" fill="#f4f0e5" opacity="0.72" />
      <path d="M1445 43 Q1461 48 1463 68 L1460 934 Q1458 951 1441 959 Z" fill="#d5d0c4" opacity="0.75" />

      <path d={leftPagePath} transform="translate(0 5)" fill="#6c665a" opacity="0.15" />
      <path d={rightPagePath} transform="translate(0 5)" fill="#6c665a" opacity="0.14" />
      <path d={leftPagePath} fill={`url(#${ids.leftPaper})`} />
      <path d={rightPagePath} fill={`url(#${ids.rightPaper})`} />

      <g clipPath={`url(#${ids.leftClip})`}>
        <rect x="74" y="28" width="695" height="940" fill={`url(#${ids.dots})`} />
        <rect x="74" y="28" width="22" height="940" fill="#9f9888" opacity="0.08" />
      </g>
      <g clipPath={`url(#${ids.rightClip})`}>
        <rect x="768" y="28" width="700" height="940" fill={`url(#${ids.dots})`} />
        <rect x="1443" y="28" width="22" height="940" fill="#8e887b" opacity="0.07" />
      </g>

      <path d="M744 43 C757 39 775 40 790 49 L790 958 C778 966 757 967 744 957 Z" fill={`url(#${ids.spine})`} />
      <path d="M767 48 C763 205 764 405 768 570 C770 727 770 861 768 956" fill="none" stroke="#b6ae9d" strokeWidth="2.2" opacity="0.55" />
      <path d="M772 48 C776 227 775 424 772 594 C771 755 773 865 776 956" fill="none" stroke="#fffdf4" strokeWidth="1.3" opacity="0.48" />
      <path d="M756 45 C751 255 753 755 758 955" fill="none" stroke="#716b5e" strokeWidth="1" opacity="0.23" />

      <path d="M103 31 C255 28 449 31 638 32 C704 33 744 40 768 55" fill="none" stroke="#fffdf4" strokeWidth="2" opacity="0.78" />
      <path d="M769 55 C791 40 832 30 900 29 L1430 29" fill="none" stroke="#fffdf6" strokeWidth="2" opacity="0.72" />
      <path d="M75 918 Q74 951 102 962" fill="none" stroke="#fffaf0" strokeWidth="2" opacity="0.55" />
      <path d="M1437 962 Q1463 957 1464 929" fill="none" stroke="#b8b1a3" strokeWidth="2" opacity="0.42" />
    </svg>
  );
}

export default function NotebookGSoC() {
  const sectionRef = useRef<HTMLElement>(null);
  const journeyRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const cameraRef = useRef<HTMLDivElement>(null);
  const leftPageRef = useRef<HTMLElement>(null);
  const rightPageRef = useRef<HTMLElement>(null);
  const [activeDeliverable, setActiveDeliverable] = useState<DeliverableId>("oauth");
  const [activeThread, setActiveThread] = useState<ThreadIndex | null>(null);

  const activeMeta = activeThread !== null ? DEVELOP_THREADS[activeThread] : null;
  const activeDeliv = DELIVERABLES.find((d) => d.id === activeDeliverable) ?? DELIVERABLES[0];
  const weeklyReports = WEEKLY_DOCS.filter((d) => d.kind === "weekly");
  const evalPubs = WEEKLY_DOCS.filter((d) => d.kind === "eval");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const order: DeliverableId[] = ["oauth", "storage", "db", "qa"];
    const timer = window.setInterval(() => {
      setActiveDeliverable((prev) => order[(order.indexOf(prev) + 1) % order.length]);
    }, 2400);
    return () => window.clearInterval(timer);
  }, []);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const journey = journeyRef.current;
    const pin = pinRef.current;
    const camera = cameraRef.current;
    const leftPage = leftPageRef.current;
    const rightPage = rightPageRef.current;

    if (!section || !journey || !pin || !camera || !leftPage || !rightPage) return;

    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      const media = gsap.matchMedia();

      media.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.set(camera, { transformOrigin: "50% 50%", x: 0, y: 0, scale: 1 });
        gsap.set([leftPage, rightPage], { opacity: 1 });

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: journey,
            start: "top top",
            end: () => `+=${Math.round(window.innerHeight * 3.6)}`,
            pin,
            pinSpacing: true,
            scrub: 0.7,
            anticipatePin: 1,
            fastScrollEnd: true,
            invalidateOnRefresh: true,
          },
        });

        timeline.to(
          camera,
          {
            scale: 1.56,
            x: () => camera.clientWidth * 0.225,
            y: () => window.innerHeight * 0.24,
            ease: "power2.inOut",
            duration: 1.05,
          },
          0,
        );
        timeline.to(rightPage, { opacity: 0.42, ease: "power2.inOut", duration: 0.85 }, 0.15);
        timeline.to(leftPage, { opacity: 1, ease: "power2.inOut", duration: 0.85 }, 0.15);

        timeline.to(
          camera,
          {
            scale: 1.56,
            x: () => camera.clientWidth * 0.225,
            y: () => -camera.clientHeight * 0.32,
            ease: "power2.inOut",
            duration: 0.95,
          },
          1.2,
        );

        timeline.to(
          camera,
          {
            scale: 1.48,
            x: () => -camera.clientWidth * 0.245,
            y: () => window.innerHeight * 0.24,
            ease: "power2.inOut",
            duration: 1.0,
          },
          2.3,
        );
        timeline.to(leftPage, { opacity: 0.42, ease: "power2.inOut", duration: 0.9 }, 2.3);
        timeline.to(rightPage, { opacity: 1, ease: "power2.inOut", duration: 0.9 }, 2.3);

        timeline.to(
          camera,
          {
            scale: 1.52,
            x: () => -camera.clientWidth * 0.245,
            y: () => -camera.clientHeight * 0.36,
            ease: "power2.inOut",
            duration: 1.0,
          },
          3.45,
        );

        timeline.to(camera, { scale: 1, x: 0, y: 0, ease: "power2.inOut", duration: 1.05 }, 4.6);
        timeline.to([leftPage, rightPage], { opacity: 1, ease: "power2.inOut", duration: 0.8 }, 4.6);

        return () => timeline.scrollTrigger?.kill();
      });

      media.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(camera, { clearProps: "transform" });
        gsap.set([leftPage, rightPage], { clearProps: "opacity,visibility,transform" });
      });

      return () => media.revert();
    }, section);

    return () => context.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="gsoc-notebook"
      className={styles.section}
      aria-labelledby="gsoc-notebook-title"
    >
      <div className={styles.paperTexture} aria-hidden="true" />
      <div className={styles.coffeeRing} aria-hidden="true" />
      <VintagePhotoNotes section="from-story" />

      <div className={styles.sectionInner}>
        <header className={styles.sectionHeader}>
          <div className={styles.headingBlock}>
            <div className={styles.sectionEyebrow}>
              <span className={styles.sectionEyebrowDot} aria-hidden="true" />
              <span>OPEN SOURCE EXPERIENCE · MAY - AUG 2025</span>
            </div>
            <h2 id="gsoc-notebook-title">
              <span className={styles.handUnderlineWrap}>
                Google Summer of Code 2025
                <svg
                  className={styles.handUnderline}
                  viewBox="0 0 280 14"
                  fill="none"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M2 9 C65 3, 140 12, 278 5"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              : <br />Drupal Association.
            </h2>
          </div>

          <div>
            <p className={styles.introCopy}>
              Selected as a Google Summer of Code 2025 contributor with Drupal
              Association (mentored by Abhinav Jha and Ujjval Kumar), building the{" "}
              <code>appwrite_integration</code> module across 9 weeks.
            </p>
            <div className={styles.gsocLinks}>
              <a
                href="https://summerofcode.withgoogle.com/archive/2025/projects/5QrB2MPf"
                target="_blank"
                rel="noreferrer"
                className={styles.gsocLinkPrimary}
              >
                GSoC 2025 Archive ↗
              </a>
              <a
                href="https://github.com/riteshdavv/drupal-appwrite"
                target="_blank"
                rel="noreferrer"
                className={styles.gsocLinkSecondary}
              >
                Module Repo ↗
              </a>
              <a
                href="https://gist.github.com/riteshdavv/a4530c8e44162db6a3e3ac64ab8c3b25"
                target="_blank"
                rel="noreferrer"
                className={styles.gsocLinkSecondary}
              >
                Final Report ↗
              </a>
            </div>
          </div>
        </header>

        <div className={styles.notebookJourney} ref={journeyRef}>
          <div className={styles.notebookPin} ref={pinRef}>
            <div className={styles.notebookViewport}>
              <div className={styles.notebookCamera} ref={cameraRef}>
                <NotebookIllustration />

                {/* LEFT PAGE */}
                <article
                  ref={leftPageRef}
                  className={`${styles.pageContent} ${styles.pageContentLeft}`}
                  aria-labelledby="nb-left-heading"
                >
                  <div>
                    <div className={styles.pageMicroHeader}>
                      <span>APPWRITE_INTEGRATION · DRUPAL 10</span>
                      <span>PAGE 01</span>
                    </div>

                    <div className={styles.pageStageMeta}>
                      <span className={styles.handBoxMeta}>01 · SYSTEM &amp; 9-WEEK LOG</span>
                      <span>WEEKS 1 TO 9</span>
                    </div>

                    <h3 id="nb-left-heading">From OAuth to full-stack CMS sync.</h3>
                    <p className={styles.pageIntro}>
                      Hover or tap any module card to trace how Drupal 10 inputs flow
                      through the Appwrite integration bridge.
                    </p>
                  </div>

                  <div>
                    <div className={styles.morphTopline}>
                      <span>APPWRITE_INTEGRATION FLOW</span>
                      <span className={styles.morphLiveDot}>
                        ● &nbsp;{activeMeta ? activeMeta.phaseLabel : "IN MOTION"}
                      </span>
                    </div>

                    <div
                      className={styles.morphStage}
                      onMouseLeave={() => setActiveThread(null)}
                    >
                      <div className={styles.morphStageLabels} aria-hidden="true">
                        <span>DRUPAL 10 INPUTS</span>
                        <span>APPWRITE OUTPUTS</span>
                      </div>

                      <svg className={styles.morphThreads} viewBox="0 0 700 380" preserveAspectRatio="none" aria-hidden="true">
                        {DEVELOP_THREADS.map((thread) => {
                          const isHighlighted = activeThread === thread.index;
                          const isDimmed = activeThread !== null && !isHighlighted;
                          return (
                            <g
                              key={thread.index}
                              className={`${isHighlighted ? styles.threadActive : ""} ${isDimmed ? styles.threadDimmed : ""}`}
                            >
                              <path id={`gsoc-thread-${thread.index}`} d={thread.pathD} />
                              <circle r={isHighlighted ? "5" : "3.6"} className={styles.threadPulse}>
                                <animateMotion dur={thread.duration} repeatCount="indefinite">
                                  <mpath href={`#gsoc-thread-${thread.index}`} />
                                </animateMotion>
                              </circle>
                            </g>
                          );
                        })}
                      </svg>

                      <div className={styles.orbitRing} aria-hidden="true" />
                      <div className={styles.orbitRingTwo} aria-hidden="true" />

                      <div className={styles.sourceOrbit}>
                        <button
                          type="button"
                          onMouseEnter={() => setActiveThread(0)}
                          onFocus={() => setActiveThread(0)}
                          onClick={() => setActiveThread((prev) => (prev === 0 ? null : 0))}
                          className={`${styles.sourceCard} ${styles.sourceCardOne} ${activeThread === 0 ? styles.cardHighlighted : ""} ${activeThread !== null && activeThread !== 0 ? styles.cardDimmed : ""}`}
                        >
                          <span className={styles.sourceThumb}><ModuleArtwork kind="users" /></span>
                          <small>DRUPAL USERS</small>
                        </button>
                        <button
                          type="button"
                          onMouseEnter={() => setActiveThread(1)}
                          onFocus={() => setActiveThread(1)}
                          onClick={() => setActiveThread((prev) => (prev === 1 ? null : 1))}
                          className={`${styles.sourceCard} ${styles.sourceCardTwo} ${activeThread === 1 ? styles.cardHighlighted : ""} ${activeThread !== null && activeThread !== 1 ? styles.cardDimmed : ""}`}
                        >
                          <span className={styles.sourceThumb}><ModuleArtwork kind="media" /></span>
                          <small>DRUPAL MEDIA</small>
                        </button>
                        <button
                          type="button"
                          onMouseEnter={() => setActiveThread(2)}
                          onFocus={() => setActiveThread(2)}
                          onClick={() => setActiveThread((prev) => (prev === 2 ? null : 2))}
                          className={`${styles.sourceCard} ${styles.sourceCardThree} ${activeThread === 2 ? styles.cardHighlighted : ""} ${activeThread !== null && activeThread !== 2 ? styles.cardDimmed : ""}`}
                        >
                          <span className={styles.sourceThumb}><ModuleArtwork kind="nodes" /></span>
                          <small>DRUPAL NODES</small>
                        </button>
                      </div>

                      <div className={styles.morphCore}>
                        <span className={styles.coreDial} aria-hidden="true" />
                        <span>DRUPAL</span>
                        <b>✳</b>
                        <small>{activeMeta ? activeMeta.outputLabel : "APPWRITE"}</small>
                      </div>

                      <div className={styles.outputOrbit}>
                        <button
                          type="button"
                          onMouseEnter={() => setActiveThread(0)}
                          onFocus={() => setActiveThread(0)}
                          onClick={() => setActiveThread((prev) => (prev === 0 ? null : 0))}
                          className={`${styles.outputCard} ${styles.outputCardOne} ${activeThread === 0 ? styles.cardHighlighted : ""} ${activeThread !== null && activeThread !== 0 ? styles.cardDimmed : ""}`}
                        >
                          <span className={styles.outputThumb}><ModuleArtwork kind="oauth" /></span>
                          <small>OAUTH 2.0</small>
                        </button>
                        <button
                          type="button"
                          onMouseEnter={() => setActiveThread(1)}
                          onFocus={() => setActiveThread(1)}
                          onClick={() => setActiveThread((prev) => (prev === 1 ? null : 1))}
                          className={`${styles.outputCard} ${styles.outputCardTwo} ${activeThread === 1 ? styles.cardHighlighted : ""} ${activeThread !== null && activeThread !== 1 ? styles.cardDimmed : ""}`}
                        >
                          <span className={styles.outputCampaign}>
                            <i>SCOPED<br />BUCKET<br />STORAGE.</i>
                            <em>MEDIA API</em>
                          </span>
                          <small>BUCKETS</small>
                        </button>
                        <button
                          type="button"
                          onMouseEnter={() => setActiveThread(2)}
                          onFocus={() => setActiveThread(2)}
                          onClick={() => setActiveThread((prev) => (prev === 2 ? null : 2))}
                          className={`${styles.outputCard} ${styles.outputCardThree} ${activeThread === 2 ? styles.cardHighlighted : ""} ${activeThread !== null && activeThread !== 2 ? styles.cardDimmed : ""}`}
                        >
                          <span className={styles.outputThumb}><ModuleArtwork kind="db" /></span>
                          <small>DOCUMENT DB</small>
                        </button>
                      </div>

                      <div className={styles.morphWord}>We bridge the stack.</div>
                    </div>

                    <div className={styles.portalChipsGrid} role="group" aria-label="Module deliverables">
                      {MODULE_VERIFICATIONS.map((item) => {
                        const isActive = item.thread !== null && activeThread === item.thread;
                        return (
                          <button
                            key={item.key}
                            type="button"
                            onClick={() =>
                              setActiveThread((prev) =>
                                item.thread === null ? null : prev === item.thread ? null : item.thread,
                              )
                            }
                            className={`${styles.portalChipBtn} ${isActive ? styles.portalChipBtnActive : ""}`}
                          >
                            <span>
                              <b>{item.title}</b>
                              <small>{item.meta}</small>
                            </span>
                            <span className={styles.portalChipCheck}>✓</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className={styles.pageOneFoot}>
                    <div className={styles.assetCaption}>
                      <span>01</span> OAUTH <i /> <span>02</span> STORAGE <i /> <span>03</span> DB SYNC
                    </div>
                    <span className={styles.handMarginNote} aria-hidden="true">
                      tested on Lando, DDEV &amp; Docker ✓
                    </span>
                  </div>
                </article>

                {/* RIGHT PAGE */}
                <article
                  ref={rightPageRef}
                  className={`${styles.pageContent} ${styles.pageContentRight}`}
                  aria-labelledby="nb-right-heading"
                >
                  <div>
                    <div className={styles.pageMicroHeader}>
                      <span>SHIPPED DELIVERABLES &amp; DOCS</span>
                      <span>PAGE 02</span>
                    </div>

                    <div className={styles.pageStageMeta}>
                      <span className={styles.handBoxMeta}>02 · VERIFIED &amp; PACKAGED</span>
                      <span>LANDO · DDEV · DOCKER</span>
                    </div>

                    <h3 id="nb-right-heading">Tested, documented, and shipped.</h3>
                    <p className={styles.pageIntro}>
                      Inspect each verified deliverable in the portal below or browse the
                      weekly engineering reports and evaluation docs.
                    </p>
                  </div>

                  <div>
                    <div className={styles.portalShell}>
                      <div className={styles.portalHead}>
                        <strong>appwrite_integration</strong>
                        <span>GSOC 2025 · DRUPAL 10</span>
                      </div>

                      <div className={styles.portalWorkspace}>
                        <div className={styles.portalViewport}>
                          <div className={styles.viewportTop}>
                            <span>{activeDeliv.tag}</span>
                            <span className={styles.viewportColophon}>VERIFIED</span>
                          </div>

                          <div className={styles.viewportScreen}>
                            <ul className={styles.screenList}>
                              {activeDeliv.items.map((row) => (
                                <li key={row.label}>
                                  <span>{row.label}</span>
                                  <em>{row.badge}</em>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className={styles.viewportFoot}>
                            <div>
                              <strong>{activeDeliv.title}</strong>
                              <small>{activeDeliv.meta}</small>
                            </div>
                            <span className={styles.viewportVerified}>✓ Verified</span>
                          </div>
                        </div>

                        <div className={styles.portalCards} role="group" aria-label="GSoC deliverables">
                          {DELIVERABLES.map((item) => {
                            const isSelected = activeDeliverable === item.id;
                            return (
                              <button
                                key={item.id}
                                type="button"
                                onClick={() => setActiveDeliverable(item.id)}
                                aria-pressed={isSelected}
                                className={`${styles.portalCard} ${isSelected ? styles.portalCardActive : ""}`}
                              >
                                <span className={styles.portalCardText}>
                                  <b>{item.title}</b>
                                  <small>{item.tag}</small>
                                </span>
                                <em className={styles.portalCardCheck}>{isSelected ? "●" : "↗"}</em>
                                {isSelected && <span className={styles.portalCardProgress} key={item.id} aria-hidden="true" />}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className={styles.portalLaunchBar}>
                        <span className={styles.launchMeta}>Walkthrough demos &amp; source</span>
                        <div className={styles.launchActions}>
                          <a
                            href="https://drive.google.com/drive/folders/11vahfSDrYrMhY2ISYNtwfB8Dn5vSSBdT?usp=sharing"
                            target="_blank"
                            rel="noreferrer"
                            className={styles.launchBtnPrimary}
                          >
                            Demo Videos ↗
                          </a>
                          <a
                            href="https://github.com/riteshdavv/drupal-appwrite"
                            target="_blank"
                            rel="noreferrer"
                            className={styles.launchBtnSecondary}
                          >
                            Repo ↗
                          </a>
                        </div>
                      </div>
                    </div>

                    <div className={styles.reportsBox}>
                      <div className={styles.reportsHeader}>
                        <span>PUBLISHED BY RITESH · BLOG, DOCS &amp; WEEKLY LOGS</span>
                        <span className={styles.reportsHint}>click any to read</span>
                      </div>

                      <div className={styles.featuredPubsGrid}>
                        {evalPubs.map((pub) => (
                          <a
                            key={pub.tag}
                            href={pub.url}
                            target="_blank"
                            rel="noreferrer"
                            className={styles.featuredPubCard}
                          >
                            <span className={styles.pubSourceTag}>
                              {pub.tag === "MID" ? "MEDIUM ARTICLE" : "GOOGLE DOC"}
                            </span>
                            <strong>{pub.label}</strong>
                            <span className={styles.pubCta}>Read ↗</span>
                          </a>
                        ))}
                      </div>

                      <div className={styles.weeklyLabel}>WEEKLY ENGINEERING REPORTS (GOOGLE DOCS)</div>
                      <div className={styles.weeklyPillsRow}>
                        {weeklyReports.map((doc) => (
                          <a
                            key={doc.tag}
                            href={doc.url}
                            target="_blank"
                            rel="noreferrer"
                            className={styles.weeklyPill}
                          >
                            <b>{doc.tag}</b>
                            <span>{doc.label} ↗</span>
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className={styles.pageOneFoot}>
                    <div className={styles.processTags} style={{ marginTop: 0, borderTop: 0, paddingTop: 0 }}>
                      <span>PHP 8</span>
                      <i />
                      <span>DRUPAL 10</span>
                      <i />
                      <span>APPWRITE SDK</span>
                    </div>
                    <span className={styles.handMarginNote} aria-hidden="true">
                      mentored by Abhinav Jha &amp; Ujjval Kumar
                    </span>
                  </div>
                </article>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.deskTransition} aria-hidden="true">
          <span className={styles.deskTransitionText}>next on the desk: shipped projects</span>
          <svg className={styles.deskTransitionArrow} viewBox="0 0 460 155" fill="none">
            <path
              d="M446 14 C382 12, 310 38, 248 64 C178 93, 108 106, 22 141"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <path
              d="M44 123 C33 131, 24 137, 17 142 C28 143, 39 145, 51 149"
              stroke="currentColor"
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}
