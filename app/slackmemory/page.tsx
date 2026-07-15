/* eslint-disable @next/next/no-img-element */
"use client";

import { motion, useInView, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { useRef, useState, useEffect, useCallback } from "react";

// ─── Tokens ───────────────────────────────────────────────────────────────────
const T = {
    amber: "#9D7238",
    amberLight: "#C4944A",
    amberDim: "rgba(157,114,56,0.15)",
    dark: "#1C1410",
    darkMid: "#2A1F17",
    cream: "#FFF5E6",
    creamMid: "#FDF0DC",
    textDark: "#2D241C",
    textMid: "#4A3728",
    textGray: "#6B6B6B",
    textMuted: "#999999",
    serif: "'Playfair Display', serif",
    sans: "'Inter', sans-serif",
};

// ─── Variants ─────────────────────────────────────────────────────────────────
const ease = [0.22, 1, 0.36, 1] as const;
const FU = { hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease } } };
const FL = { hidden: { opacity: 0, x: -40 }, visible: { opacity: 1, x: 0, transition: { duration: 0.65, ease } } };
const FR = { hidden: { opacity: 0, x: 40 }, visible: { opacity: 1, x: 0, transition: { duration: 0.65, ease } } };
const SI = { hidden: { opacity: 0, scale: 0.93 }, visible: { opacity: 1, scale: 1, transition: { duration: 0.7, ease } } };
const SC = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.05 } } };

// ─── Helpers ──────────────────────────────────────────────────────────────────
function fmt(s: number) {
    if (!isFinite(s)) return "0:00";
    return `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
}

function TypewriterText({ text, delay = 0 }: { text: string; delay?: number }) {
    const [d, setD] = useState("");
    const [cursor, setCursor] = useState(true);
    useEffect(() => {
        const t = setTimeout(() => {
            let i = 0;
            const iv = setInterval(() => { i <= text.length ? setD(text.slice(0, i++)) : clearInterval(iv); }, 70);
            return () => clearInterval(iv);
        }, delay);
        return () => clearTimeout(t);
    }, [text, delay]);
    useEffect(() => { const id = setInterval(() => setCursor(p => !p), 530); return () => clearInterval(id); }, []);
    return <span>{d}<span className="inline-block w-0.5 h-4 ml-0.5 -mb-0.5" style={{ backgroundColor: cursor ? T.amber : "transparent", transition: "background-color .1s" }} /></span>;
}

function Counter({ to, suffix = "", prefix = "" }: { to: number; suffix?: string; prefix?: string }) {
    const ref = useRef<HTMLSpanElement>(null);
    const inView = useInView(ref, { once: true });
    const [v, setV] = useState(0);
    useEffect(() => {
        if (!inView) return;
        let s = 0; const dur = 1600; const step = 16; const inc = to / (dur / step);
        const id = setInterval(() => { s += inc; if (s >= to) { setV(to); clearInterval(id); } else setV(Math.floor(s)); }, step);
        return () => clearInterval(id);
    }, [inView, to]);
    return <span ref={ref}>{prefix}{v}{suffix}</span>;
}

// ─── Video Player ─────────────────────────────────────────────────────────────
function VideoPlayer() {
    const cRef = useRef<HTMLDivElement>(null);
    const vRef = useRef<HTMLVideoElement>(null);
    const pRef = useRef<HTMLDivElement>(null);
    const hideRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const [playing, setPlaying] = useState(false);
    const [cur, setCur] = useState(0);
    const [dur, setDur] = useState(0);
    const [vol, setVol] = useState(1);
    const [muted, setMuted] = useState(true);
    const [fs, setFs] = useState(false);
    const [show, setShow] = useState(true);
    const [dragging, setDragging] = useState(false);
    const [hoverT, setHoverT] = useState<number | null>(null);
    const [hoverX, setHoverX] = useState(0);

    const resetHide = useCallback(() => {
        setShow(true);
        if (hideRef.current) clearTimeout(hideRef.current);
        hideRef.current = setTimeout(() => setShow(false), 3200);
    }, []);

    useEffect(() => {
        const v = vRef.current; if (!v) return;
        const onTime = () => { if (!dragging) setCur(v.currentTime); };
        const onMeta = () => setDur(v.duration);
        const onPlay = () => { setPlaying(true); resetHide(); };
        const onPause = () => { setPlaying(false); setShow(true); if (hideRef.current) clearTimeout(hideRef.current); };
        v.addEventListener("timeupdate", onTime); v.addEventListener("loadedmetadata", onMeta);
        v.addEventListener("play", onPlay); v.addEventListener("pause", onPause);
        return () => { v.removeEventListener("timeupdate", onTime); v.removeEventListener("loadedmetadata", onMeta); v.removeEventListener("play", onPlay); v.removeEventListener("pause", onPause); };
    }, [dragging, resetHide]);

    useEffect(() => { const h = () => setFs(!!document.fullscreenElement); document.addEventListener("fullscreenchange", h); return () => document.removeEventListener("fullscreenchange", h); }, []);

    const togglePlay = () => { const v = vRef.current; if (!v) return; v.paused ? v.play() : v.pause(); };
    const toggleMute = () => { const v = vRef.current; if (!v) return; v.muted = !v.muted; setMuted(v.muted); };

    const seekTo = useCallback((cx: number) => {
        const bar = pRef.current; const v = vRef.current;
        if (!bar || !v || !dur) return;
        const pct = Math.max(0, Math.min(1, (cx - bar.getBoundingClientRect().left) / bar.offsetWidth));
        v.currentTime = pct * dur; setCur(pct * dur);
    }, [dur]);

    const onMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
        setDragging(true); seekTo(e.clientX);
        const move = (ev: MouseEvent) => seekTo(ev.clientX);
        const up = () => { setDragging(false); window.removeEventListener("mousemove", move); window.removeEventListener("mouseup", up); };
        window.addEventListener("mousemove", move); window.addEventListener("mouseup", up);
    };

    const onHover = (e: React.MouseEvent<HTMLDivElement>) => {
        const bar = pRef.current; if (!bar || !dur) return;
        const pct = Math.max(0, Math.min(1, (e.clientX - bar.getBoundingClientRect().left) / bar.offsetWidth));
        setHoverT(pct * dur); setHoverX(e.clientX - bar.getBoundingClientRect().left);
    };

    const pct = dur ? (cur / dur) * 100 : 0;

    return (
        <div ref={cRef} className="relative w-full overflow-hidden rounded-3xl cursor-pointer select-none"
            style={{ backgroundColor: "#0a0705", boxShadow: "0 40px 120px -20px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.04)" }}
            onMouseMove={resetHide} onMouseEnter={() => setShow(true)} onMouseLeave={() => { if (playing) setShow(false); setHoverT(null); }}
            onClick={togglePlay}>
            <video ref={vRef} src="/SlackMemory.mp4" muted={muted} loop playsInline className="w-full h-auto block" />

            {/* Big centre play */}
            <AnimatePresence>
                {!playing && (
                    <motion.div key="bp" initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.6 }} transition={{ duration: 0.22 }}
                        className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <div className="w-24 h-24 rounded-full flex items-center justify-center"
                            style={{ backgroundColor: "rgba(157,114,56,0.92)", backdropFilter: "blur(12px)", boxShadow: "0 0 60px rgba(157,114,56,0.6)" }}>
                            <span className="material-icons-round text-white" style={{ fontSize: 44 }}>play_arrow</span>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Controls */}
            <AnimatePresence>
                {show && (
                    <motion.div key="ctrl" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} transition={{ duration: 0.2 }}
                        className="absolute bottom-0 left-0 right-0 px-6 pb-5 pt-16"
                        style={{ background: "linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.3) 60%, transparent 100%)" }}
                        onClick={e => e.stopPropagation()}>

                        {/* Progress */}
                        <div className="relative mb-4 py-2 cursor-pointer group/bar"
                            ref={pRef} onClick={e => seekTo(e.clientX)} onMouseDown={onMouseDown} onMouseMove={onHover} onMouseLeave={() => setHoverT(null)}>
                            <AnimatePresence>
                                {hoverT !== null && (
                                    <motion.div initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                                        className="absolute bottom-8 px-2.5 py-1 rounded-lg text-xs font-semibold pointer-events-none text-white"
                                        style={{ left: Math.max(24, Math.min(hoverX - 18, (pRef.current?.clientWidth ?? 300) - 48)), backgroundColor: T.amber, fontSize: 11 }}>
                                        {fmt(hoverT)}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                            <div className="w-full rounded-full transition-all duration-150"
                                style={{ height: "3px", backgroundColor: "rgba(255,255,255,0.2)" }}>
                                <div className="h-full rounded-full relative" style={{ width: `${pct}%`, backgroundColor: T.amber, transition: dragging ? "none" : undefined }}>
                                    <div className="absolute right-0 top-1/2 w-3.5 h-3.5 rounded-full shadow-lg opacity-0 group-hover/bar:opacity-100 transition-opacity"
                                        style={{ backgroundColor: T.amber, transform: "translate(50%,-50%)", boxShadow: `0 0 8px ${T.amber}` }} />
                                </div>
                            </div>
                        </div>

                        {/* Bottom row */}
                        <div className="flex items-center gap-4">
                            <motion.button onClick={togglePlay} whileTap={{ scale: 0.85 }} className="text-white" style={{ background: "none", border: "none", padding: 0, cursor: "pointer" }} aria-label={playing ? "Pause" : "Play"}>
                                <span className="material-icons-round" style={{ fontSize: 30 }}>{playing ? "pause" : "play_arrow"}</span>
                            </motion.button>
                            <div className="flex items-center gap-2 group/vol">
                                <motion.button onClick={toggleMute} whileTap={{ scale: 0.85 }} className="text-white" style={{ background: "none", border: "none", padding: 0, cursor: "pointer" }}>
                                    <span className="material-icons-round" style={{ fontSize: 22 }}>{muted || vol === 0 ? "volume_off" : vol < 0.5 ? "volume_down" : "volume_up"}</span>
                                </motion.button>
                                <div className="overflow-hidden transition-all duration-200 w-0 group-hover/vol:w-20">
                                    <input type="range" min={0} max={1} step={0.02} value={muted ? 0 : vol}
                                        onChange={e => { const n = +e.target.value; const v = vRef.current; if (!v) return; v.volume = n; v.muted = n === 0; setVol(n); setMuted(n === 0); }}
                                        className="w-20 cursor-pointer" style={{ accentColor: T.amber }} />
                                </div>
                            </div>
                            <span className="text-xs font-medium tabular-nums" style={{ color: "rgba(255,255,255,0.7)", fontFamily: T.sans }}>
                                {fmt(cur)} / {fmt(dur)}
                            </span>
                            <div className="flex-1" />
                            <motion.button onClick={() => { const el = cRef.current; if (!el) return; document.fullscreenElement ? document.exitFullscreen() : el.requestFullscreen(); }}
                                whileTap={{ scale: 0.85 }} className="text-white" style={{ background: "none", border: "none", padding: 0, cursor: "pointer" }}>
                                <span className="material-icons-round" style={{ fontSize: 22 }}>{fs ? "fullscreen_exit" : "fullscreen"}</span>
                            </motion.button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function SlackMemoryPage() {
    const { scrollY } = useScroll();
    const navBg = useTransform(scrollY, [0, 80], ["rgba(255,245,230,0)", "rgba(255,245,230,0.85)"]);
    const navBlur = useTransform(scrollY, [0, 80], ["blur(0px)", "blur(20px)"]);

    const heroRef = useRef(null);
    const statsRef = useRef(null);
    const videoRef = useRef(null);
    const previewRef = useRef(null);
    const featuresRef = useRef(null);
    const stepsRef = useRef(null);
    const benefitsRef = useRef(null);
    const ctaRef = useRef(null);

    const inHero = useInView(heroRef, { once: true, margin: "-60px" });
    const inStats = useInView(statsRef, { once: true, margin: "-60px" });
    const inVideo = useInView(videoRef, { once: true, margin: "-80px" });
    const inPreview = useInView(previewRef, { once: true, margin: "-80px" });
    const inFeatures = useInView(featuresRef, { once: true, margin: "-60px" });
    const inSteps = useInView(stepsRef, { once: true, margin: "-60px" });
    const inBenefits = useInView(benefitsRef, { once: true, margin: "-60px" });
    const inCta = useInView(ctaRef, { once: true, margin: "-60px" });

    return (
        <div className="min-h-screen overflow-x-hidden" style={{ backgroundColor: T.cream, color: T.textDark, fontFamily: T.sans }}>

            {/* ════ NAV ════════════════════════════════════════════════════════ */}
            <motion.nav className="fixed top-0 left-0 right-0 z-50 border-b"
                initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
                style={{ backgroundColor: navBg, backdropFilter: navBlur, borderColor: "rgba(157,114,56,0.1)" } as never}>
                <div className="flex items-center justify-between px-5 md:px-8 lg:px-16 py-4 max-w-screen-2xl mx-auto">
                    <motion.div className="flex items-center gap-2.5" whileHover={{ scale: 1.02 }} transition={{ type: "spring", stiffness: 400, damping: 17 }}>
                        <motion.img src="/icon48.png" alt="SM" className="w-7 h-7"
                            animate={{ rotate: [0, -6, 6, 0] }} transition={{ duration: 3, repeat: Infinity, repeatDelay: 7 }} />
                        <span className="font-bold text-xl" style={{ fontFamily: T.serif }}>Slack Memory</span>
                    </motion.div>
                    <div className="hidden md:flex items-center gap-8 text-sm font-medium" style={{ color: T.textGray }}>
                        {["Demo", "Features", "How it works"].map(l => (
                            <motion.a key={l} href={`#${l.toLowerCase().replace(/ /g, "-")}`}
                                className="no-underline transition-colors hover:text-amber-700" style={{ color: T.textGray }}
                                whileHover={{ color: T.amber }}>{l}</motion.a>
                        ))}
                    </div>
                    <motion.a href="/slackmemory-extension.zip" download="slackmemory-extension.zip"
                        className="no-underline text-xs md:text-sm font-semibold px-4 md:px-5 py-2 md:py-2.5 rounded-xl flex items-center gap-1.5"
                        style={{ backgroundColor: T.amber, color: "#fff", boxShadow: "0 4px 16px rgba(157,114,56,0.35)" }}
                        whileHover={{ scale: 1.04, boxShadow: "0 8px 28px rgba(157,114,56,0.5)" }} whileTap={{ scale: 0.97 }}
                        transition={{ type: "spring", stiffness: 400, damping: 17 }}>
                        <span className="material-icons-round text-sm">download</span>
                        <span className="hidden sm:inline">Download Free</span>
                        <span className="sm:hidden">Download</span>
                    </motion.a>
                </div>
            </motion.nav>

            {/* ════ HERO ═══════════════════════════════════════════════════════ */}
            <section ref={heroRef} className="relative min-h-screen flex flex-col justify-center items-center text-center overflow-hidden pt-24 pb-12 px-5 md:px-8">
                {/* Background blobs */}
                <motion.div className="absolute top-0 left-1/4 w-[700px] h-[700px] rounded-full pointer-events-none"
                    style={{ background: "radial-gradient(ellipse, rgba(157,114,56,0.14) 0%, transparent 70%)" }}
                    animate={{ x: [0, 30, 0], y: [0, -20, 0], scale: [1, 1.1, 1] }} transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }} />
                <motion.div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] rounded-full pointer-events-none"
                    style={{ background: "radial-gradient(ellipse, rgba(157,114,56,0.09) 0%, transparent 70%)" }}
                    animate={{ x: [0, -20, 0], y: [0, 25, 0], scale: [1, 1.12, 1] }} transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", delay: 2 }} />

                <motion.div initial="hidden" animate={inHero ? "visible" : "hidden"} variants={SC} className="relative max-w-5xl mx-auto">
                    {/* Eyebrow */}
                    <motion.div variants={FU} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border mb-6 text-xs md:text-sm font-semibold"
                        style={{ backgroundColor: "rgba(157,114,56,0.07)", borderColor: "rgba(157,114,56,0.2)", color: T.amber }}>
                        <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: T.amber, boxShadow: `0 0 6px ${T.amber}`, animation: "pulse 1.5s infinite" }} />
                        <span className="hidden sm:inline">Chrome Extension &nbsp;·&nbsp; Manifest V3 &nbsp;·&nbsp; TypeScript + React</span>
                        <span className="sm:hidden">Chrome Extension · MV3 · TypeScript</span>
                    </motion.div>

                    {/* Headline */}
                    <motion.h1 variants={FU}
                        className="font-black leading-[1.08] mb-6 tracking-tight"
                        style={{ fontFamily: T.serif, color: T.textMid, fontSize: "clamp(2rem, 5.5vw, 4.5rem)" }}>
                        Find any file.<br />
                        <span style={{ color: T.amber }}>Across every workspace.</span><br />
                        In seconds.
                    </motion.h1>

                    <motion.p variants={FU} className="text-base md:text-lg leading-relaxed mb-8 max-w-2xl mx-auto" style={{ color: T.textGray }}>
                        The missing search layer for freelancers and agencies. One search box indexes all your Slack workspaces locally — sub-100ms results, zero server costs, forever.
                    </motion.p>

                    <motion.div variants={FU} className="flex flex-col sm:flex-row gap-3 justify-center items-stretch sm:items-center">
                        <motion.a href="/slackmemory-extension.zip" download="slackmemory-extension.zip"
                            className="no-underline font-bold py-4 px-8 rounded-2xl flex items-center justify-center gap-2.5 text-base"
                            style={{ backgroundColor: T.amber, color: "#fff", boxShadow: "0 12px 40px -8px rgba(157,114,56,0.55)" }}
                            whileHover={{ scale: 1.04, boxShadow: "0 20px 56px -8px rgba(157,114,56,0.65)" }} whileTap={{ scale: 0.97 }}
                            transition={{ type: "spring", stiffness: 400, damping: 17 }}>
                            <motion.span className="material-icons-round" style={{ display: "inline-block" }} animate={{ y: [0, -4, 0] }} transition={{ duration: 0.5, repeat: Infinity, ease: "easeInOut", type: "tween" }}>download</motion.span>
                            Download — Free
                        </motion.a>
                        <motion.a href="#demo" className="no-underline font-semibold py-4 px-8 rounded-2xl flex items-center justify-center gap-2.5 text-base border"
                            style={{ backgroundColor: "transparent", color: T.textMid, borderColor: "rgba(157,114,56,0.25)" }}
                            whileHover={{ backgroundColor: "rgba(157,114,56,0.07)", borderColor: "rgba(157,114,56,0.45)" }} whileTap={{ scale: 0.97 }} transition={{ duration: 0.2 }}>
                            <span className="material-icons-round" style={{ color: T.amber, fontSize: 22 }}>play_circle</span>
                            Watch Demo
                        </motion.a>
                    </motion.div>

                    {/* Scroll cue */}
                    <motion.div variants={FU} className="mt-12 md:mt-16 flex flex-col items-center gap-2" style={{ color: T.textMuted }}>
                        <span className="text-xs font-medium tracking-widest uppercase">Scroll to explore</span>
                        <motion.span className="material-icons-round" animate={{ y: [0, 6, 0] }} transition={{ duration: 1.4, repeat: Infinity }}>keyboard_arrow_down</motion.span>
                    </motion.div>
                </motion.div>
            </section>

            {/* ════ STATS STRIP ════════════════════════════════════════════════ */}
            <motion.section ref={statsRef} initial="hidden" animate={inStats ? "visible" : "hidden"} variants={SC}
                className="py-14 md:py-20 px-5 md:px-8 lg:px-16" style={{ backgroundColor: T.dark }}>
                <div className="max-w-screen-xl mx-auto">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-8">
                        {[
                            { num: <><Counter to={100} suffix="ms" /></>, sub: "average search latency", icon: "bolt" },
                            { num: <><Counter to={500} suffix="+" /></>, sub: "files indexed per workspace", icon: "folder_open" },
                            { num: "$0", sub: "server cost — forever", icon: "savings" },
                        ].map((s, i) => (
                            <motion.div key={i} variants={FU} transition={{ delay: i * 0.12 }}
                                className="flex flex-col items-center text-center px-4 py-4 rounded-2xl"
                                style={{ borderTop: i > 0 ? "1px solid rgba(255,255,255,0.06)" : undefined }}>
                                <span className="material-icons-round mb-3" style={{ color: T.amber, fontSize: 32 }}>{s.icon}</span>
                                <div className="font-black mb-1.5" style={{ fontFamily: T.serif, color: "#fff", fontSize: "clamp(2rem, 4vw, 3.5rem)", lineHeight: 1 }}>{s.num}</div>
                                <div className="text-xs md:text-sm font-medium tracking-wide" style={{ color: "rgba(255,255,255,0.4)" }}>{s.sub}</div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </motion.section>

            {/* ════ VIDEO ══════════════════════════════════════════════════════ */}
            <motion.section id="demo" ref={videoRef} initial="hidden" animate={inVideo ? "visible" : "hidden"} variants={SC}
                className="py-14 md:py-24 px-5 md:px-8 lg:px-16">
                <div className="max-w-screen-xl mx-auto">
                    <motion.p variants={FU} className="text-sm font-bold tracking-widest uppercase text-center mb-4" style={{ color: T.amber }}>See it in action</motion.p>
                    <motion.h2 variants={FU} className="font-black text-center mb-4 tracking-tight" style={{ fontFamily: T.serif, color: T.textMid, fontSize: "clamp(2rem, 4vw, 3.5rem)" }}>
                        One search box. Every workspace.
                    </motion.h2>
                    <motion.p variants={FU} className="text-lg text-center mb-12 max-w-xl mx-auto" style={{ color: T.textGray }}>
                        Watch how Slack Memory finds files across three different workspaces in under a second.
                    </motion.p>
                    <motion.div variants={SI}>
                        <VideoPlayer />
                    </motion.div>
                </div>
            </motion.section>

            {/* ════ APP PREVIEW (split) ═════════════════════════════════════ */}
            <motion.section ref={previewRef} initial="hidden" animate={inPreview ? "visible" : "hidden"} variants={SC}
                className="py-14 md:py-24 px-5 md:px-8 lg:px-16" style={{ backgroundColor: T.creamMid }}>
                <div className="max-w-screen-xl mx-auto grid md:grid-cols-2 gap-10 lg:gap-24 items-center">
                    {/* Text side */}
                    <div>
                        <motion.p variants={FL} className="text-sm font-bold tracking-widest uppercase mb-4" style={{ color: T.amber }}>The interface</motion.p>
                        <motion.h2 variants={FL} className="font-black mb-6 tracking-tight" style={{ fontFamily: T.serif, color: T.textMid, fontSize: "clamp(2rem, 3.5vw, 3rem)" }}>
                            Clean, fast,<br />distraction-free.
                        </motion.h2>
                        <motion.p variants={FL} className="text-lg leading-relaxed mb-8" style={{ color: T.textGray }}>
                            Every pixel serves a purpose. No cluttered sidebars, no complicated settings — just your files, instantly searchable across every workspace you&apos;ve connected.
                        </motion.p>
                        <motion.div variants={FL} className="space-y-4">
                            {["Search by name, sender, or workspace", "One-click open in Slack", "File type icons for instant recognition", "Results in under 100ms"].map((f, i) => (
                                <motion.div key={i} className="flex items-center gap-3"
                                    initial={{ opacity: 0, x: -20 }} animate={inPreview ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.4 + i * 0.1, ease }}>
                                    <div className="w-6 h-6 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: T.amber }}>
                                        <span className="material-icons-round text-white" style={{ fontSize: 14 }}>check</span>
                                    </div>
                                    <span className="text-base font-medium" style={{ color: T.textMid }}>{f}</span>
                                </motion.div>
                            ))}
                        </motion.div>
                    </div>

                    {/* App mockup side */}
                    <motion.div variants={FR} className="relative">
                        <motion.div className="absolute -inset-8 rounded-3xl pointer-events-none"
                            style={{ background: "radial-gradient(ellipse at center, rgba(157,114,56,0.18) 0%, transparent 70%)" }}
                            animate={{ opacity: [0.5, 0.8, 0.5] }} transition={{ duration: 4, repeat: Infinity }} />
                        <motion.div className="relative rounded-3xl p-6 border"
                            style={{ backgroundColor: "#fff", borderColor: "rgba(157,114,56,0.12)", boxShadow: "0 32px 80px -12px rgba(157,114,56,0.2)" }}
                            whileHover={{ boxShadow: "0 48px 100px -12px rgba(157,114,56,0.28)" }} transition={{ duration: 0.4 }}>
                            {/* Search */}
                            <motion.div className="flex items-center gap-3 rounded-2xl px-4 py-3.5 mb-5 border"
                                style={{ backgroundColor: "#F9F6F2", borderColor: "#EDE9E0" }}
                                initial={{ opacity: 0, x: -16 }} animate={inPreview ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.35, ease }}>
                                <motion.span className="material-icons-round" style={{ color: "#C4B09A", fontSize: 22 }}
                                    animate={inPreview ? { rotate: [0, -15, 15, 0] } : {}} transition={{ delay: 1, duration: 0.5 }}>search</motion.span>
                                <span className="text-sm" style={{ color: "#C4B09A" }}>
                                    {inPreview ? <TypewriterText text="invoice_q3_final.pdf" delay={1000} /> : "invoice_q3_final.pdf"}
                                </span>
                            </motion.div>

                            {/* Workspace pill */}
                            <motion.div className="rounded-2xl px-4 py-3.5 border flex items-center justify-between mb-5"
                                style={{ background: "linear-gradient(135deg,#FFFBF5,#FFF5E6)", borderColor: "rgba(157,114,56,0.1)" }}
                                initial={{ opacity: 0, y: 16 }} animate={inPreview ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.45, ease }}
                                whileHover={{ scale: 1.01 }}>
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: "rgba(157,114,56,0.1)" }}>
                                        <span className="material-icons-round" style={{ color: T.amber, fontSize: 20 }}>hub</span>
                                    </div>
                                    <div>
                                        <p className="font-semibold text-sm">3 workspaces synced</p>
                                        <p className="text-xs mt-0.5" style={{ color: T.textMuted }}>Acme Corp · Stark Ind · Wayne E.</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-1.5 text-xs font-semibold" style={{ color: "#22C55E" }}>
                                    <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: "#22C55E" }} />
                                    Live
                                </div>
                            </motion.div>

                            {/* Files */}
                            {[
                                { icon: "picture_as_pdf", bg: "#FEE2E2", col: "#DC2626", name: "Contract_v2.pdf", ws: "Acme Corp", meta: "Sarah · 2 days ago" },
                                { icon: "description", bg: "#DBEAFE", col: "#2563EB", name: "Briefing_Notes.docx", ws: "Stark Ind", meta: "Tony · Yesterday" },
                                { icon: "image", bg: "#D1FAE5", col: "#059669", name: "Brand_Kit_Final.png", ws: "Wayne E.", meta: "Alfred · 3 days ago" },
                            ].map((f, i) => (
                                <motion.div key={i} className="flex items-center justify-between px-2 py-3 rounded-xl cursor-pointer"
                                    style={{ borderBottom: i < 2 ? "1px solid #F3EFE9" : "none" }}
                                    initial={{ opacity: 0, x: -16 }} animate={inPreview ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.55 + i * 0.1, ease }}
                                    whileHover={{ backgroundColor: "rgba(157,114,56,0.05)", paddingLeft: "12px" }}>
                                    <div className="flex gap-3 items-center">
                                        <motion.div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                                            style={{ backgroundColor: f.bg, color: f.col }} whileHover={{ scale: 1.12, rotate: 5 }}>
                                            <span className="material-icons-round" style={{ fontSize: 16 }}>{f.icon}</span>
                                        </motion.div>
                                        <div>
                                            <p className="text-sm font-semibold">{f.name}</p>
                                            <div className="flex items-center gap-1.5 mt-0.5">
                                                <span className="text-[10px] font-bold uppercase tracking-wider" style={{ color: "#C4B09A" }}>{f.ws}</span>
                                                <span className="w-0.5 h-0.5 rounded-full" style={{ backgroundColor: "#DDD" }} />
                                                <span className="text-[10px]" style={{ color: "#C4B09A" }}>{f.meta}</span>
                                            </div>
                                        </div>
                                    </div>
                                    <motion.span className="text-xs font-bold" style={{ color: T.amber }} whileHover={{ x: 2 }}>Open ↗</motion.span>
                                </motion.div>
                            ))}
                        </motion.div>
                    </motion.div>
                </div>
            </motion.section>

            {/* ════ FEATURE BENTO ══════════════════════════════════════════════ */}
            <section id="features" ref={featuresRef} className="py-14 md:py-24 px-5 md:px-8 lg:px-16">
                <div className="max-w-screen-xl mx-auto">
                    <motion.p initial="hidden" animate={inFeatures ? "visible" : "hidden"} variants={FU}
                        className="text-sm font-bold tracking-widest uppercase text-center mb-4" style={{ color: T.amber }}>Why it&apos;s different</motion.p>
                    <motion.h2 initial="hidden" animate={inFeatures ? "visible" : "hidden"} variants={FU}
                        className="font-black text-center mb-4 tracking-tight" style={{ fontFamily: T.serif, color: T.textMid, fontSize: "clamp(2rem, 4vw, 3.5rem)" }}>
                        Built for how you actually work.
                    </motion.h2>
                    <motion.p initial="hidden" animate={inFeatures ? "visible" : "hidden"} variants={FU}
                        className="text-lg text-center mb-14 max-w-xl mx-auto" style={{ color: T.textGray }}>
                        Every feature was designed with freelancers and agencies in mind.
                    </motion.p>

                    <motion.div initial="hidden" animate={inFeatures ? "visible" : "hidden"} variants={SC}
                        className="grid grid-cols-1 md:grid-cols-3 gap-5">

                        {/* Hero feature — full row */}
                        <motion.div variants={SI}
                            className="md:col-span-3 rounded-3xl p-8 md:p-10 lg:p-14 border relative overflow-hidden flex flex-col md:flex-row gap-6 md:gap-10 items-start"
                            style={{ background: `linear-gradient(135deg, ${T.dark} 0%, ${T.darkMid} 100%)`, borderColor: "rgba(255,255,255,0.04)" }}
                            whileHover={{ boxShadow: "0 24px 80px rgba(0,0,0,0.4)" }}>
                            <motion.div className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full pointer-events-none"
                                style={{ background: "radial-gradient(ellipse, rgba(157,114,56,0.2) 0%, transparent 70%)" }}
                                animate={{ scale: [1, 1.15, 1] }} transition={{ duration: 6, repeat: Infinity }} />
                            <div className="shrink-0 w-16 h-16 rounded-2xl flex items-center justify-center"
                                style={{ backgroundColor: "rgba(157,114,56,0.2)", border: "1px solid rgba(157,114,56,0.3)" }}>
                                <span className="material-icons-round" style={{ color: T.amber, fontSize: 30 }}>savings</span>
                            </div>
                            <div>
                                <h3 className="font-black text-white text-2xl lg:text-3xl mb-3" style={{ fontFamily: T.serif }}>$0 server cost — forever.</h3>
                                <p className="text-base leading-relaxed max-w-2xl" style={{ color: "rgba(255,255,255,0.5)" }}>
                                    Everything lives in IndexedDB on the user&apos;s machine. No backend to host, no database to pay for, no infrastructure to scale. Every dollar of revenue you make is nearly pure margin from day one.
                                </p>
                            </div>
                        </motion.div>

                        {/* Row 2 — 2 wide + 1 */}
                        {[
                            { icon: "hub", title: "Unlimited Workspaces", desc: "Connect every Slack org you manage. No artificial cap on the number of workspaces.", span: 2 },
                            { icon: "flash_on", title: "Sub-100ms Search", desc: "Local index means results appear as you type.", span: 1 },
                        ].map((f, i) => (
                            <motion.div key={i} variants={FU}
                                className={`rounded-3xl p-8 border ${f.span === 2 ? "md:col-span-2" : ""}`}
                                style={{ backgroundColor: "#fff", borderColor: "rgba(157,114,56,0.1)", boxShadow: "0 4px 16px rgba(157,114,56,0.06)" }}
                                whileHover={{ boxShadow: "0 12px 40px rgba(157,114,56,0.14)", borderColor: "rgba(157,114,56,0.25)", y: -2 }}
                                transition={{ duration: 0.3 }}>
                                <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-5" style={{ backgroundColor: "rgba(157,114,56,0.08)" }}>
                                    <span className="material-icons-round" style={{ color: T.amber, fontSize: 24 }}>{f.icon}</span>
                                </div>
                                <h3 className="font-bold text-xl mb-2" style={{ color: T.textMid }}>{f.title}</h3>
                                <p className="text-sm leading-relaxed" style={{ color: T.textGray }}>{f.desc}</p>
                            </motion.div>
                        ))}

                        {/* Row 3 — 4 equal */}
                        {[
                            { icon: "lock", title: "OAuth Secured", desc: "Read-only token scope. No passwords ever stored." },
                            { icon: "history", title: "30-Day History", desc: "Auto-syncs the last 30 days of shared files." },
                            { icon: "open_in_new", title: "One-Click Open", desc: "Jump straight to the file inside Slack." },
                            { icon: "keyboard", title: "Keyboard Accessible", desc: "Tab, Enter, Space — fully navigable without a mouse." },
                        ].map((f, i) => (
                            <motion.div key={i} variants={FU}
                                className="rounded-3xl p-7 border"
                                style={{ backgroundColor: "#fff", borderColor: "rgba(157,114,56,0.08)", boxShadow: "0 2px 8px rgba(0,0,0,0.03)" }}
                                whileHover={{ boxShadow: "0 12px 36px rgba(157,114,56,0.12)", borderColor: "rgba(157,114,56,0.22)", y: -3 }}
                                transition={{ delay: i * 0.08, type: "spring", stiffness: 400, damping: 20 }}>
                                <motion.span className="material-icons-round mb-4 block" style={{ color: T.amber, fontSize: 26 }}
                                    whileHover={{ scale: 1.2, rotate: 8 }}>{f.icon}</motion.span>
                                <p className="font-semibold text-base mb-1.5" style={{ color: T.textMid }}>{f.title}</p>
                                <p className="text-sm leading-relaxed" style={{ color: T.textMuted }}>{f.desc}</p>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* ════ HOW IT WORKS (dark) ═════════════════════════════════════ */}
            <section id="how-it-works" ref={stepsRef} className="py-14 md:py-24 px-5 md:px-8 lg:px-16" style={{ backgroundColor: T.dark }}>
                <div className="max-w-screen-xl mx-auto">
                    <motion.p initial="hidden" animate={inSteps ? "visible" : "hidden"} variants={FU}
                        className="text-sm font-bold tracking-widest uppercase text-center mb-4" style={{ color: T.amber }}>Setup in minutes</motion.p>
                    <motion.h2 initial="hidden" animate={inSteps ? "visible" : "hidden"} variants={FU}
                        className="font-black text-white text-center mb-12 md:mb-20 tracking-tight" style={{ fontFamily: T.serif, fontSize: "clamp(2rem, 4vw, 3.5rem)" }}>
                        How it works.
                    </motion.h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-16 relative">
                        {/* Connectors */}
                        <div className="hidden md:block absolute top-10 border-t-2 border-dashed" style={{ left: "calc(16.666% + 56px)", width: "calc(33.333% - 112px)", borderColor: "rgba(157,114,56,0.25)" }} />
                        <div className="hidden md:block absolute top-10 border-t-2 border-dashed" style={{ left: "calc(50% + 56px)", width: "calc(33.333% - 112px)", borderColor: "rgba(157,114,56,0.25)" }} />

                        {[
                            { num: "01", icon: "link", title: "Connect Workspaces", desc: "Authorize each Slack org via OAuth 2.0. Read-only scope — we never touch your messages." },
                            { num: "02", icon: "sync", title: "Auto Sync", desc: "Slack Memory silently indexes the last 30 days of shared files in the background." },
                            { num: "03", icon: "travel_explore", title: "Search & Open", desc: "Type any keyword. Click a result to jump directly to the file in Slack." },
                        ].map((s, i) => (
                            <motion.div key={i} initial="hidden" animate={inSteps ? "visible" : "hidden"} variants={FU} transition={{ delay: i * 0.18 }}
                                className="flex flex-col items-center text-center">
                                <motion.div className="w-20 h-20 rounded-3xl flex items-center justify-center mb-6 relative z-10"
                                    style={{ background: `linear-gradient(135deg, rgba(157,114,56,0.25) 0%, rgba(157,114,56,0.1) 100%)`, border: "1px solid rgba(157,114,56,0.3)" }}
                                    initial={{ scale: 0, rotate: -20 }} animate={inSteps ? { scale: 1, rotate: 0 } : {}}
                                    transition={{ delay: 0.2 + i * 0.2, type: "spring", stiffness: 400, damping: 18 }}
                                    whileHover={{ scale: 1.08, backgroundColor: "rgba(157,114,56,0.25)" }}>
                                    <span className="material-icons-round" style={{ color: T.amber, fontSize: 32 }}>{s.icon}</span>
                                </motion.div>
                                <div className="text-xs font-black tracking-widest mb-3" style={{ color: "rgba(157,114,56,0.6)", fontFamily: T.serif }}>{s.num}</div>
                                <h3 className="font-bold text-xl mb-3 text-white" style={{ fontFamily: T.serif }}>{s.title}</h3>
                                <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.45)" }}>{s.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ════ WHAT YOU GET ════════════════════════════════════════════ */}
            <section ref={benefitsRef} className="py-14 md:py-24 px-5 md:px-8 lg:px-16">
                <div className="max-w-screen-xl mx-auto">
                    <motion.p initial="hidden" animate={inBenefits ? "visible" : "hidden"} variants={FU}
                        className="text-sm font-bold tracking-widest uppercase text-center mb-4" style={{ color: T.amber }}>Included</motion.p>
                    <motion.h2 initial="hidden" animate={inBenefits ? "visible" : "hidden"} variants={FU}
                        className="font-black text-center mb-14 tracking-tight" style={{ fontFamily: T.serif, color: T.textMid, fontSize: "clamp(2rem, 4vw, 3.5rem)" }}>
                        Everything you need.
                    </motion.h2>

                    <motion.div initial="hidden" animate={inBenefits ? "visible" : "hidden"} variants={SC}
                        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
                        {[
                            { icon: "all_inclusive", text: "Unlimited workspaces", sub: "Connect every Slack org you manage" },
                            { icon: "history", text: "30-day file history", sub: "Indexed automatically on sync" },
                            { icon: "touch_app", text: "Manual sync control", sub: "Sync on demand, whenever you need" },
                            { icon: "flash_on", text: "Unlimited instant search", sub: "No query limits, no throttling" },
                            { icon: "security", text: "OAuth 2.0 secured", sub: "Token stored locally, never sent anywhere" },
                            { icon: "devices", text: "Any Chromium browser", sub: "Chrome, Edge, Brave, Arc — all supported" },
                        ].map((b, i) => (
                            <motion.div key={i} variants={FU} transition={{ delay: i * 0.08 }}
                                className="flex items-start gap-4 p-6 rounded-2xl border cursor-default"
                                style={{ backgroundColor: "#fff", borderColor: "rgba(157,114,56,0.1)", boxShadow: "0 2px 8px rgba(0,0,0,0.03)" }}
                                whileHover={{ x: 5, borderColor: "rgba(157,114,56,0.3)", boxShadow: "0 8px 28px rgba(157,114,56,0.1)" }}>
                                <motion.div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 mt-0.5"
                                    style={{ backgroundColor: "#F2E3CE" }}
                                    initial={{ scale: 0, rotate: -180 }} animate={inBenefits ? { scale: 1, rotate: 0 } : {}}
                                    transition={{ delay: 0.15 + i * 0.08, type: "spring", stiffness: 400, damping: 15 }}
                                    whileHover={{ rotate: 10, scale: 1.1 }}>
                                    <span className="material-icons-round" style={{ color: T.amber, fontSize: 20 }}>{b.icon}</span>
                                </motion.div>
                                <div>
                                    <p className="font-semibold text-base mb-0.5" style={{ color: T.textMid }}>{b.text}</p>
                                    <p className="text-sm" style={{ color: T.textMuted }}>{b.sub}</p>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* ════ CTA (dark full-bleed) ═══════════════════════════════════ */}
            <motion.section ref={ctaRef} initial="hidden" animate={inCta ? "visible" : "hidden"} variants={SC}
                className="py-20 md:py-32 px-5 md:px-8 lg:px-16 relative overflow-hidden" style={{ backgroundColor: T.dark }}>
                <motion.div className="absolute inset-0 pointer-events-none"
                    style={{ background: "radial-gradient(ellipse at 50% 0%, rgba(157,114,56,0.18) 0%, transparent 60%)" }} />
                <motion.div className="absolute left-0 right-0 bottom-0 h-px" style={{ background: "linear-gradient(to right, transparent, rgba(157,114,56,0.4), transparent)" }} />

                <div className="max-w-3xl mx-auto text-center relative">
                    <motion.div variants={FU} className="inline-flex items-center justify-center w-20 h-20 rounded-3xl mb-8"
                        style={{ background: "rgba(157,114,56,0.15)", border: "1px solid rgba(157,114,56,0.3)" }}>
                        <motion.img src="/icon48.png" alt="Slack Memory" className="w-11 h-11"
                            animate={{ rotate: [0, -8, 8, 0] }} transition={{ duration: 3.5, repeat: Infinity, repeatDelay: 5 }} />
                    </motion.div>
                    <motion.h2 variants={FU} className="font-black text-white mb-6 tracking-tight"
                        style={{ fontFamily: T.serif, fontSize: "clamp(2.2rem, 5vw, 4rem)" }}>
                        Stop hunting.<br />Start finding.
                    </motion.h2>
                    <motion.p variants={FU} className="text-xl mb-12 max-w-lg mx-auto" style={{ color: "rgba(255,255,255,0.45)" }}>
                        Download Slack Memory and reclaim the hours you lose hunting across Slack workspaces every week.
                    </motion.p>
                    <motion.div variants={FU}>
                        <motion.a href="/slackmemory-extension.zip" download="slackmemory-extension.zip"
                            className="inline-flex w-full sm:w-auto items-center justify-center gap-3 font-bold py-4 md:py-5 px-8 md:px-12 rounded-2xl text-base md:text-lg no-underline"
                            style={{ backgroundColor: T.amber, color: "#fff", boxShadow: "0 16px 64px -8px rgba(157,114,56,0.7)" }}
                            whileHover={{ scale: 1.05, boxShadow: "0 24px 80px -8px rgba(157,114,56,0.85)" }} whileTap={{ scale: 0.97 }}
                            transition={{ type: "spring", stiffness: 400, damping: 17 }}>
                            <motion.span className="material-icons-round" style={{ display: "inline-block" }} animate={{ y: [0, -4, 0] }} transition={{ duration: 0.5, repeat: Infinity, ease: "easeInOut", type: "tween" }}>download</motion.span>
                            Download — It&apos;s Free
                        </motion.a>
                        <p className="text-sm mt-5" style={{ color: "rgba(255,255,255,0.25)" }}>
                            No account required · Chrome / Edge / Brave · Installs in 30 seconds
                        </p>
                    </motion.div>
                </div>
            </motion.section>

            {/* ════ FOOTER ═════════════════════════════════════════════════ */}
            <footer className="px-5 md:px-8 lg:px-16 py-8 border-t" style={{ borderColor: "rgba(157,114,56,0.1)", backgroundColor: T.cream }}>
                <div className="max-w-screen-xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-2">
                        <img src="/icon48.png" alt="SM" className="w-5 h-5 opacity-60" />
                        <span className="text-sm font-semibold" style={{ fontFamily: T.serif, color: T.textMuted }}>Slack Memory</span>
                    </div>
                    <p className="text-xs" style={{ color: T.textMuted }}>© 2026 Slack Memory · Not affiliated with Slack Technologies, Inc.</p>
                </div>
            </footer>
        </div>
    );
}