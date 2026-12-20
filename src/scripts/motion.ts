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
  // Brief wait for webfont so the reveal starts promptly without stalling.
  await Promise.race([document.fonts.ready, new Promise((resolve) => setTimeout(resolve, 250))]);
  window.__introStarted = true;

  const tl = gsap.timeline({ defaults: { force3D: true } });

  // GPU-composited left-to-right wipe + subtle lift (no heavy SVG mask re-rasterization).
  tl.fromTo(
    '[data-hello]',
    { clipPath: 'inset(0 100% 0 0)', y: 10, autoAlpha: 0 },
    {
      clipPath: 'inset(0 0% 0 0)',
      y: 0,
      autoAlpha: 1,
      duration: 0.72,
      ease: 'power3.out',
      clearProps: 'clipPath,transform,willChange',
    },
    0,
  );

  const rise = { y: 12, autoAlpha: 0 };
  const risen = { y: 0, autoAlpha: 1, duration: 0.65, ease: 'power3.out', clearProps: 'transform,willChange' };
  $$('[data-after-hello]').forEach((el, i) => tl.fromTo(el, rise, risen, 0.22 + i * 0.1));
  $$('[data-rise]').forEach((el, i) => tl.fromTo(el, rise, risen, 0.36 + i * 0.08));
  $$('[data-term-line]').forEach((el, i) =>
    tl.fromTo(el, { y: 4, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.4, ease: 'power3.out' }, 0.35 + i * 0.22),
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
