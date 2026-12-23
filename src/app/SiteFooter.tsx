import { Arrow } from '../ui/Arrow.js';
import { Container } from '../ui/Container.js';
import { Brand } from './Brand.js';
import { PROFILE_LINKS, SECTION_IDS } from './content.js';
import { linkProps } from './link-props.js';
import styles from './SiteFooter.module.css';

export function SiteFooter() {
  return (
    <footer id={SECTION_IDS.links} className={styles.footer}>
      <Container>
        <h2 className={styles.title}>Let’s work together</h2>
        <div className={styles.bottom}>
          <div className={styles.links}>
            {PROFILE_LINKS.map(({ label, href }) => (
              <a key={label} {...linkProps(href)} className={styles.link}>
                {label}
                <Arrow direction="outward" />
              </a>
            ))}
          </div>
          <Brand className={styles.brand} />
        </div>
      </Container>
    </footer>
  );
}
