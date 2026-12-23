import type { ReactNode } from 'react';
import { Container } from './Container.js';
import styles from './Section.module.css';

interface SectionProps {
  /** The anchor the site's nav links to. */
  id: string;
  title: string;
  /** A line under the title. */
  lead?: string;
  children: ReactNode;
}

/** A titled band of the page. */
export function Section({ id, title, lead, children }: SectionProps) {
  return (
    <section id={id} className={styles.section}>
      <Container>
        <header className={styles.header}>
          <h2 className={styles.title}>{title}</h2>
          {lead && <p className={styles.lead}>{lead}</p>}
        </header>
        {children}
      </Container>
    </section>
  );
}
