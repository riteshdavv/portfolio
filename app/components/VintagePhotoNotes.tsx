import type { CSSProperties } from "react";
import styles from "./VintagePhotoNotes.module.css";

export type VintageSectionKey =
  | "hero"
  | "from-story"
  | "notebook"
  | "capabilities"
  | "scrapbook"
  | "stack"
  | "closing"
  | "footer";

type NotePlacement = {
  src: string;
  top?: string;
  bottom?: string;
  left?: string;
  right?: string;
  width?: string;
  rotate: string;
  tapeRotate?: string;
  aspect?: string;
  fastener?: "tape" | "green-tape" | "pin";
  zIndex?: number;
};

const SECTION_NOTES: Record<VintageSectionKey, NotePlacement[]> = {
  hero: [
    { src: "/vintageimgs/RP-F-F01726-A.webp", top: "110px", right: "48px", width: "136px", rotate: "4.4deg", tapeRotate: "-5deg", aspect: "3 / 4", fastener: "pin", zIndex: 2 },
  ],
  "from-story": [
    { src: "/vintageimgs/RP-F-1995-206-177.webp", top: "24px", right: "40%", width: "148px", rotate: "-1.5deg", tapeRotate: "-4deg", aspect: "4 / 3", fastener: "tape", zIndex: -1 },
    { src: "/vintageimgs/RP-P-1878-A-2391.webp", bottom: "40px", left: "72px", width: "168px", rotate: "-4.5deg", tapeRotate: "5deg", aspect: "4 / 3", fastener: "green-tape", zIndex: 2 },
  ],
  notebook: [
  ],
  capabilities: [
    { src: "/vintageimgs/SK-A-1624.webp", top: "36px", right: "40%", width: "142px", rotate: "4.6deg", tapeRotate: "-4deg", aspect: "4 / 3", fastener: "pin", zIndex: -1 },
  ],
  scrapbook: [
    { src: "/vintageimgs/SK-A-2714.webp", top: "62%", left: "36%", width: "166px", rotate: "7.2deg", tapeRotate: "4deg", aspect: "4 / 3", fastener: "tape", zIndex: 0 },
    { src: "/vintageimgs/SK-A-299.webp", top: "32%", right: "14px", width: "142px", rotate: "4.4deg", tapeRotate: "-5deg", aspect: "3 / 4", fastener: "tape", zIndex: 0 },
    { src: "/vintageimgs/SK-A-455.webp", top: "38px", left: "51%", width: "144px", rotate: "-4.8deg", tapeRotate: "4deg", aspect: "4 / 3", fastener: "tape", zIndex: 2 },
    { src: "/vintageimgs/SK-A-4661.webp", top: "44%", left: "63%", width: "146px", rotate: "3.6deg", tapeRotate: "-5deg", aspect: "4 / 3", fastener: "green-tape", zIndex: 2 },
    { src: "/vintageimgs/SK-A-851.webp", bottom: "30%", right: "43%", width: "140px", rotate: "-3.4deg", tapeRotate: "4deg", aspect: "4 / 3", fastener: "pin", zIndex: 2 },
  ],
  stack: [
    { src: "/vintageimgs/SK-A-2427%20(1).webp", top: "40%", left: "2%", width: "164px", rotate: "3.8deg", tapeRotate: "4deg", aspect: "4 / 3", fastener: "tape", zIndex: -1 },
    { src: "/vintageimgs/SK-A-858.webp", bottom: "40px", right: "8%", width: "132px", rotate: "4.2deg", tapeRotate: "-5deg", aspect: "3 / 4", fastener: "pin", zIndex: -1 },
  ],
  closing: [
    { src: "/vintageimgs/SK-C-291.webp", top: "46px", right: "48%", width: "106px", rotate: "4.1deg", tapeRotate: "-4deg", aspect: "3 / 4", fastener: "green-tape", zIndex: 2 },
    { src: "/vintageimgs/SK-C-307.webp", bottom: "4%", right: "6%", width: "156px", rotate: "-3.8deg", tapeRotate: "5deg", aspect: "4 / 3", fastener: "tape", zIndex: 2 },
  ],
  footer: [
    { src: "/vintageimgs/RP-F-1995-206-177.webp", top: "124px", right: "30%", width: "128px", rotate: "4.5deg", tapeRotate: "-4deg", aspect: "4 / 3", fastener: "pin", zIndex: 0 },
    { src: "/vintageimgs/SK-A-1624.webp", bottom: "28%", left: "26%", width: "130px", rotate: "-4.2deg", tapeRotate: "5deg", aspect: "4 / 3", fastener: "tape", zIndex: 0 },
  ],
};

export default function VintagePhotoNotes({ section }: { section: VintageSectionKey }) {
  const notes = SECTION_NOTES[section];

  return (
    <div className={styles.notesLayer} aria-hidden="true">
      {notes.map((note) => {
        const cardStyle = {
          top: note.top,
          bottom: note.bottom,
          left: note.left,
          right: note.right,
          "--note-w": note.width ?? "146px",
          "--note-rot": note.rotate,
          "--tape-rot": note.tapeRotate ?? "-4deg",
          "--note-aspect": note.aspect ?? "4 / 3",
          "--note-z": note.zIndex ?? -1,
        } as CSSProperties;

        return (
          <div
            key={`${section}-${note.src}`}
            className={styles.noteCard}
            style={cardStyle}
            data-fastener={note.fastener ?? "tape"}
          >
            <div className={styles.noteFrame}>
              <img
                src={note.src}
                alt=""
                loading={section === "hero" || section === "capabilities" || section === "scrapbook" ? "eager" : "lazy"}
                decoding="async"
                className={styles.noteImg}
              />
              <div className={styles.noteGrain} />
            </div>
          </div>
        );
      })}
    </div>
  );
}
