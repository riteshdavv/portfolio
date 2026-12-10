"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import styles from "./FloatingNav.module.css";

const COMPACT_LINKS = [
  { num: "01", href: "#top", label: "Overview" },
  { num: "02", href: "#gsoc-notebook", label: "GSoC '25 Notebook" },
  { num: "03", href: "#projects-scrapbook", label: "Projects Scrapbook" },
  { num: "04", href: "#stack-wall", label: "Tech Stack" },
  { num: "05", href: "#contact-brief", label: "Contact" },
] as const;

const SECONDARY_LINKS = [
  { href: "https://github.com/riteshdavv", label: "GitHub", external: true },
  { href: "https://linkedin.com/in/riteshdavv/", label: "LinkedIn", external: true },
  {
    href: "https://drive.google.com/file/d/1ilpG19okjPs6hujiOcH8skf_35M22tT-/view?usp=sharing",
    label: "Resume",
    external: true,
  },
] as const;

export default function FloatingNav() {
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const heroEl = document.getElementById("top");
    if (!heroEl) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        const shouldShow = entry ? !entry.isIntersecting && entry.boundingClientRect.bottom < 120 : false;
        setVisible(shouldShow);
        if (!shouldShow) setOpen(false);
      },
      { rootMargin: "-120px 0px 0px 0px", threshold: 0 },
    );

    observer.observe(heroEl);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onPointerDown = (e: PointerEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  return (
    <div
      ref={wrapRef}
      className={`${styles.wrap} ${visible ? styles.visible : ""}`}
      aria-hidden={!visible}
    >
      <button
        type="button"
        className={`${styles.trigger} ${open ? styles.triggerOpen : ""}`}
        onClick={() => setOpen((prev) => !prev)}
        tabIndex={visible ? 0 : -1}
        aria-expanded={open}
        aria-controls="floating-portfolio-nav"
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
      >
        <span className={styles.triggerLines} aria-hidden="true">
          <span />
          <span />
        </span>
      </button>

      <nav
        id="floating-portfolio-nav"
        className={`${styles.drawer} ${open ? styles.drawerOpen : ""}`}
        aria-label="Floating portfolio navigation"
        aria-hidden={!open}
      >
        <div className={styles.drawerHead}>
          <Link
            href="#top"
            className={styles.brand}
            tabIndex={open ? 0 : -1}
            onClick={() => setOpen(false)}
          >
            <span>
              Ritesh<span className={styles.brandDot}>.</span>
            </span>
          </Link>
          <span className={styles.indexTag}>INDEX</span>
        </div>

        <div className={styles.links}>
          {COMPACT_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={styles.link}
              tabIndex={open ? 0 : -1}
              onClick={() => setOpen(false)}
            >
              <span className={styles.linkNum}>{item.num}</span>
              <span className={styles.linkLabel}>{item.label}</span>
              <span className={styles.linkArrow} aria-hidden="true">
                ↗
              </span>
            </a>
          ))}
        </div>

        <a
          href="mailto:ritesh.davv@gmail.com"
          className={styles.cta}
          tabIndex={open ? 0 : -1}
          onClick={() => setOpen(false)}
        >
          <span>Get in touch</span>
          <span aria-hidden="true">↗</span>
        </a>

        <div className={styles.secondaryLinks}>
          {SECONDARY_LINKS.map((item, idx) => (
            <span key={item.href} className={styles.secondaryItem}>
              {idx > 0 && (
                <span className={styles.secondaryDot} aria-hidden="true">
                  ·
                </span>
              )}
              <a
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noreferrer" : undefined}
                className={styles.secondaryLink}
                tabIndex={open ? 0 : -1}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            </span>
          ))}
        </div>
      </nav>
    </div>
  );
}
