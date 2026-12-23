import type { ReactNode } from 'react';
import styles from './Container.module.css';

/** The page's column: 90% of the screen, up to 1280px. */
export function Container({ children }: { children: ReactNode }) {
  return <div className={styles.container}>{children}</div>;
}
