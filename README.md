# Personal Homepage

A personal homepage scaffold built with Astro and Tailwind CSS.

## Commands

```bash
npm install
npm run dev
```

## Project Structure

```text
src/
  data/       Site content and placeholder cards
  layouts/    Shared page layout
  lib/        RSS data layer placeholder
  pages/      Astro pages
  styles/     Global styles
```

## RSS Integration

The homepage already includes a `getRecentPosts()` data layer in `src/lib/rss.ts`.
Once the RSS feed URL is ready, replace the placeholder data there with a real fetch/parser flow.
