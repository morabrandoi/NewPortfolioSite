# Portfolio Site: Agent Context

Brando Mora's portfolio: one page, hosted on Vercel at a custom domain. React and
TypeScript, prerendered to static HTML at build time. `CLAUDE.md` and `README.md` are links
to this file.

Until December 2026 the page was made in Webflow and copied here as HTML. This repo is now
the source: nothing is fetched from Webflow, and its fonts and images live here. The last
Webflow export is in git history (`git show 349a44c:public/index.html`).

## Commands

Yarn 4 with Plug'n'Play; any installed `yarn` hands over to the release in this repo.
`yarn install`, then:

| Command | What |
|---|---|
| `yarn dev` | the page, live-reloading |
| `yarn build` / `yarn preview` | build to `dist/`; serve that build |
| `yarn check:changed` | what your change reaches: format, lint, types, tests, build. Before every push |
| `yarn check:all` | every check, for a broad change |
| `yarn test` | Vitest under jsdom |
| `yarn test:browser` | layout and screenshot tests in Chromium (`yarn playwright install chromium` once) |

## Where things are

| Path | What |
|---|---|
| `src/app/content.ts` | jobs, nav and profile links: most edits to the page are here |
| `src/app/Skills.tsx`, `src/app/Hero.tsx` | the prose of the skills cards and the hero |
| `src/app/` | the page's sections, each with its `*.module.css` |
| `src/app/images/` | the pictures, imported by the code that shows them |
| `src/ui/` | shared pieces; every colour and font is in `src/ui/theme.css` |
| `index.html` | the title, description and icons |
| `public/` | files served as they are (the icons) |
| `scripts/prerender.mjs` | the build's last step: writes the rendered page into `dist/index.html` |
| `vercel.json` | hosting: how Vercel builds, and a year's cache for `assets/` |

## Deploys

Vercel's GitHub app does them; there's no deploy command. A push to `main` goes live, and any
other branch gets its own preview link. So `main` stays green: run the checks before pushing,
and if one fails there, fix it or revert at once. To undo a bad deploy, promote the previous
one in Vercel, then revert the commit.

- **Vercel's Hobby plan is for non-commercial sites only.** Ads, payments or a client's work
  here would mean moving host first.
- **Nothing Vercel-only** (its storage, its framework-only APIs): `dist/` is plain files that
  any static host can serve.
- **Yarn is committed** in `.yarn/releases/`, since Vercel would otherwise build with Yarn 1.
- **DNS stays at the registrar,** with only the web records pointing at Vercel. The domain's
  email forwarding lives there too, so moving its nameservers would break email.
- **Keep the two `_acme-challenge` NS records at the registrar,** and the domain's DNS zone in
  Vercel. Through them Vercel can renew the HTTPS certificate; without them it can expire with
  no warning. First renewal due by 2027-03-09: check that the expiry date has moved.
- **`www.brandomora.com` is the main address;** `brandomora.com` redirects to it. That's set in
  Vercel, not here.

## Rules

- **Phone first.** Check anything visible at 390×844 and 1280×800. Tap targets are at least
  44px on a phone, and nothing scrolls sideways. Breakpoints: 480, 768 and 992px.
- **Keep the section ids** in `content.ts` (`Where-I-ve-Been`, `What-I-Do`, `Footer`): old
  links to the site use them.
- **No `index.html` in `public/`.** Vite would copy it over the built page.
- **No `x!` assertions** (ESLint enforces it), and imports end in `.js`.
- **This repo is public.** No secrets, and nothing copied from private repos.

## Tests

Beside the code. `*.test.tsx` runs under jsdom (behaviour, links). Anything about layout goes
in `*.browser.test.tsx`, in real Chromium. `*.visual.browser.test.tsx` compares the page with
the pictures in `src/__screenshots__/<darwin|linux>/`: after a visible change that's meant,
run `yarn test:browser --update` and look at each new picture before committing it. There are
only macOS pictures so far, so those tests skip on Linux.
