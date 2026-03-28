"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import styles from "./ArrowsSection.module.css";

const images = [
  "/1.webp",
  "/2.webp",
  "/3.webp",
  "/4.webp"
];

export default function ArrowsSection() {
  return (
    <section className={styles.root}>
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <h2 className={styles.title}>
          This isn’t just <span className={styles.em}>about real estate.</span>
        </h2>
      </motion.div>

      <div className={styles.arrowsContainer}>
        {images.map((src, idx) => (
          <motion.div 
            key={idx} 
            className={styles.arrow}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 + idx * 0.15 }}
          >
            <Image 
              src={src} 
              alt={`Graphic ${idx + 1}`} 
              fill 
              className={styles.img}
              sizes="(max-width: 768px) 300px, 400px"
              priority={idx < 2}
            />
          </motion.div>
        ))}
      </div>

      <motion.div
        className={styles.textWrapper}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.6 }}
      >
        <p className={styles.text}>
          It’s about identity. Progress. Getting unstuck. <br className="hidden md:block" />
          You’re not just looking for a place. <span className={styles.em}>You’re looking for alignment. That’s what we help you find.</span>
        </p>
      </motion.div>
    </section>
  );
}
