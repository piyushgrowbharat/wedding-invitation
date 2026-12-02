"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ScrollReveal({
  children,
  animation = "fadeUp",
  delay = 0,
  duration = 1,
  className = "",
}) {
  const revealRef = useRef(null);

  useEffect(() => {
    const element = revealRef.current;
    if (!element) return;

    const isMobile = window.innerWidth < 768;
    const dist = isMobile ? 30 : 60;

    const animations = {
      fadeUp: { opacity: 0, y: dist },
      fadeDown: { opacity: 0, y: -dist },
      // mobile ma side animation nahi (overflow + jank)
      fadeLeft: isMobile ? { opacity: 0, y: dist } : { opacity: 0, x: -60 },
      fadeRight: isMobile ? { opacity: 0, y: dist } : { opacity: 0, x: 60 },
      zoom: { opacity: 0, scale: 0.92 },
    };

    const fromValues = animations[animation] || animations.fadeUp;

    const tween = gsap.fromTo(element, fromValues, {
      opacity: 1,
      x: 0,
      y: 0,
      scale: 1,
      duration,
      delay,
      ease: "power2.out",
      force3D: true,
      clearProps: "transform,opacity",   // animation pachi GPU layer chhodi de
      scrollTrigger: {
        trigger: element,
        start: "top 88%",
        toggleActions: "play none none none",
        once: true,
      },
    });

    const t = setTimeout(() => ScrollTrigger.refresh(), 400);

    return () => {
      clearTimeout(t);
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [animation, delay, duration]);

  return (
    <div ref={revealRef} className={className} style={{ willChange: "transform, opacity" }}>
      {children}
    </div>
  );
}