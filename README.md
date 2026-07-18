# Personal Homepage

A bilingual personal homepage for Biss, built with Astro and Tailwind CSS.

## Commands

```bash
npm install
npm run dev
```

## Project Structure

```text
src/
  data/       Shared bilingual site content
  layouts/    Shared page layout
  lib/        RSS, daily feed, formatting, and cache helpers
  pages/      Astro pages
  styles/     Global styles
```

## Content Integration

Blog posts are loaded from `https://blog.biss.click/rss.xml`, while daily notes are loaded from the Memos-compatible API at `https://mm.biss.click`. If either service is unavailable, the site shows an honest unavailable state instead of fabricated fallback content.
