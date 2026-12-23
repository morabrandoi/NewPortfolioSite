import { Section } from '../ui/Section.js';
import { SECTION_IDS } from './content.js';
import styles from './Skills.module.css';

export function Skills() {
  return (
    <Section
      id={SECTION_IDS.skills}
      title="What I Use"
      lead="I use whatever is needed to get the job done. Though the right tool can make things easier and in my experience these are the ones that have helped me."
    >
      <div className={styles.cards}>
        <article className={styles.card}>
          <h3>Full-Stack</h3>
          <p>
            My front end framework of choice is <strong>React.js</strong>. I Like to connect that to
            a backend using <strong>Node.js</strong> and the <strong>Nest.js</strong> framework
            using <strong>Express.js</strong>. All of these in <strong>TypeScript</strong> for the
            type safety is a must. And then <strong>Prisma</strong> as ORM and migration tool is
            also very helpful to connect the backend to a database instance.
          </p>
          <p>
            I plan on soon learning <strong>Tailwind CSS</strong> to round out my front end
            knowledge. I will put the majority of my attention into the backend however, where I
            want to use <strong>Next.js</strong> in my <em>next</em> project to facilitate
            server-side rendering. I have so far worked on projects that have rolled their own auth
            but I want to and will look into <strong>Auth.js.</strong>
          </p>
        </article>
        <article className={styles.card}>
          <h3>Infra</h3>
          <p>
            For infrastructure, I am very comfortable with <strong>AWS</strong> services like{' '}
            <strong>S3</strong>, <strong>EC2</strong>, <strong>Redshift</strong>,{' '}
            <strong>SQS</strong>, <strong>Lambda</strong>, and a few more. These are my go-to tools
            when it comes to designing infrastructure and focusing on scale. To build and deploy
            that infrastructure I have gained experience in <strong>Gitlab CI/CD</strong> patterns
            and <strong>Kubernetes</strong> containers built with <strong>Docker</strong>.<br />
            When scripting is required my language of choice is <strong>Python</strong> which I know
            very well including its more data-science oriented libraries such as{' '}
            <strong>NumPy</strong> and some light <strong>TensorFlow</strong>.
          </p>
          <p>
            I plan on soon exploring the space of solutions for observability and log monitoring
            like <strong>Axiom</strong>. Though I do have experience in ETL, I also want to explore
            methods of making more robust pipelines like <strong>AWS Step Functions.</strong>
          </p>
        </article>
      </div>
    </Section>
  );
}
