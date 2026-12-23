import { useEffect, useRef, useState } from 'react';
import { Container } from '../ui/Container.js';
import { Brand } from './Brand.js';
import { NAV_LINKS } from './content.js';
import { linkProps } from './link-props.js';
import styles from './SiteHeader.module.css';

/** The name and the nav: links in a row on a laptop, behind a menu button below 992px. */
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);

  // While the menu is open, Escape or a press anywhere outside the header closes it.
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    const onPointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !header.current?.contains(event.target)) setOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [open]);

  return (
    <header ref={header} className={styles.header}>
      <Container>
        <div className={styles.bar}>
          <Brand className={styles.brand} />
          <button
            type="button"
            className={styles.toggle}
            aria-label="Menu"
            aria-expanded={open}
            aria-controls="site-nav"
            onClick={() => setOpen(!open)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4.5 5.25h15v2h-15zm0 4.75h15v2h-15zm0 4.5h15v2h-15z" />
            </svg>
          </button>
          <nav id="site-nav" className={styles.nav} data-open={open}>
            <div className={styles.links}>
              {NAV_LINKS.map(({ label, href }) => (
                <a
                  key={label}
                  {...linkProps(href)}
                  className={styles.link}
                  onClick={() => setOpen(false)}
                >
                  {label}
                </a>
              ))}
            </div>
          </nav>
        </div>
      </Container>
    </header>
  );
}
