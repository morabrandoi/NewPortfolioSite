import { Container } from '../ui/Container.js';
import { TintedImage } from '../ui/TintedImage.js';
import styles from './Hero.module.css';
import portrait from './images/portrait.jpg';

export function Hero() {
  return (
    <section className={styles.hero}>
      <Container>
        <div className={styles.grid}>
          <div className={styles.words}>
            <h1 className={styles.title}>Software Engineer in NYC</h1>
            <p className={styles.lead}>
              From start-ups to industry giants, I work hard to deliver impact via code for both
              short term and long term roadmaps.
            </p>
          </div>
          <TintedImage
            className={styles.portrait}
            src={portrait}
            alt="Brando Mora"
            width={622}
            height={744}
          />
        </div>
      </Container>
    </section>
  );
}
