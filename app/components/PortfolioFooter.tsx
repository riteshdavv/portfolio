"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./PortfolioFooter.module.css";
import VintagePhotoNotes from "./VintagePhotoNotes";

const CONTACT_EMAIL = "ritesh.davv@gmail.com";
const GITHUB_URL = "https://github.com/riteshdavv";
const LINKEDIN_URL = "https://linkedin.com/in/riteshdavv/";
const RESUME_URL =
  "https://drive.google.com/file/d/1ilpG19okjPs6hujiOcH8skf_35M22tT-/view?usp=sharing";

function FooterDoodle() {
  return (
    <svg className={styles.doodle} viewBox="0 0 180 76" fill="none" aria-hidden="true">
      <path data-footer-scribble d="M5 48 C31 8 57 13 73 35 C91 60 113 55 126 32 C139 10 154 11 170 22" />
      <path data-footer-scribble d="M153 8 L171 22 L151 31" />
      <path data-footer-scribble d="M12 62 C42 68 62 65 82 58" className={styles.doodleFine} />
    </svg>
  );
}

export default function PortfolioFooter() {
  const footerRef = useRef<HTMLElement>(null);
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  useLayoutEffect(() => {
    const footer = footerRef.current;
    if (!footer) return;

    gsap.registerPlugin(ScrollTrigger);
    const context = gsap.context(() => {
      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        const scribbles = footer.querySelectorAll<SVGPathElement>("[data-footer-scribble]");
        scribbles.forEach((path) => {
          const length = path.getTotalLength();
          gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
          gsap.to(path, {
            strokeDashoffset: 0,
            duration: 1.1,
            ease: "power1.out",
            scrollTrigger: {
              trigger: footer,
              start: "top 85%",
              once: true,
            },
          });
        });

        const noteEl = footer.querySelector<HTMLElement>(`.${styles.contactNote}`);
        const finePointer = window.matchMedia("(pointer: fine)").matches;
        if (noteEl && finePointer) {
          const setX = gsap.quickTo(noteEl, "x", { duration: 0.55, ease: "power2.out" });
          const setY = gsap.quickTo(noteEl, "y", { duration: 0.55, ease: "power2.out" });
          const onMove = (e: PointerEvent) => {
            const rect = footer.getBoundingClientRect();
            const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
            const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
            setX(nx * 7);
            setY(ny * 5);
          };
          const onLeave = () => {
            setX(0);
            setY(0);
          };
          footer.addEventListener("pointermove", onMove);
          footer.addEventListener("pointerleave", onLeave);
          return () => {
            footer.removeEventListener("pointermove", onMove);
            footer.removeEventListener("pointerleave", onLeave);
          };
        }
      });

      return () => media.revert();
    }, footer);

    return () => context.revert();
  }, []);

  return (
    <footer
      ref={footerRef}
      id="contact"
      className={styles.footer}
      aria-label="Portfolio footer"
    >
      <div className={styles.paperTexture} aria-hidden="true" />
      <VintagePhotoNotes section="footer" />
      <div className={styles.footerInner}>
        <div className={styles.mainGrid}>
          <div>
            <a className={styles.brandLockup} href="#top" aria-label="Back to top">
              <span className={styles.wordmark}>
                Ritesh<span className={styles.wordmarkDot}>.</span>
              </span>
            </a>
            <p className={styles.brandStatement}>
              Systems, AI tooling &amp;
              <br />
              open-source engineering.
            </p>
            <div className={styles.scribbleNote}>
              <span>Always building.</span>
              <FooterDoodle />
            </div>
            <div className={styles.socialLinks} aria-label="Social links">
              <a href={GITHUB_URL} target="_blank" rel="noreferrer">
                GitHub ↗
              </a>
              <a href={LINKEDIN_URL} target="_blank" rel="noreferrer">
                LinkedIn ↗
              </a>
              <a href={RESUME_URL} target="_blank" rel="noreferrer">
                Resume ↗
              </a>
            </div>
          </div>

          <nav className={styles.navBlock} aria-label="Footer navigation">
            <span className={styles.columnLabel}>TAKE ANOTHER LOOK</span>
            <a href="#top">
              <span>01</span> Overview
            </a>
            <a href="#gsoc-notebook">
              <span>02</span> GSoC &apos;25 Notebook
            </a>
            <a href="#projects-scrapbook">
              <span>03</span> Projects Scrapbook
            </a>
            <a href="#stack-wall">
              <span>04</span> Tech Stack
            </a>
            <a href="#contact-brief">
              <span>05</span> Contact Brief
            </a>
          </nav>

          <div className={styles.contactColumn}>
            <div className={styles.tape} aria-hidden="true" />
            <div className={styles.contactNote}>
              <span className={styles.noteKicker}>A NOTE FROM RITESH</span>
              <h2>Want to work together?</h2>
              <p>
                I&apos;m always open to discussing full-stack engineering, AI tooling,
                or open-source collaborations.
              </p>
              <a href={`mailto:${CONTACT_EMAIL}`}>
                Start a conversation <span aria-hidden="true">↗</span>
              </a>
              <span className={styles.noteEmail}>{CONTACT_EMAIL}</span>
              <span className={styles.stamp}>
                LET&apos;S
                <br />
                BUILD
                <br />
                SOMETHING
              </span>
            </div>
          </div>
        </div>

        <div className={styles.bottomRule}>
          <svg
            className={styles.ruleScribble}
            viewBox="0 0 1200 24"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              data-footer-scribble
              d="M2 13 C78 5 106 18 184 12 S292 8 370 13 S495 18 578 11 S710 6 792 13 S920 18 1002 11 S1110 7 1198 12"
            />
          </svg>
        </div>

        <div className={styles.legalRow}>
          <span>© {year ?? "2026"} RITESH KUMAR SINGH</span>
          <span>GSOC &apos;25 CONTRIBUTOR · SYSTEMS &amp; WEB</span>
          <a href="#top" className={styles.backToTop}>
            BACK TO THE FIRST PAGE ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
