# TechPulse

## Project Overview

TechPulse is a technology news and cryptocurrency market tracking platform built with Next.js App Router. It provides a statically generated homepage, incrementally revalidated post details, a server-rendered crypto market, client-side article search, and a browser-persisted reading list.

## Features

- Homepage with API-provided topic tags and six featured posts.
- Post detail pages with on-demand generation and 30-second revalidation.
- Live top-10 cryptocurrency market data from CoinPaprika.
- Client-side article search with debounce, cancellation, and loading/error states.
- Shared Reading List with LocalStorage migration, persistence warnings, and recovery flow.
- Responsive interface based on the project's Stitch design references.

## Technology Stack

- Next.js 16.5.0 with App Router
- React and React DOM 19.3.1
- TypeScript (strict mode)
- Tailwind CSS 4.3.3
- pnpm 12.23.0 (`pnpm-lock.yaml`)
- DummyJSON Posts API and CoinPaprika API
- Node.js built-in test runner; no additional test dependency

## UI Design System

- Design references: `design/stitch/01_homepage_desktop.html` through `06_system_states_desktop.html`.
- Inter is loaded through `next/font/google`.
- Color, typography, spacing, and shape tokens are defined in `src/app/globals.css` using Tailwind CSS 4 `@theme`.
- Shared UI includes local SVG icons, active route navigation, responsive layouts, and native dialog-based bookmark and recovery flows.

## Project Structure

```text
src/
├── app/                 # App Router pages, root layout, and global styles
│   ├── market/          # Market page, error state, and error boundary
│   ├── post/[id]/       # Post detail and not-found UI
│   └── search/          # Search page
├── components/
│   ├── common/
│   ├── features/        # Hero, tags, cards, bookmarks,
│   │                    # search, storage status, market error state
│   └── ui/              # Badge, Icon, SkeletonCard
├── context/             # ReadingListContext
├── hooks/               # useDebounce
├── lib/
│   ├── api/             # Posts, validation, shared fetch, Search, Crypto
│   └── reading-list-storage.ts
├── types/               # Post and cryptocurrency types
└── utils/               # Formatters
```

## Prerequisites and Installation

- Node.js 20.9 or newer for the application.
- Node.js 22.18 or newer for the test runner's native TypeScript type stripping.
- pnpm 12.23.0.

```bash
corepack enable
pnpm install
```

## Environment Variables

Copy `.env.example` to `.env.local` for local configuration. The example contains public endpoints only. Do not place secrets in `NEXT_PUBLIC_*` variables.

| Variable | Purpose | Default |
|---|---|---|
| `NEXT_PUBLIC_POSTS_API_URL` | DummyJSON base URL used by the post data layer and browser search | `https://dummyjson.com` |
| `CRYPTO_API_URL` | Server-side CoinPaprika base URL | `https://api.coinpaprika.com/v1` |

Environment files are ignored by Git except `.env.example`.

## Development and Quality Checks

```bash
pnpm dev
pnpm exec tsc --noEmit
pnpm exec eslint src
pnpm test
pnpm audit
```

On Windows, the verified commands were run with the `.cmd` suffix, for example `pnpm.cmd test`.

The automated suite uses Node.js's built-in test runner. It covers API validation and error mapping, cache/request options, LocalStorage parsing and migration, persistence failures, and recovery. Tests use mocked fetch and in-memory storage; they do not replace browser interaction testing.

## Production Build and Start

```bash
pnpm run build
pnpm start
```

The build requires outbound access to DummyJSON while generating static homepage and post data. If `next/font/google` fonts are not cached, Google Fonts must also be reachable. Deployment and CI build environments must allow these requests. The Market route fetches live CoinPaprika data on each request; upstream failures are surfaced rather than replaced with mock production data.

## API Endpoints

The post data layer uses DummyJSON:

- `GET /posts/tag-list` — topic tags.
- `GET /posts?limit=6&sortBy=views&order=desc` — six featured posts.
- `GET /posts/{id}` — post detail.
- `GET /posts/search?q={keyword}` — browser-side search.

The Market route requests `GET https://api.coinpaprika.com/v1/tickers`, sorts assets by rank, and displays up to 10 assets. Post API responses are validated at runtime; Search shares the validators while retaining `no-store` and request cancellation.

## Rendering Strategies

- **Homepage (`/`): SSG.** Server Component, `force-static`, tags and featured posts fetched in parallel, API fetches use `force-cache`.
- **Post detail (`/post/[id]`): ISR.** IDs 1–5 prerender at build time; other valid IDs are generated on demand. Revalidation is 30 seconds. Invalid or missing posts return Not Found.
- **Market (`/market`): SSR.** `force-dynamic` and `no-store`; displays the top 10 ranked assets, server timestamp, empty state, and error/retry state.
- **Search (`/search`): CSR.** Client Component with 400 ms debounce, `AbortController`, runtime validation, and loading, success, empty, and error states. The initial route shell is statically generated.

## Reading List Storage

The current LocalStorage key is `techpulse_saved_posts`; the app migrates valid data from the legacy `techpulse-reading-list` key. Migration validates and deduplicates posts, writes the current key before removing the legacy key, and preserves recoverable data when storage operations fail. The UI distinguishes hydration from persistence status and offers a recovery confirmation for corrupted data.

## Final Verification Status

The final automated checks in Phase 9D passed: 36 tests, TypeScript, ESLint, production build, and dependency audit. The test runner reports a non-blocking `MODULE_TYPELESS_PACKAGE_JSON` warning while importing TypeScript modules.

The user confirmed post-redesign browser checks for Visual Review, Reading List, Search, LocalStorage migration, responsive widths (375px, 768px, 1440px), accessibility/keyboard navigation, and hydration/runtime console. Lighthouse results supplied by the user were Desktop averages of 97.75 Performance and 100 for Accessibility, Best Practices, and SEO; Mobile category scores were 98, 100, 100, and 100 respectively. These are user-provided results, not Lighthouse runs performed by this README update.

## Known Limitations and Acceptance Status

- The official Chapter III specification and `docs/requirements.md` were not present for a complete formal compliance audit.
- Lighthouse Mobile scores were not provided per route; field Core Web Vitals were not measured.
- Detailed logs/screenshots for individual manual test cases were not supplied.
- Production build depends on outbound access to DummyJSON and, when fonts are uncached, Google Fonts.
- Phase 9D is conditionally ready for formal acceptance; this status is not a declaration of final acceptance against the missing official specification.

For detailed phase history and verification evidence, see `docs/implementation-report.md`.