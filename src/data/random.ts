/** Deterministic generator so decorative stars and graphs are identical on every build. */
export function seeded(seed: number) {
  return () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };
}
