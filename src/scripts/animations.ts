import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let cleanup: (() => void) | undefined;

export function initAnimations() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  gsap.registerPlugin(ScrollTrigger);

  // Prevent duplicate ScrollTriggers if this initializer is called again.
  cleanup?.();

  const context = gsap.context(() => {
    gsap.fromTo(
      ".hero-copy [data-reveal]",
      { y: 28, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, stagger: 0.12, ease: "power3.out" }
    );

    gsap.fromTo(
      ".hero-visual",
      { scale: 0.92, opacity: 0, rotate: -4 },
      { scale: 1, opacity: 1, rotate: 0, duration: 1.1, ease: "power3.out", delay: 0.2 }
    );

    gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
      if (element.closest(".hero")) return;
      gsap.fromTo(
        element,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          ease: "power2.out",
          scrollTrigger: {
            trigger: element,
            start: "top 88%",
            once: true
          }
        }
      );
    });
  });

  cleanup = () => context.revert();
}
