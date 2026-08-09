"use client";

import { useEffect } from "react";

export default function ClientEffects() {
  useEffect(() => {
    const cleanups: Array<() => void> = [];

    // 1. CUSTOM CURSOR
    const dot = document.querySelector<HTMLElement>(".cursor-dot");
    const outline = document.querySelector<HTMLElement>(".cursor-outline");
    let mouseX = 0;
    let mouseY = 0;
    let outlineX = 0;
    let outlineY = 0;
    let rafId = 0;

    if (dot && outline) {
      const onMove = (e: MouseEvent) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        dot.style.left = `${mouseX}px`;
        dot.style.top = `${mouseY}px`;
      };
      const animateOutline = () => {
        outlineX += (mouseX - outlineX) * 0.18;
        outlineY += (mouseY - outlineY) * 0.18;
        outline.style.left = `${outlineX}px`;
        outline.style.top = `${outlineY}px`;
        rafId = requestAnimationFrame(animateOutline);
      };
      document.addEventListener("mousemove", onMove);
      rafId = requestAnimationFrame(animateOutline);

      const interactives = document.querySelectorAll(
        ".interactive, a, button, input, textarea, .line-card"
      );
      const onEnter = () => document.body.classList.add("cursor-hover");
      const onLeave = () => document.body.classList.remove("cursor-hover");
      interactives.forEach((el) => {
        el.addEventListener("mouseenter", onEnter);
        el.addEventListener("mouseleave", onLeave);
      });

      cleanups.push(() => {
        document.removeEventListener("mousemove", onMove);
        cancelAnimationFrame(rafId);
        interactives.forEach((el) => {
          el.removeEventListener("mouseenter", onEnter);
          el.removeEventListener("mouseleave", onLeave);
        });
      });
    }

    // 2. 3D TILT & SPOTLIGHT (terminal & timeline cards stay flat)
    const tiltCards = document.querySelectorAll<HTMLElement>(".line-card");
    tiltCards.forEach((card) => {
      const isFlat = card.classList.contains("flat-card");
      const onMouseMove = (e: MouseEvent) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        if (!isFlat) {
          const centerX = rect.width / 2;
          const centerY = rect.height / 2;
          const rotateX = ((y - centerY) / centerY) * -4;
          const rotateY = ((x - centerX) / centerX) * 4;
          card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.015, 1.015, 1.015) translateY(-3px)`;
        }

        const spotlight = card.querySelector<HTMLElement>(".card-spotlight");
        if (spotlight) {
          spotlight.style.setProperty("--mouse-x", `${x}px`);
          spotlight.style.setProperty("--mouse-y", `${y}px`);
        }
      };
      const onMouseLeave = () => {
        if (!isFlat) {
          card.style.transform =
            "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1) translateY(0px)";
        }
      };
      card.addEventListener("mousemove", onMouseMove);
      card.addEventListener("mouseleave", onMouseLeave);

      cleanups.push(() => {
        card.removeEventListener("mousemove", onMouseMove);
        card.removeEventListener("mouseleave", onMouseLeave);
      });
    });

    // 3. SCROLL REVEAL
    const revealElements = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("active");
        });
      },
      { threshold: 0.1 }
    );
    revealElements.forEach((el) => observer.observe(el));
    cleanups.push(() => observer.disconnect());

    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, []);

  return (
    <>
      <div className="cursor-dot" aria-hidden="true" />
      <div className="cursor-outline" aria-hidden="true" />
    </>
  );
}
