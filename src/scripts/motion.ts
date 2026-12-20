import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

declare global {
  interface Window {
    __introStarted?: boolean;
  }
}

gsap.registerPlugin(ScrollTrigger);

const $$ = <T extends Element = HTMLElement>(selector: string, root: ParentNode = document) => [
  ...root.querySelectorAll<T>(selector),
];

/** Run an endless tween only while its element is on screen. */
function loopWhileVisible(element: Element, tween: gsap.core.Tween) {
  ScrollTrigger.create({
    trigger: element,
    start: 'top bottom',
    end: 'bottom top',
    onToggle: (self) => tween.paused(!self.isActive),
    onRefresh: (self) => tween.paused(!self.isActive),
  });
}

async function intro() {
  // The handwriting is SVG text, so wait (briefly) for its font before drawing it.
  await Promise.race([document.fonts.ready, new Promise((resolve) => setTimeout(resolve, 1500))]);
  window.__introStarted = true;

  const tl = gsap.timeline();
  gsap.set('[data-hello]', { visibility: 'visible' });
  for (const pen of $$<SVGPathElement>('[data-pen]')) {
    tl.fromTo(
      pen,
      // A round cap would leave a dot at the start of an undrawn stroke, hence autoAlpha.
      { strokeDashoffset: 1, autoAlpha: 0 },
      { strokeDashoffset: 0, duration: Number(pen.dataset.duration), ease: 'power1.inOut', immediateRender: true },
      Number(pen.dataset.delay),
    ).set(pen, { autoAlpha: 1 }, Number(pen.dataset.delay));
  }
  tl.fromTo('[data-hello-settle]', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.45 }, 2.95);

  const rise = { y: 16, autoAlpha: 0 };
  const risen = { y: 0, autoAlpha: 1, duration: 0.9, ease: 'power3.out' };
  $$('[data-after-hello]').forEach((el, i) => tl.fromTo(el, rise, risen, 3 + i * 0.2));
  $$('[data-rise]').forEach((el) => tl.fromTo(el, rise, risen, Number(el.dataset.rise)));
  $$('[data-term-line]').forEach((el, i) =>
    tl.fromTo(el, { y: 4, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.5, ease: 'power3.out' }, 0.8 + i * 0.4),
  );
}

gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
  intro();

  // Hero logo wall: columns drift in alternating directions.
  for (const column of $$('[data-wall-col]')) {
    const up = column.dataset.wallCol === 'up';
    const tween = gsap.fromTo(
      column,
      { yPercent: up ? 0 : -50 },
      { yPercent: up ? -50 : 0, duration: Number(column.dataset.duration), ease: 'none', repeat: -1 },
    );
    loopWhileVisible(column.closest('[data-wall]')!, tween);
  }

  for (const track of $$('[data-marquee]')) {
    loopWhileVisible(track.parentElement!, gsap.to(track, { xPercent: -50, duration: 40, ease: 'none', repeat: -1 }));
  }

  // Scroll reveals. `clearProps` hands transforms back to the CSS hover effects.
  const reveal = (targets: Element[], trigger: Element) =>
    gsap.from(targets, {
      y: 28,
      autoAlpha: 0,
      duration: 0.8,
      stagger: 0.08,
      ease: 'power3.out',
      clearProps: 'transform,opacity,visibility',
      scrollTrigger: { trigger, start: 'top 88%', once: true },
    });
  // .card-hover transitions transform in CSS, which would fight the tween.
  const withoutTransition = (targets: HTMLElement[], trigger: Element) => {
    gsap.set(targets, { transition: 'none' });
    reveal(targets, trigger).eventCallback('onComplete', () => {
      gsap.set(targets, { clearProps: 'transition' });
    });
  };
  for (const el of $$('[data-reveal]')) reveal([el], el);
  for (const group of $$('[data-reveal-group]')) withoutTransition([...group.children] as HTMLElement[], group);

  for (const group of $$('[data-bars]')) {
    const horizontal = $$('[data-bar]', group);
    const scrollTrigger = { trigger: group, start: 'top 85%', once: true };
    if (horizontal.length) gsap.from(horizontal, { scaleX: 0, duration: 0.6, stagger: 0.12, ease: 'power2.out', scrollTrigger });
    else gsap.from($$('[data-column]', group), { scaleY: 0, duration: 0.8, stagger: 0.07, ease: 'power3.out', scrollTrigger });
  }

  for (const graph of $$('[data-contrib]')) {
    gsap.from($$('[data-day]', graph), {
      scale: 0,
      autoAlpha: 0,
      duration: 0.3,
      stagger: { amount: 1, grid: [22, 7], from: 'start' },
      scrollTrigger: { trigger: graph, start: 'top 90%', once: true },
    });
  }

  gsap.from('[data-review-comment]', {
    y: 12,
    autoAlpha: 0,
    duration: 0.6,
    delay: 0.4,
    ease: 'power3.out',
    scrollTrigger: { trigger: '[data-review]', start: 'top 65%', once: true },
  });

  return () => document.documentElement.classList.remove('anim');
});
