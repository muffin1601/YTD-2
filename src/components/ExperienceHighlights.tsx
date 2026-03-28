"use client";

import { useScroll, useTransform, motion, useSpring } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import styles from "./ExperienceHighlights.module.css";

const slides = [
  {
    id: 0,
    mainImage: "/1.webp",
    thumbImage: "/2.webp",
    thumbPosition: "bottomRight" as const,
    number: "01",
    text: "VILLA OASIS. MODERN MINIMALIST ARCHITECTURE WITH SEAMLESS INTERIOR FLOW.",
    link: "Explore Project",
  },
  {
    id: 1,
    mainImage: "/2.webp",
    thumbImage: "/3.webp",
    thumbPosition: "topLeft" as const,
    number: "02",
    text: "LOFT 66. REIMAGINING THE INDUSTRIAL WORKSPACE AS A LUXURY RESIDENTIAL LOFT.",
    link: "Explore Project",
  },
  {
    id: 2,
    mainImage: "/3.webp",
    thumbImage: "/4.webp",
    thumbPosition: "topLeft" as const,
    number: "03",
    text: "CENTRAL PARK TOWER. HIGH-RISE ELEGANCE DEFINED BY SOPHISTICATION AND COMFORT.",
    link: "Explore Project",
  },
];

const N = slides.length;

export default function ExperienceHighlights() {
  const rootRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: rootRef,
    offset: ["start start", "end end"],
  });

  const smooth = useSpring(scrollYProgress, { stiffness: 80, damping: 25 });

  const titleY = useTransform(smooth, [0, 0.18], ["0%", "-120%"]);
  const titleScale = useTransform(smooth, [0, 0.18], [1, 0.8]);
  const titleOpacity = useTransform(smooth, [0, 0.12], [1, 0]);

  return (
    <section ref={rootRef} className={styles.root}>
      <div className={styles.sticky}>
        
        <motion.div
          className={styles.headlineWrap}
          style={{ y: titleY, opacity: titleOpacity }}
        >
          <span className={styles.premiumLabel}>Selected Works</span>
          <h2 className={styles.headline}>Portfolio / 24—26</h2>
        </motion.div>

        {/* ── Slides ── */}
        <div className={styles.slidesWrap}>
          {slides.map((slide, i) => (
            <Slide key={slide.id} slide={slide} index={i} total={N} smooth={smooth} />
          ))}
        </div>

        {/* ── Fixed corner labels ── */}
        {/* <span className={`${styles.cornerLabel} ${styles.labelLeft}`}>
          YTD ARCHITECTS
        </span>
        <span className={`${styles.cornerLabel} ${styles.labelRight}`}>
          ESTABLISHED 2026
        </span> */}
      </div>
    </section>
  );
}


function Slide({
  slide,
  index,
  total,
  smooth,
}: {
  slide: (typeof slides)[0];
  index: number;
  total: number;
  smooth: ReturnType<typeof useSpring>;
}) {

  const TITLE_EXIT = 0.15;
  const range = (1 - TITLE_EXIT) / total;
  const start = TITLE_EXIT + index * range;
  const end = start + range;
  const mid = start + range * 0.5;


  const fadeIn = Math.max(0, start - 0.05);
  const opacity = useTransform(
    smooth,
    [fadeIn, start + 0.05, end - 0.06, end],
    [index === 0 ? 1 : 0, 1, 1, 0]
  );

  const imageScale = useTransform(smooth, [start, end], [1.0, 1.06]);

  const contentY = useTransform(
    smooth,
    [start, start + 0.06, end - 0.06, end],
    [40, 0, 0, -30]
  );
  const contentOpacity = useTransform(
    smooth,
    [start, start + 0.06, end - 0.06, end],
    [0, 1, 1, 0]
  );

  const thumbOpacity = useTransform(
    smooth,
    [start + 0.02, start + 0.08, end - 0.08, end - 0.02],
    [0, 1, 1, 0]
  );
  const thumbScale = useTransform(smooth, [start, end], [0.9, 1.0]);

  const thumbClass =
    slide.thumbPosition === "topLeft" ? styles.thumbTopLeft : styles.thumbBottomRight;

  return (
    <motion.div className={styles.slide} style={{ opacity }}>
      {/* ── Main image ── */}
      <motion.div
        className={styles.mainImageWrap}
        style={{ scale: imageScale }}
      >
        <Image
          src={slide.mainImage}
          alt={slide.text}
          fill
          className={styles.mainImage}
          priority={index === 0}
          sizes="(max-width: 768px) 90vw, 48vw"
        />
      </motion.div>

      {/* ── Thumbnail (corner) ── */}
      <motion.div
        className={`${styles.thumbWrap} ${thumbClass}`}
        style={{ opacity: thumbOpacity, scale: thumbScale }}
      >
        <Image
          src={slide.thumbImage}
          alt=""
          fill
          className={styles.thumbImage}
          sizes="160px"
        />
      </motion.div>

      {/* ── Right text content ── */}
      <motion.div
        className={styles.content}
        style={{ opacity: contentOpacity, y: contentY }}
      >
        <span className={styles.slideNum}>{slide.number}</span>
        <p className={styles.slideText}>{slide.text}</p>
        <button className={styles.slideLink}>{slide.link}</button>
      </motion.div>
    </motion.div>
  );
}

