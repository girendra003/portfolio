"use client";
import { useEffect, useRef } from "react";
export function MotionRuntime() {
  const cursor = useRef<HTMLDivElement>(null);
  const progress = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    let dispose = () => {};
    let cancelled = false;
    async function init() {
      if (media.matches) return;
      const [{ default: Lenis }, { gsap }, { ScrollTrigger }] =
        await Promise.all([
          import("lenis"),
          import("gsap"),
          import("gsap/ScrollTrigger"),
        ]);
      if (cancelled || media.matches) return;
      gsap.registerPlugin(ScrollTrigger);
      const lenis = new Lenis({
        duration: 1.05,
        smoothWheel: true,
        anchors: { offset: -90 },
      });
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      const magneticCleanups: (() => void)[] = [];
      const counters = Array.from(
        document.querySelectorAll<HTMLElement>("[data-count]"),
      );
      const context = gsap.context(() => {
        document
          .querySelectorAll<HTMLElement>("[data-reveal]")
          .forEach((el) => {
            gsap.from(el, {
              y: 28,
              opacity: 0.25,
              duration: 0.8,
              ease: "power2.out",
              scrollTrigger: { trigger: el, start: "top 93%", once: true },
            });
          });
        counters.forEach((el) => {
          const target = Number(el.dataset.count);
          const value = { count: 0 };
          gsap.to(value, {
            count: target,
            duration: 1.3,
            ease: "power2.out",
            scrollTrigger: { trigger: el, start: "top 92%", once: true },
            onUpdate: () => {
              el.textContent = Number.isInteger(target)
                ? Math.round(value.count).toString()
                : value.count.toFixed(1);
            },
          });
        });
      });
      if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
        document.querySelectorAll<HTMLElement>(".magnetic").forEach((el) => {
          const move = (event: PointerEvent) => {
            const rect = el.getBoundingClientRect();
            gsap.to(el, {
              x: (event.clientX - rect.left - rect.width / 2) * 0.12,
              y: (event.clientY - rect.top - rect.height / 2) * 0.16,
              duration: 0.3,
              overwrite: "auto",
            });
          };
          const leave = () => {
            gsap.to(el, {
              x: 0,
              y: 0,
              duration: 0.5,
              ease: "elastic.out(1,.5)",
              overwrite: "auto",
            });
          };
          el.addEventListener("pointermove", move);
          el.addEventListener("pointerleave", leave);
          magneticCleanups.push(() => {
            el.removeEventListener("pointermove", move);
            el.removeEventListener("pointerleave", leave);
            gsap.killTweensOf(el);
            gsap.set(el, { clearProps: "transform" });
          });
        });
      }
      dispose = () => {
        context.revert();
        magneticCleanups.forEach((cleanup) => cleanup());
        counters.forEach((el) => {
          el.textContent = el.dataset.count || "";
        });
        gsap.ticker.remove(tick);
        lenis.destroy();
      };
    }
    void init().catch(() => {});
    const update = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      if (progress.current)
        progress.current.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    };
    const move = (e: PointerEvent) => {
      if (cursor.current) {
        cursor.current.style.transform = `translate3d(${e.clientX}px,${e.clientY}px,0)`;
        cursor.current.dataset.active = String(
          !!(e.target as Element).closest("a,button,summary"),
        );
      }
    };
    const change = () => {
      dispose();
      dispose = () => {};
      if (media.matches)
        document
          .querySelectorAll<HTMLElement>("[data-reveal]")
          .forEach((el) => {
            el.style.opacity = "1";
            el.style.transform = "none";
          });
      else void init().catch(() => {});
    };
    media.addEventListener("change", change);
    addEventListener("scroll", update, { passive: true });
    addEventListener("pointermove", move, { passive: true });
    update();
    return () => {
      cancelled = true;
      dispose();
      media.removeEventListener("change", change);
      removeEventListener("scroll", update);
      removeEventListener("pointermove", move);
    };
  }, []);
  return (
    <>
      <div className="scroll-progress" ref={progress} />
      <div className="custom-cursor" ref={cursor} aria-hidden="true" />
      <div className="boot-line" aria-hidden="true" />
    </>
  );
}
