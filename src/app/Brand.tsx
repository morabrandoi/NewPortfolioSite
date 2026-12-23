import styles from './Brand.module.css';

/** The name as a wordmark; links to the top of the page. */
export function Brand({ className = '' }: { className?: string }) {
  return (
    <a href="#" className={`${styles.brand} ${className}`}>
      Brando Mora
    </a>
  );
}
