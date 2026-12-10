"use client";

import { ArrowDownRight, ArrowUpRight, FileText } from "lucide-react";
import { FaEnvelope, FaGithub, FaLinkedinIn } from "react-icons/fa";
import styles from "./PortfolioHero.module.css";
import VintagePhotoNotes from "./VintagePhotoNotes";

const RESUME_URL =
  "https://drive.google.com/file/d/1ilpG19okjPs6hujiOcH8skf_35M22tT-/view?usp=sharing";

export default function PortfolioHero() {
  return (
    <section id="top" className={styles.hero} aria-label="Introduction">
      <div className={styles.paperTexture} aria-hidden="true" />
      <div className={styles.draftingArc} aria-hidden="true" />
      <div className={styles.coffeeRing} aria-hidden="true" />
      <VintagePhotoNotes section="hero" />

      <div className={`${styles.inner} ${styles.heroMain}`}>
        <header className={styles.topBar}>
          <a href="#top" className={styles.brand}>
            <span className={styles.brandName}>
              Ritesh<span className={styles.brandDot}>.</span>
            </span>
          </a>

          <nav className={styles.navLinks} aria-label="Primary navigation">
            <a href="#gsoc-notebook" className={styles.navLink}>
              GSoC &apos;25
            </a>
            <a href="#projects-scrapbook" className={styles.navLink}>
              Projects
            </a>
            <a href="#stack-wall" className={styles.navLink}>
              Skills
            </a>
            <a href="#contact-brief" className={styles.navLink}>
              Contact
            </a>
          </nav>

          <a
            href={RESUME_URL}
            target="_blank"
            rel="noreferrer"
            className={styles.resumePill}
          >
            <FileText size={13} />
            <span>Resume</span>
            <ArrowUpRight size={13} />
          </a>
        </header>

        <div className={styles.mainGrid}>
          <div>
            <div className={styles.eyebrowRow}>
              <span className={styles.eyebrowBadge}>
                <span className={styles.statusDot} aria-hidden="true" />
                Google Summer of Code 2025 Contributor
              </span>
              <span className={styles.handNoteInline} aria-hidden="true">
                real-time AI, 3D web &amp; open source ↘
              </span>
            </div>

            <h1 className={styles.headline}>
              Building intelligent systems,{" "} <br />
              <span className={styles.headlineAccent}>real-time AI, </span>
              and{" "}
              <span className={styles.handUnderlineWrap}>
                open-source modules.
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
            </h1>

            <p className={styles.subcopy}>
              I&apos;m <strong>Ritesh Kumar Singh</strong>, an engineering student at IET DAVV
              and Google Summer of Code 2025 contributor. <br /><br />I have built multiplayer 3D
              arenas with <strong>Next.js &amp; NestJS</strong>, real-time voice AI agents
              with <strong>LiveKit &amp; Python</strong>, and local-first browser tools.
            </p>

            <div className={styles.ctaRow}>
              <a href="#projects-scrapbook" className={styles.primaryCta}>
                <span>Explore Projects Scrapbook</span>
                <ArrowUpRight size={16} />
              </a>

              <a href="#gsoc-notebook" className={styles.secondaryCta}>
                <span>Google Summer of Code 2025</span>
                <ArrowDownRight size={16} />
              </a>

              <div className={styles.socialGroup}>
                <a
                  href="https://github.com/riteshdavv"
                  target="_blank"
                  rel="noreferrer"
                  className={styles.socialBtn}
                  aria-label="GitHub"
                >
                  <FaGithub size={17} />
                </a>
                <a
                  href="https://linkedin.com/in/riteshdavv/"
                  target="_blank"
                  rel="noreferrer"
                  className={styles.socialBtn}
                  aria-label="LinkedIn"
                >
                  <FaLinkedinIn size={17} />
                </a>
                <a
                  href="mailto:ritesh.davv@gmail.com"
                  className={styles.socialBtn}
                  aria-label="Email"
                >
                  <FaEnvelope size={16} />
                </a>
                <a
                  href={RESUME_URL}
                  target="_blank"
                  rel="noreferrer"
                  className={styles.socialBtn}
                  aria-label="Resume"
                  title="Resume"
                >
                  <FileText size={16} />
                </a>
              </div>
            </div>
          </div>

          <div className={styles.deskStage}>
            <div className={styles.polaroidCard}>
              <span className={styles.tape} aria-hidden="true" />
              <div className={styles.photoFrame}>
                <img
                  src="/ritesh.webp"
                  alt="Ritesh Kumar Singh"
                  fetchPriority="high"
                  decoding="async"
                  className={styles.photoImg}
                />
              </div>
              <div className={styles.photoCaption}>
                <span className={styles.photoHand}>Ritesh Kumar Singh</span>
                <span className={styles.photoCode}>FIG. 01</span>
              </div>
            </div>

            <div className={styles.indexCard}>
              <div className={styles.indexCardTitle}>FIELD NOTES · AT A GLANCE</div>
              <div className={styles.indexStats}>
                <div className={styles.statItem}>
                  <strong>GSoC &apos;25</strong>
                  <span>Drupal × Appwrite</span>
                </div>
                <div className={styles.statItem}>
                  <strong>Real-Time</strong>
                  <span>WebRTC · Socket.IO</span>
                </div>
                <div className={styles.statItem}>
                  <strong>AI + 3D</strong>
                  <span>Voice · Arenas</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.inner}>
        <div className={styles.bottomStrip}>
          <span>TYPESCRIPT · PYTHON · NEXT.JS · NESTJS · LIVEKIT · DRUPAL · PHP</span>
        </div>
      </div>
    </section>
  );
}
