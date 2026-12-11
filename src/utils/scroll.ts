export interface SmoothScroller {
  scrollTo: (target: HTMLElement, options: { offset: number; duration: number }) => void;
}

let smoothScroller: SmoothScroller | null = null;

export function setSmoothScroller(scroller: SmoothScroller | null) {
  smoothScroller = scroller;
}

export function scrollToSection(id: string) {
  const target = document.getElementById(id.replace(/^#/, ''));
  if (!target) return;
  const navbar = document.querySelector<HTMLElement>('.navbar-wrap');
  const offset = (navbar?.offsetHeight || 76) + 16;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (smoothScroller && !reducedMotion) {
    smoothScroller.scrollTo(target, { offset: -offset, duration: 1.05 });
  } else {
    window.scrollTo({
      top: Math.max(0, target.getBoundingClientRect().top + window.scrollY - offset),
      behavior: reducedMotion ? 'instant' : 'smooth',
    });
  }
}
