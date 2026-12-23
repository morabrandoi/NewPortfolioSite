import styles from './Arrow.module.css';

// Google's Material icons arrow_forward and arrow_outward (Apache 2.0), as paths, so two
// glyphs don't cost an icon font.
const PATHS = {
  forward: 'M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z',
  outward: 'M6 6v2h8.59L5 17.59 6.41 19 16 9.41V18h2V6z',
} as const;

/** The arrow at the end of a link. It moves when the link is hovered. */
export function Arrow({ direction }: { direction: keyof typeof PATHS }) {
  return (
    <svg className={`${styles.arrow} ${styles[direction]}`} viewBox="0 -6 24 36" aria-hidden="true">
      <path d={PATHS[direction]} />
    </svg>
  );
}
