# Younes Ghalloum — Portfolio

A bilingual (English / French) developer portfolio with a WebGL hero and a slideshow layout on desktop. Built with [Astro](https://astro.build) as a static site.

**Live site:** https://younesghalloum.dev

![Intro slide: name, stack and the WebGL shader background](docs/screenshots/intro.jpg)

![Projects slide: one project at a time, with GitHub and Live demo buttons](docs/screenshots/projects.jpg)

## What's in it

- **Slideshow on desktop:** intro, about, skills, projects, journey and contact as slides, each pair with its own hand-built transition. Wheel, arrow keys, the dots on the right, the nav and deep links like `/#skills` all work. Projects step one at a time.
- **Scroll or slide view:** a toggle in the nav switches layouts and remembers your choice. Phones, touch screens, small windows and `prefers-reduced-motion` get the normal scrolling page, and the slideshow turns itself off if its code fails to load.
- **WebGL hero:** a fragment-shader background that drifts from slide to slide, plus a cursor-reactive particle layer (skipped when WebGL runs on the CPU).
- **Project cards:** 3D tilt with a moving glare, a GitHub button and a Live demo button (disabled until a project is hosted).
- **Two languages:** English at `/` and French at `/fr/`, with `hreflang` links.
- **Light and dark theme,** dark by default, remembered between visits.
- **Resilient:** content stays visible if scripts fail, and the animation code loads after the page is idle so it never blocks first paint.

## Built with

Astro, TypeScript, GSAP, Lenis, OGL (WebGL), Vitest, Playwright and Lighthouse CI.

## Getting started

Node 22 (the version CI uses).

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # static output in dist/
npm run preview
```

On Windows, use the npm scripts rather than calling `astro` or `vitest` directly: they fix a drive-letter casing problem (details in `CLAUDE.md`).

### Checks

```bash
npm run verify:fast     # lint + type check + unit tests (seconds)
npm run verify          # + test build, HTML validation, Playwright, Lighthouse, security
npm run dev:mock        # dev server with a local mock of the contact-form endpoint
```

## Deployment

Pushes to `main` run the checks in GitHub Actions, build the site and rsync `dist/` to a VPS where Nginx serves it with a Certbot HTTPS certificate (see `.github/workflows/deploy.yml`). Connection details live in GitHub Actions secrets, and the Nginx file is in `deploy/nginx.conf.example`.

## Contact

- Email: simplelogin-newsletter.festivity961@simplelogin.com
- GitHub: [GHYounesse](https://github.com/GHYounesse)
- LinkedIn: [younes-ghalloum](https://www.linkedin.com/in/younes-ghalloum-09888a290)
