'use client';

// GSAP utilities — import this file in client components that use GSAP
// Always call registerGSAP() before using ScrollTrigger

import { gsap } from 'gsap';
export { gsap };

let registered = false;

export async function registerGSAP() {
  if (registered) return;
  if (typeof window === 'undefined') return;
  const { gsap } = await import('gsap');
  const { ScrollTrigger } = await import('gsap/ScrollTrigger');
  gsap.registerPlugin(ScrollTrigger);
  registered = true;
}

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

// Split text into lines for line-by-line reveal
export function splitIntoLines(element: HTMLElement): HTMLElement[] {
  const text = element.innerText;
  const words = text.split(' ');
  element.innerHTML = '';
  const lines: HTMLElement[] = [];

  // Simple line detection: wrap each word, measure, group by Y position
  const spans = words.map(word => {
    const span = document.createElement('span');
    span.textContent = word + ' ';
    span.style.display = 'inline-block';
    element.appendChild(span);
    return span;
  });

  let currentY = -1;
  let currentLine: HTMLSpanElement[] = [];

  spans.forEach(span => {
    const y = span.getBoundingClientRect().top;
    if (currentY === -1) currentY = y;
    if (Math.abs(y - currentY) > 5) {
      if (currentLine.length) {
        const lineWrapper = document.createElement('span');
        lineWrapper.className = 'line-wrapper';
        currentLine.forEach(s => lineWrapper.appendChild(s));
        lines.push(lineWrapper);
      }
      currentLine = [span];
      currentY = y;
    } else {
      currentLine.push(span);
    }
  });

  if (currentLine.length) {
    const lineWrapper = document.createElement('span');
    lineWrapper.className = 'line-wrapper';
    currentLine.forEach(s => lineWrapper.appendChild(s));
    lines.push(lineWrapper);
  }

  element.innerHTML = '';
  lines.forEach(l => element.appendChild(l));

  return lines;
}

// Standard stagger entrance animation
export async function animateEntrance(
  targets: Element | Element[] | NodeListOf<Element>,
  options?: {
    y?: number;
    duration?: number;
    stagger?: number;
    delay?: number;
    trigger?: Element;
    start?: string;
  }
) {
  if (prefersReducedMotion()) return;
  const { gsap } = await import('gsap');
  const { ScrollTrigger } = await import('gsap/ScrollTrigger');
  gsap.registerPlugin(ScrollTrigger);

  const defaults = {
    y: 40,
    duration: 0.9,
    stagger: 0.1,
    delay: 0,
    start: 'top 85%',
  };
  const opts = { ...defaults, ...options };

  gsap.fromTo(
    targets,
    { y: opts.y, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: opts.duration,
      stagger: opts.stagger,
      delay: opts.delay,
      ease: 'power3.out',
      scrollTrigger: opts.trigger
        ? { trigger: opts.trigger, start: opts.start }
        : undefined,
    }
  );
}
