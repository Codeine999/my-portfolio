import { gsap } from 'gsap';

/**
 * 3D starfield on a 2D canvas: stars live in a box, fly toward the camera and are
 * perspective-projected. The pointer and scroll position steer the camera.
 */
const DEPTH = 1000;
const FOCAL = 320;
const SPEED = 35; // depth units per second

interface Star {
  x: number; // -1..1 of the canvas half-size at the far plane
  y: number;
  z: number;
  size: number;
  sprite: number;
  sparkle: boolean;
  phase: number;
}

// Six-digit hex only: alpha is appended when the sprites are drawn.
const colors = ['#ffffff', '#ffffff', '#ffffff', '#DCE1FB', '#C3CBFA', '#F2F3F5'];

const SPRITE = 64;

/** Pre-render a star once: hot core, soft halo and, optionally, four tapering rays. */
function renderStar(color: string, rays: boolean) {
  const sprite = document.createElement('canvas');
  sprite.width = sprite.height = SPRITE;
  const g = sprite.getContext('2d')!;
  const c = SPRITE / 2;

  const halo = g.createRadialGradient(c, c, 0, c, c, c * 0.5);
  halo.addColorStop(0, '#ffffff');
  halo.addColorStop(0.18, color);
  halo.addColorStop(0.4, `${color}40`);
  halo.addColorStop(1, `${color}00`);
  g.fillStyle = halo;
  g.fillRect(0, 0, SPRITE, SPRITE);

  if (rays) {
    const ray = g.createRadialGradient(c, c, 0, c, c, c);
    ray.addColorStop(0, '#ffffff');
    ray.addColorStop(1, `${color}00`);
    g.fillStyle = ray;
    g.beginPath();
    // A concave diamond: thin points up, right, down and left.
    g.moveTo(c, 0);
    for (const [x, y] of [[SPRITE, c], [c, SPRITE], [0, c], [c, 0]]) g.quadraticCurveTo(c, c, x, y);
    g.fill();
  }
  return sprite;
}

function init(canvas: HTMLCanvasElement) {
  const context = canvas.getContext('2d');
  const section = canvas.closest('section');
  if (!context || !section) return;

  let width = 0;
  let height = 0;
  let stars: Star[] = [];
  const pointer = { x: 0, y: 0 };
  const camera = { x: 0, y: 0 };

  const plain = colors.map((color) => renderStar(color, false));
  const sparkling = colors.map((color) => renderStar(color, true));

  const spawn = (z = Math.random() * DEPTH): Star => ({
    x: Math.random() * 2 - 1,
    y: Math.random() * 2 - 1,
    z,
    size: 0.5 + Math.random() ** 3 * 1.8,
    sprite: Math.floor(Math.random() * colors.length),
    sparkle: Math.random() > 0.9,
    phase: Math.random() * Math.PI * 2,
  });

  const draw = (time: number, delta: number) => {
    context.clearRect(0, 0, width, height);
    camera.x += (pointer.x - camera.x) * 0.04;
    camera.y += (pointer.y - camera.y) * 0.04;
    // Scrolling tilts the view a little, so the depth is visible without a mouse.
    const tilt = section.getBoundingClientRect().top / window.innerHeight;
    const spread = (DEPTH + FOCAL) / FOCAL;

    for (const star of stars) {
      star.z -= SPEED * delta;
      if (star.z <= 0) Object.assign(star, spawn(star.z + DEPTH));

      const scale = FOCAL / (FOCAL + star.z);
      const worldX = star.x * (width / 2) * spread - camera.x * 420;
      const worldY = star.y * (height / 2) * spread - camera.y * 420 + tilt * 260;
      const x = width / 2 + worldX * scale;
      const y = height / 2 + worldY * scale;
      if (x < 0 || x > width || y < 0 || y > height) continue;

      const near = 1 - star.z / DEPTH;
      const radius = star.size * (0.7 + near * 1.3);
      const twinkle = 0.5 + 0.5 * Math.sin(time * (star.sparkle ? 2.5 : 1.5) + star.phase);
      context.globalAlpha = Math.min(1, near * 2.2) * (0.6 + 0.4 * twinkle);
      // The halo is half the sprite, the rays fill it; rays also breathe with the twinkle.
      const size = radius * (star.sparkle ? 11 + twinkle * 6 : 7);
      const sprite = (star.sparkle ? sparkling : plain)[star.sprite];
      context.drawImage(sprite, x - size / 2, y - size / 2, size, size);
    }
    context.globalAlpha = 1;
  };

  const resize = () => {
    const ratio = Math.min(window.devicePixelRatio, 2);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    const count = Math.min(1000, Math.round((width * height) / 1700));
    stars = Array.from({ length: count }, () => spawn());
    draw(0, 0);
  };
  new ResizeObserver(resize).observe(canvas);

  gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
    const tick = (time: number, deltaMs: number) => draw(time, Math.min(deltaMs, 50) / 1000);
    const move = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      const rect = section.getBoundingClientRect();
      pointer.x = (event.clientX - rect.left) / rect.width - 0.5;
      pointer.y = (event.clientY - rect.top) / window.innerHeight - 0.5;
    };
    // Only animate while the section is on screen.
    const observer = new IntersectionObserver(([entry]) => {
      gsap.ticker.remove(tick);
      if (entry.isIntersecting) gsap.ticker.add(tick);
    });
    observer.observe(section);
    section.addEventListener('pointermove', move);

    return () => {
      observer.disconnect();
      gsap.ticker.remove(tick);
      section.removeEventListener('pointermove', move);
      draw(0, 0);
    };
  });
}

document.querySelectorAll<HTMLCanvasElement>('[data-starfield]').forEach(init);
