"use client";

import { useRef } from "react";
import { useScroll, useTransform, motion } from "framer-motion";
import styles from "./ScrollRevealText.module.css";

// The paragraph — split into words so each can be highlighted individually
const PARAGRAPH =
  "Imagine looking forward to your space. And forgetting what compromise feels like. When architecture is a part of everyday life, anything is possible.";

export default function ScrollRevealText() {
  const rootRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: rootRef,
    offset: ["start start", "end end"],
  });

  const words = PARAGRAPH.split(" ");

  return (
    <section ref={rootRef} className={styles.root}>
      <div className={styles.sticky}>
        {/* <span className={styles.label}>Manifesto</span> */}

        <div className={styles.container}>
          <div className={styles.paragraphWrap}>
            <p className={styles.paragraph}>
              {words.map((word, i) => (
                <Word
                  key={i}
                  word={word}
                  index={i}
                  total={words.length}
                  scrollYProgress={scrollYProgress}
                />
              ))}
            </p>

            {/* Premium CTA */}
            <motion.button 
              className={styles.cta}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span>Discover the Experience</span>
              <div className={styles.ctaIcon}>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </div>
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------
   Individual Word — opacity mapped to scroll progress
------------------------------------------------------- */
function Word({
  word,
  index,
  total,
  scrollYProgress,
}: {
  word: string;
  index: number;
  total: number;
  scrollYProgress: any;
}) {
  // Each word occupies a narrow band of scroll progress
  // We stagger them across [0.05, 0.85] of the scroll range
  const REVEAL_START = 0.05;
  const REVEAL_END = 0.85;

  const wordStart = REVEAL_START + (index / total) * (REVEAL_END - REVEAL_START);
  const wordEnd = wordStart + (REVEAL_END - REVEAL_START) / total + 0.04; // slight overlap

  // Opacity: dim → bright as scroll hits the word's window
  const opacity = useTransform(scrollYProgress, [wordStart, wordEnd], [0.12, 1]);

  // Subtle color shift: very dark white → pure white
  const color = useTransform(
    scrollYProgress,
    [wordStart, wordEnd],
    ["rgba(255,255,255,0.15)", "#ffffff"]
  );

  return (
    <motion.span className={styles.word} style={{ opacity, color }}>
      {word}{" "}
    </motion.span>
  );
}
