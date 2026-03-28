"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform, BezierDefinition } from "framer-motion";
import styles from "./Hero.module.css";

// Premium ease Curve
const premiumEase: BezierDefinition = [0.165, 0.84, 0.44, 1];

export default function Hero() {
  const rootRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: rootRef,
    offset: ["start start", "end start"],
  });

  // TRANSFORMS: Cinematic Volumetric Tunnel (Zoom & Parting Mist)
  const backScale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);
  const backOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.8]);

  const contentY = useTransform(scrollYProgress, [0, 0.15, 0.3], ["0px", "0px", "-60px"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.25], [1, 0]);
  const contentScale = useTransform(scrollYProgress, [0, 0.25], [1, 0.9]);

  // House: Aggressive zoom from distance
  const houseY = useTransform(scrollYProgress, [0, 0.1, 0.6, 1], ["20vh", "20vh", "-20vh", "-60vh"]);
  const houseScale = useTransform(scrollYProgress, [0, 0.1, 1], [0.8, 0.8, 1.5]);
  const houseOpacity = useTransform(scrollYProgress, [0.1, 0.3], [0, 1]);

  // Clouds: Parting to the sides (The Grand Reveal)
  const cloudX1 = useTransform(scrollYProgress, [0.1, 0.8], ["-10%", "-150%"]);
  const cloudX2 = useTransform(scrollYProgress, [0.1, 0.8], ["10%", "150%"]);
  const cloudScale = useTransform(scrollYProgress, [0.1, 1], [1, 2.5]);
  
  // Atmosphere: Scaling forward to meet the camera
  const atmosphereScale = useTransform(scrollYProgress, [0, 1], [1, 1.8]);
  const atmosphereRotate = useTransform(scrollYProgress, [0, 1], [0, 25]);

  const whiteOverlayOpacity = useTransform(scrollYProgress, [0.75, 0.85], [0, 1]);


  return (
    <section ref={rootRef} className={styles.root} style={{ position: "relative" }}>
      <div className={styles.top}>
        {/* BACKGROUND LAYERING */}
        <div className={styles.bg}>
          {/* 1. SKY */}
          <motion.div className={styles.back} style={{ scale: backScale, opacity: backOpacity }} />

          {/* 2. MAIN BUILDING */}
          <motion.div 
            className={styles.house} 
            style={{ y: houseY, scale: houseScale, opacity: houseOpacity }}
          >
            <Image
              src="/house.webp"
              alt="Luxury Architecture"
              width={2400}
              height={1800}
              priority
              className={styles.houseImg}
            />
          </motion.div>

          <div className={styles.clouds}>
            <motion.div className={styles.cloud} style={{ x: cloudX1, scale: cloudScale, rotate: atmosphereRotate }}><Image src="/cloud.webp" alt="" fill priority className={styles.cloudImg} sizes="(max-width: 1333px) 60vw, 800px" /></motion.div>
            <motion.div className={styles.cloud} style={{ x: cloudX2, scale: cloudScale, rotate: -atmosphereRotate }}><Image src="/cloud.webp" alt="" fill priority className={styles.cloudImg} sizes="(max-width: 1333px) 60vw, 800px" /></motion.div>
          </div>

          <motion.div className={styles.smoke} style={{ scale: atmosphereScale }}>
            <Image src="/smoke.webp" alt="" fill className={styles.smokeImg} sizes="150vw" />
          </motion.div>

          <motion.div className={styles.horizonMist} style={{ scale: atmosphereScale }}>
            <Image src="/smoke.webp" alt="" fill className={styles.smokeImg} sizes="100vw" />
          </motion.div>

          <motion.div 
            className={styles.revealMist}
            style={{ opacity: houseOpacity }}
          >
            <div className={styles.revealCloud}><Image src="/cloud.webp" alt="" fill className={styles.cloudImg} sizes="80vw" /></div>
            <div className={styles.revealCloud}><Image src="/cloud.webp" alt="" fill className={styles.cloudImg} sizes="80vw" /></div>
            <div className={styles.revealSmoke}><Image src="/smoke.webp" alt="" fill className={styles.smokeImg} sizes="150vw" /></div>
          </motion.div>
        </div>

        {/* ASYMMETRIC CONTENT OVERLAY */}
        <div className={styles.uniqueWrapper}>
          <motion.div
            className={styles.contentLeft}
            style={{ opacity: contentOpacity, x: useTransform(scrollYProgress, [0, 0.3], [0, -50]) }}
          >
            <div className={styles.labelLine}>
              <span className={styles.line} />
              <span className={styles.label}>YTD ARCHITECTS</span>
            </div>
            
            <h1 className={styles.hugeTitle}>
              Full Cycle Studio<br />
              <span className={styles.accentText}>of Design and Architecture.</span>
            </h1>

            <div className={styles.actions}>
              <motion.p 
                className={styles.description}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2, delay: 0.8 }}
              >
                WE CREATE SPACES THAT<br />
                TRANSLATE YOUR VISION INTO<br />
                ARCHITECTURE.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, scale: 0.8, rotate: -20 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ duration: 1, delay: 1, ease: [0.165, 0.84, 0.44, 1] }}
                style={{ pointerEvents: "auto" }}
              >
                <button className={styles.circularCTA}>
                  <div className={styles.circText}>SEND<br />REQUEST</div>
                  <svg className={styles.circArrow} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </button>
              </motion.div>
            </div>
          </motion.div>

          <motion.div 
            className={styles.visualFrame}
            style={{ 
              scale: useTransform(scrollYProgress, [0, 0.5], [1, 1.1]),
              y: useTransform(scrollYProgress, [0, 0.5], [0, 100])
            }}
          >
            {/* The main imagery is now framed inside this unique viewport */}
            <div className={styles.viewport}>
              <motion.div className={styles.back} style={{ scale: backScale }} />
              <motion.div className={styles.house} style={{ y: houseY, scale: houseScale }}>
                <Image src="https://images.pexels.com/photos/15584387/pexels-photo-15584387.jpeg" alt="" width={1200} height={1600} priority className={styles.houseImg} />
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* EXPLORE LABEL */}
        <div className={styles.exploreLabel}>
          EXPLORE
        </div>

        {/* TRANSITION OVERLAY */}
        <motion.div className={styles.overlap}>
          <motion.div 
            className={styles.overlay}
            style={{ opacity: whiteOverlayOpacity }}
          />
        </motion.div>
      </div>
    </section>
  );
}