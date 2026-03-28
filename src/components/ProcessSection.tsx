"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import styles from "./ProcessSection.module.css";
import Image from "next/image";

const stages = [
  {
    number: "01 / START",
    title: "CONCEPT & VISION",
    description: "Collecting initial data, measurements, and defining the primary architectural vision.",
    image: "/1.webp"
  },
  {
    number: "02 / STRUCTURE",
    title: "SPATIAL PLANNING",
    description: "Creating an efficient ergonomic layout tailored to your lifestyle and technical needs.",
    image: "/2.webp"
  },
  {
    number: "03 / DETAILS",
    title: "3D VISUALIZATION",
    description: "Photorealistic digital twins showing materials, lighting, and textures in detail.",
    image: "/3.webp"
  },
  {
    number: "04 / ALBUM",
    title: "TECHNICAL BUILD",
    description: "Providing a complete architectural set of drawings for precise project construction.",
    image: "/4.webp"
  },
];

export default function ProcessSection() {
  const rootRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: rootRef,
    offset: ["start end", "end start"]
  });

  const headerY = useTransform(scrollYProgress, [0, 0.4], [100, 0]);
  const headerOpacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);

  return (
    <section ref={rootRef} className={styles.root}>
      <div className={styles.container}>
        <motion.div 
          className={styles.header}
          style={{ y: headerY, opacity: headerOpacity }}
        >
          <div className={styles.headerLeft}>
            <span className={styles.label}>workflow</span>
            <h2 className={styles.title}>process</h2>
          </div>
          <div className={styles.headerRight}>
            <ul className={styles.techList}>
              <li>FULL CYCLE ARCHITECTURAL STUDIO</li>
              <li>PHOTOREALISTIC 3D RENDERING</li>
              <li>TECHNICAL DOCUMENTATION ALBUM</li>
            </ul>
          </div>
        </motion.div>

        <div className={styles.grid}>
          {stages.map((stage, index) => {
            // Internal scroll-driven movement for card contents
            // Each card starts its internal motion at a staggered point
            const progressStart = 0.1 + index * 0.05;
            const progressEnd = 0.5 + index * 0.05;

            const textMovementY = useTransform(
              scrollYProgress, 
              [progressStart, progressEnd], 
              [20, -20]
            );

            const numMovementY = useTransform(
              scrollYProgress, 
              [progressStart, progressEnd], 
              [10, -10]
            );

            return (
              <motion.div
                key={stage.title}
                className={styles.card}
                initial={{ opacity: 0, y: 50, scale: 0.95 }}
                whileInView={{ 
                  opacity: 1, 
                  y: 0,
                  scale: 1,
                  transition: { 
                    duration: 0.8, 
                    delay: index * 0.1,
                    ease: [0.22, 1, 0.36, 1] 
                  }
                }}
                viewport={{ once: true, amount: 0.2 }}
              >
                <div className={styles.cardInner}>
                  <motion.span 
                    className={styles.cardDate}
                    style={{ y: numMovementY }}
                  >
                    {stage.number}
                  </motion.span>
                  
                  <motion.h4 
                    className={styles.cardTitle}
                    style={{ y: textMovementY }}
                  >
                    {stage.title}
                  </motion.h4>
                  
                  <div className={styles.imageBox}>
                    <motion.div 
                      className={styles.imageWrap}
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.6 }}
                      style={{ y: textMovementY }}
                    >
                      <Image 
                        src={stage.image} 
                        alt={stage.title} 
                        fill 
                        className={styles.img}
                        sizes="400px"
                      />
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
