import Lenis from 'lenis';
import gsap from 'gsap';
import { SplitText } from 'gsap/SplitText';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(SplitText, ScrollTrigger);

let lenisInstance: Lenis | null = null;
let tickerCallback: ((time: number) => void) | null = null;
let splitInstances: SplitText[] = [];
let ctx: gsap.Context | null = null;

function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

function cleanupMotion(): void {
  if (tickerCallback) {
    gsap.ticker.remove(tickerCallback);
    tickerCallback = null;
  }
  if (lenisInstance) {
    lenisInstance.destroy();
    lenisInstance = null;
  }
  splitInstances.forEach((s) => s.revert());
  splitInstances = [];
  if (ctx) {
    ctx.revert();
    ctx = null;
  }
  ScrollTrigger.getAll().forEach((t) => t.kill());
}

function initMotion(): void {
  cleanupMotion();

  if (prefersReducedMotion()) {
    return;
  }

  // Smooth scroll with Lenis synced to GSAP ticker (single RAF loop)
  lenisInstance = new Lenis({
    duration: 1.05,
    easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
  });

  lenisInstance.on('scroll', ScrollTrigger.update);

  tickerCallback = (time: number) => {
    lenisInstance?.raf(time * 1000);
  };
  gsap.ticker.add(tickerCallback);
  gsap.ticker.lagSmoothing(0);

  // SplitText headlines + subtle reveal animations scoped in GSAP context
  ctx = gsap.context(() => {
    const heroHeadlines = document.querySelectorAll<HTMLElement>('[data-split="hero"]');
    heroHeadlines.forEach((el) => {
      const split = SplitText.create(el, {
        type: 'lines,words',
        mask: 'lines',
      });
      splitInstances.push(split);

      gsap.from(split.words, {
        yPercent: 45,
        opacity: 0,
        duration: 0.48,
        stagger: 0.022,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    });

    const sectionHeadlines = document.querySelectorAll<HTMLElement>('[data-split="heading"]');
    sectionHeadlines.forEach((el) => {
      const split = SplitText.create(el, {
        type: 'lines',
        mask: 'lines',
      });
      splitInstances.push(split);

      gsap.from(split.lines, {
        yPercent: 100,
        opacity: 0,
        duration: 0.65,
        stagger: 0.07,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 86%',
          once: true,
        },
      });
    });
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initMotion, { once: true });
} else {
  initMotion();
}
