"use client";

import { ReactLenis } from "lenis/react";

/**
 * High-performance smooth scrolling provider for the entire architectural studio website.
 * Utilizes Lenis for premium, inertia-based kinetic scrolling that enhances 
 * the 'Industrial Luxury' motion feel.
 */
export default function SmoothScrolling({ children }: { children: React.ReactNode }) {
  return (
    <ReactLenis 
      root 
      options={{ 
        lerp: 0.1, 
        duration: 1.5, 
        smoothWheel: true,
        wheelMultiplier: 1.0,
        touchMultiplier: 2.0,
        infinite: false 
      }}
    >
      {children}
    </ReactLenis>
  );
}
