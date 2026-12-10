"use client";

import { useState } from "react";
import { Check, Copy, Send } from "lucide-react";
import styles from "./ContactBrief.module.css";
import VintagePhotoNotes from "./VintagePhotoNotes";

const CONTACT_EMAIL = "ritesh.davv@gmail.com";
const ROLE_TYPES = ["Full-Stack Role", "AI & Voice Systems", "Open Source", "Freelance"] as const;
const TOPIC_OPTIONS = ["Next.js / React", "Python / LiveKit", "Rust / Systems", "Drupal / PHP"] as const;

export default function ContactBrief() {
  const [roleType, setRoleType] = useState<(typeof ROLE_TYPES)[number]>("Full-Stack Role");
  const [topics, setTopics] = useState<string[]>(["Next.js / React", "Python / LiveKit"]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [noteId, setNoteId] = useState("");

  const toggleTopic = (topic: string) => {
    setTopics((prev) =>
      prev.includes(topic) ? prev.filter((t) => t !== topic) : [...prev, topic],
    );
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${CONTACT_EMAIL}`;
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg("");

    if (!name.trim()) {
      setStatus("error");
      setErrorMsg("Please enter your name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setStatus("error");
      setErrorMsg("Please enter a valid email address.");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          roleType,
          topics,
          message: message.trim(),
        }),
      });
      const data = (await res.json()) as { ok?: boolean; id?: string; error?: string };
      if (!res.ok || !data.ok) {
        setStatus("error");
        setErrorMsg(data.error || "Unable to send note right now. Please try again.");
        return;
      }
      setNoteId(data.id ?? "");
      setStatus("sent");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
      setErrorMsg("Network error. Please try again or email directly.");
    }
  };

  return (
    <section
      id="contact-brief"
      className={styles.section}
      aria-labelledby="contact-brief-title"
    >
      <div className={styles.paperTexture} aria-hidden="true" />
      <VintagePhotoNotes section="closing" />

      <div className={styles.inner}>
        <div className={styles.sectionMeta}>
          <span>05 · PROJECT BRIEF &amp; CONTACT</span>
          <span>OPEN TO OPPORTUNITIES · REMOTE READY</span>
        </div>

        <div className={styles.finalCard}>
          <div className={styles.cardCopy}>
            <div>
              <div className={styles.eyebrow}>START A CONVERSATION</div>
              <h2 id="contact-brief-title">
                Let&apos;s build <em>something</em> together.
              </h2>
              <p>
                Whether you are hiring for a full-stack or AI systems role, collaborating
                on open source, or shipping a new product, drop a short note here.
              </p>
            </div>

            <div className={styles.directContacts}>
              <div className={styles.emailRow}>
                <a href={`mailto:${CONTACT_EMAIL}`} className={styles.emailLink}>
                  {CONTACT_EMAIL}
                </a>
                <button type="button" onClick={handleCopyEmail} className={styles.copyBtn}>
                  {copied ? <Check size={11} /> : <Copy size={11} />}
                  <span>{copied ? "Copied" : "Copy"}</span>
                </button>
              </div>
            </div>
          </div>

          <form className={styles.formSheet} onSubmit={handleSubmit} noValidate>
            <div className={styles.formTop}>
              <span className={styles.formTitle}>BRIEF NOTE</span>
              <span className={styles.formHand}>quick hello ↗</span>
            </div>

            <div className={styles.fieldGroup}>
              <span className={styles.fieldLabel}>INQUIRY TYPE</span>
              <div className={styles.chipRow}>
                {ROLE_TYPES.map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setRoleType(type)}
                    className={`${styles.chipBtn} ${roleType === type ? styles.chipBtnActive : ""}`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.fieldGroup}>
              <span className={styles.fieldLabel}>STACK / FOCUS</span>
              <div className={styles.chipRow}>
                {TOPIC_OPTIONS.map((topic) => (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => toggleTopic(topic)}
                    className={`${styles.chipBtn} ${topics.includes(topic) ? styles.chipBtnActive : ""}`}
                  >
                    {topic}
                  </button>
                ))}
              </div>
            </div>

            <div className={`${styles.fieldGroup} ${styles.inputGrid}`}>
              <div>
                <label htmlFor="brief-name" className={styles.fieldLabel}>
                  YOUR NAME
                </label>
                <input
                  id="brief-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Rivera"
                  className={styles.inputField}
                />
              </div>
              <div>
                <label htmlFor="brief-email" className={styles.fieldLabel}>
                  YOUR EMAIL
                </label>
                <input
                  id="brief-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@company.com"
                  className={styles.inputField}
                />
              </div>
            </div>

            <div className={styles.fieldGroup}>
              <label htmlFor="brief-message" className={styles.fieldLabel}>
                MESSAGE
              </label>
              <textarea
                id="brief-message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about the team, project, or idea..."
                className={styles.textareaField}
              />
            </div>

            <div className={styles.submitRow}>
              <button type="submit" disabled={status === "sending"} className={styles.submitBtn}>
                <Send size={14} />
                <span>{status === "sending" ? "Sending..." : "Send Note"}</span>
              </button>
              {status === "error" && <span className={styles.errorNote}>{errorMsg}</span>}
              {status === "sent" && (
                <span className={styles.statusNote}>
                  Note sent{noteId ? ` (${noteId})` : ""}! I&apos;ll get back to you soon.
                </span>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
