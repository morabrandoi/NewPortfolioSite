import commerceCanal from './images/commerce-canal.png';
import meta from './images/meta.png';
import oculus from './images/oculus.jpg';
import realityLabs from './images/reality-labs.jpg';

// The words and links of the page that come in lists. The skills cards' prose is in
// Skills.tsx, since its emphasis is markup.

/** The sections the nav jumps to. Old links to the site use these ids: keep them. */
export const SECTION_IDS = {
  work: 'Where-I-ve-Been',
  skills: 'What-I-Do',
  links: 'Footer',
} as const;

export interface SiteLink {
  label: string;
  href: string;
}

export const NAV_LINKS: readonly SiteLink[] = [
  { label: 'Work', href: `#${SECTION_IDS.work}` },
  { label: 'Skills', href: `#${SECTION_IDS.skills}` },
  { label: 'Links', href: `#${SECTION_IDS.links}` },
  {
    label: 'Resumé',
    href: 'https://drive.google.com/file/d/1GNj-lYH6x7N8xl92xHIzbZMkX3ATT7eK/view?usp=sharing',
  },
];

export const PROFILE_LINKS: readonly SiteLink[] = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/brandomora/' },
  { label: 'GitHub', href: 'https://github.com/morabrandoi' },
];

export interface Job {
  company: string;
  role: string;
  dates: string;
  place: string;
  highlights: readonly string[];
  link: SiteLink;
  image: { src: string; width: number; height: number };
}

export const JOBS: readonly Job[] = [
  {
    company: 'Meta Reality Labs',
    role: 'Software Engineer',
    dates: 'Feb 2024 - Present',
    place: 'New York, NY',
    highlights: [
      'Working in what is formerly CTRL-Labs',
      'Building web and mobile frameworks supporting AI researchers developing machine learning models to decode wrist sEMG signals into mappable gestures.',
      'Working across the full stack from firmware on prototype devices to web and mobile front-ends as well as some backend infra.',
      'Ongoing, stay tuned :)',
    ],
    link: {
      label: 'Meta.com',
      href: 'https://www.meta.com/blog/quest/surface-emg-wristband-electromyography-human-computer-interaction-hci/',
    },
    image: { src: realityLabs, width: 800, height: 455 },
  },
  {
    company: 'Commerce Canal',
    role: 'Software Engineer II',
    dates: 'Mar 2023 - Present',
    place: 'New York, NY',
    highlights: [
      'Designed and implemented ETL pipelines from multiple APIs to centralize data into AWS Redshift and PostgreSql.',
      'Developed analytics tools that computed insights on over $25 million in ecommerce transactions and ads.',
      'Enhanced code quality by leading refactoring, standardization, and automated testing efforts with CI/CD.',
      'Built a multi-source notification service providing time-sensitive info to our internal team of 20+ brand managers.',
    ],
    link: { label: 'commercecanal.com', href: 'https://www.commercecanal.com/' },
    image: { src: commerceCanal, width: 800, height: 450 },
  },
  {
    company: 'Meta',
    role: 'Software Engineer',
    dates: 'Sep 2022 - Nov 2022 (RIF)',
    place: 'New York, NY',
    highlights: [
      'Rapidly adapted to and contributed within the ML pipeline and data infrastructure environment.',
      'Implemented new tests, maintaining the reliability and integrity of the data pipeline for ML models.',
      'Enhanced the internal API, adding seamless data transfers between key-value stores',
    ],
    link: { label: 'Meta.com', href: 'https://meta.com' },
    image: { src: meta, width: 800, height: 450 },
  },
  {
    company: 'Oculus (Meta)',
    role: 'Software Engineer Intern',
    dates: 'May 2021 - Aug 2021',
    place: 'Los Angeles, CA',
    highlights: [
      'Built reusable video thumbnail component for consumption by both Discovery Explore and Store teams',
      'Tested new feature internally, and rolled out to 1000s of public users',
      'A/B testing on video thumbnails with statistically significant increase in key engagement metrics',
    ],
    link: { label: 'Oculus.com', href: 'https://oculus.com' },
    image: { src: oculus, width: 800, height: 450 },
  },
];
