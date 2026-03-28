"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import styles from "./Footer.module.css";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const locations = [
  { city: "DUBAI", address: "Business Bay, Iris Bay Tower, office 2102" },
  { city: "LOS ANGELES", address: "1240 Rosecrans Ave, Suite 120" },
];

export default function Footer() {
  const containerRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"]
  });

  const titleOpacity = useTransform(scrollYProgress, [0.1, 0.4], [0, 1]);
  const titleY = useTransform(scrollYProgress, [0.1, 0.4], [20, 0]);

  return (
    <footer ref={containerRef} className={styles.root}>
      <div className={styles.container}>
        
        {/* =========================
           CLEAN HEADER
        ========================= */}
        <section className={styles.ctaArea}>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className={styles.ctaLabel}>Collaboration</span>
            <h2 className={styles.ctaTitle}>Start a Project</h2>
          </motion.div>
        </section>

        {/* =========================
           GRID WITH ENQUIRY FORM
        ========================= */}
        <section className={styles.grid}>
          
          {/* Column 1: Enquiry Form */}
          <div className={`${styles.col} ${styles.formCol}`}>
            <span className={styles.colLabel}>Inquiry</span>
            <form className={styles.form}>
              <div className={styles.inputField}>
                <input type="text" placeholder="Your Name" />
              </div>
              <div className={styles.inputField}>
                <input type="email" placeholder="Email Address" />
              </div>
              <div className={styles.inputField}>
                <textarea placeholder="Tell us about your project" rows={3}></textarea>
              </div>
              <button type="submit" className={styles.submitBtn}>
                <span>Send Request</span>
                <ArrowRight size={18} />
              </button>
            </form>
          </div>

          {/* Column 2: Studio */}
          <div className={styles.col}>
            <span className={styles.colLabel}>Studio</span>
            <h4 className={styles.brandName}>YTD Architects</h4>
            <p className={styles.address}>
              A full-cycle architectural studio focused on pure minimalist design and modern luxury.
            </p>
            <div className={styles.socialMinimal}>
              <Link href="#">Instagram</Link>
              <Link href="#">LinkedIn</Link>
            </div>
          </div>

          {/* Column 3: Presence */}
          <div className={styles.col}>
             <span className={styles.colLabel}>Presence</span>
             <div className={styles.locations}>
               {locations.map(loc => (
                 <div key={loc.city} className={styles.locationItem}>
                    <p className={styles.city}>{loc.city}</p>
                    <p className={styles.address}>{loc.address}</p>
                 </div>
               ))}
             </div>
          </div>

        </section>

        {/* =========================
           BOTTOM BAR
        ========================= */}
        <div className={styles.bottom}>
          <p>© 2026 YTD ARCHITECTS. ALL RIGHTS RESERVED.</p>
          <div className={styles.legal}>
            <Link href="#">Privacy</Link>
            <Link href="#">Terms</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
