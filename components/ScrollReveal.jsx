"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ScrollReveal({
  children,
  animation = "fadeUp",
  delay = 0,
  duration = 1.2,
  className = "",
}) {
  const revealRef = useRef(null);

  useEffect(() => {
    const element = revealRef.current;

    if (!element) return;

    const animations = {
      fadeUp: {
        opacity: 0,
        y: 60,
      },
      fadeDown: {
        opacity: 0,
        y: -60,
      },
      fadeLeft: {
        opacity: 0,
        x: -60,
      },
      fadeRight: {
        opacity: 0,
        x: 60,
      },
      zoom: {
        opacity: 0,
        scale: 0.85,
      },
    };

    const fromValues = animations[animation] || animations.fadeUp;

    const tween = gsap.fromTo(
      element,
      fromValues,
      {
        opacity: 1,
        x: 0,
        y: 0,
        scale: 1,
        duration,
        delay,
        ease: "power3.out",
        scrollTrigger: {
          trigger: element,
          start: "top 85%",
          toggleActions: "play none none none",
        },
      }
    );

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [animation, delay, duration]);

  return (
    <div ref={revealRef} className={className}>
      {children}
    </div>
  );
}