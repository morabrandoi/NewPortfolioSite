import { Hero } from './Hero.js';
import { SiteFooter } from './SiteFooter.js';
import { SiteHeader } from './SiteHeader.js';
import { Skills } from './Skills.js';
import { Work } from './Work.js';

export function App() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Work />
        <Skills />
      </main>
      <SiteFooter />
    </>
  );
}
