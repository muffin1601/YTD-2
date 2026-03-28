"use client";

import { motion } from "framer-motion";
import styles from "./MinimalistStrip.module.css";

const values = [
  { n: "01", l: "CURATED EXPERTISE" },
  { n: "02", l: "TAILORED STRATEGY" },
  { n: "03", l: "SEAMLESS SETTLEMENT" },
  { n: "04", l: "LIFELONG PARTNERSHIP" }
];

export default function MinimalistStrip() {
  return (
    <section className={styles.root}>
      <div className={styles.container}>
        {values.map((v, i) => (
          <motion.div 
            key={i} 
            className={styles.item}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: i * 0.15 }}
          >
            <span className={styles.num}>{v.n}</span>
            <span className={styles.label}>{v.l}</span>
            {i < values.length - 1 && <span className={styles.dot} />}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
