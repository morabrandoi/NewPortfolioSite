import { Arrow } from '../ui/Arrow.js';
import { Section } from '../ui/Section.js';
import { TintedImage } from '../ui/TintedImage.js';
import { JOBS, SECTION_IDS, type Job } from './content.js';
import { linkProps } from './link-props.js';
import styles from './Work.module.css';

export function Work() {
  return (
    <Section id={SECTION_IDS.work} title="Where I've Been">
      <div className={styles.jobs}>
        {JOBS.map((job) => (
          <JobEntry key={job.company} {...job} />
        ))}
      </div>
    </Section>
  );
}

function JobEntry({ company, role, dates, place, highlights, link, image }: Job) {
  return (
    <article className={styles.job}>
      {/* The company's name is beside it, so the logo says nothing new to a screen reader. */}
      <TintedImage className={styles.logo} {...image} alt="" loading="lazy" />
      <div>
        <h3 className={styles.company}>{company}</h3>
        <p className={styles.facts}>
          <span>{role}</span>
          <span>{dates}</span>
          <span>{place}</span>
        </p>
        <ul className={styles.highlights}>
          {highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>
        <a {...linkProps(link.href)} className={styles.link}>
          {link.label}
          <Arrow direction="forward" />
        </a>
      </div>
    </article>
  );
}
