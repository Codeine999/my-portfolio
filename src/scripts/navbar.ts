const header = document.querySelector<HTMLElement>('[data-navbar]')!;
const bar = header.querySelector('nav')!;
const toggle = header.querySelector<HTMLButtonElement>('[data-menu-toggle]')!;
const menu = document.getElementById('mobile-menu')!;
const links = [...header.querySelectorAll<HTMLAnchorElement>('[data-nav-link]')];

// Shrink into the floating "island" once the page is scrolled.
const onScroll = () => bar.toggleAttribute('data-island', window.scrollY > 24);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

const setMenu = (open: boolean) => {
  menu.hidden = !open;
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'ปิดเมนู' : 'เปิดเมนู');
};
toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
menu.addEventListener('click', (event) => {
  if ((event.target as Element).closest('a')) setMenu(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !menu.hidden) {
    setMenu(false);
    toggle.focus();
  }
});
window.matchMedia('(min-width: 821px)').addEventListener('change', () => setMenu(false));

// Highlight the section being read.
const spy = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      const link = links.find((a) => a.hash === `#${entry.target.id}`);
      if (entry.isIntersecting) link?.setAttribute('aria-current', 'location');
      else link?.removeAttribute('aria-current');
    }
  },
  { rootMargin: '-45% 0px -54% 0px' },
);
for (const link of links) {
  const section = document.querySelector(link.hash);
  if (section) spy.observe(section);
}
