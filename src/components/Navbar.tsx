"use client";

import { useState, useEffect } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ""}`}>
        <div className={styles.container}>
          {/* Logo on Left */}
          <Link href="/" className={styles.logoArea}>
            <div className={styles.logoYTD}>YTD</div>
            <div className={styles.logoSubText}>Y TRE DEZEEN</div>
          </Link>

          {/* Menu Button on Right (Desktop & Mobile) */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={styles.menuBtnDropdown}
          >
            <span className={styles.menuLabel}>{isOpen ? "CLOSE" : "MENU"}</span>
            <div className={styles.menuIconWrap}>
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </div>
          </button>
        </div>
      </nav>

      {/* Full-screen Overlay Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.165, 0.84, 0.44, 1] }}
            className="fixed inset-0 z-[1001] bg-black/95 backdrop-blur-3xl flex flex-col items-center justify-center pt-10"
          >
            {/* Dedicated Top-Right Close Button in the Overlay */}
            <motion.button
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              onClick={() => setIsOpen(false)}
              className="absolute top-8 right-10 text-white/50 hover:text-white transition-colors p-4"
            >
              <X size={44} strokeWidth={1.5} />
            </motion.button>

            <motion.div 
              className="flex flex-col items-center gap-8 text-white text-center"
              variants={{
                show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
                hide: { transition: { staggerChildren: 0.05, staggerDirection: -1 } }
              }}
              initial="hide"
              animate="show"
              exit="hide"
            >
              {["HOME", "PROJECTS", "SERVICES", "ABOUT US", "CONTACTS"].map((item) => (
                <motion.div
                  key={item}
                  variants={{
                    show: { y: 0, opacity: 1 },
                    hide: { y: 20, opacity: 0 }
                  }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                >
                  <Link 
                    onClick={() => setIsOpen(false)} 
                    href={`#${item.toLowerCase().replace(" ", "")}`} 
                    className="text-5xl md:text-7xl font-black hover:text-accent transition-all hover:italic tracking-tighter block py-2"
                  >
                    {item}
                  </Link>
                </motion.div>
              ))}

              <motion.div 
                className="mt-16 flex flex-col items-center gap-4"
                variants={{
                  show: { y: 0, opacity: 1 },
                  hide: { y: 20, opacity: 0 }
                }}
              >
                <span className="text-white/40 text-xs font-bold tracking-[0.4em] uppercase">Quick Contact</span>
                <Link href="tel:+91888888888" className="text-3xl font-black text-accent hover:opacity-75 transition-opacity">
                  +91 888888888
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
