"use client";

import { useRef } from "react";
import { useScroll, useTransform, motion } from "framer-motion";
import Image from "next/image";
import styles from "./ScrollTextReveal.module.css";

export default function ScrollTextReveal() {
  const container = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start end", "end start"],
  });

  const textOpacity = useScrollOpacity(scrollYProgress, 0.1, 0.4);
  const textY = useScrollValue(scrollYProgress, [0.1, 0.4], [40, 0]);

  // Background "FIND" parallax
  const bgTextY = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const bgTextOpacity = useTransform(scrollYProgress, [0, 0.5], [0.03, 0.08]);

  return (
    <section ref={container} className={styles.root} style={{ position: "relative" }}>
      
      {/* 1. ATMOSPHERIC BLEND */}
      <div className={styles.blendRegion}>
        <div className={styles.gradientOverlay} />
        <motion.div 
          className={styles.cloudBg}
          style={{ scale: 1.2 }}
        >
          <Image 
            src="/cloud.webp" 
            alt="" 
            fill 
            className="object-cover object-bottom"
            sizes="100vw"
          />
        </motion.div>
      </div>

      {/* 2. MANIFESTO CONTENT */}
      <div className={styles.manifestoWrapper}>
        <motion.div 
          className={styles.grid}
          style={{ opacity: textOpacity, y: textY }}
        >
          {/* Label Column */}
          <div className={styles.labelCol}>
            <span className={styles.label}>
              Our Philosophy
            </span>
          </div>

          {/* Main Headline Column */}
          <div className={styles.contentCol}>
            <h2 className={styles.headline}>
              We create spaces that translate your vision into a <br className="hidden md:block" /> unique architectural language of form and function. <br className="hidden md:block" />
              <span className={styles.mutedText}>
                Our architecture is about the harmony of modern <br className="hidden md:block" /> aesthetics and structural integrity.
              </span>
            </h2>
          </div>
        </motion.div>

        {/* Video Section */}
        <motion.div 
          className={styles.videoWrapper}
          style={{ opacity: textOpacity, y: textY }}
        >
          <video 
            className={styles.video}
            autoPlay 
            muted 
            loop 
            playsInline
          >
            <source src="https://findrealestate.com/videos/why-us.mp4" type="video/mp4" />
          </video>
        </motion.div>
      </div>
    </section>
  );
}

// Helper hooks for cleaner transform logic
function useScrollOpacity(progress: any, start: number, end: number) {
  return useTransform(progress, [start, end], [0, 1]);
}

function useScrollValue(progress: any, range: [number, number], output: [number, number]) {
  return useTransform(progress, range, output);
}
