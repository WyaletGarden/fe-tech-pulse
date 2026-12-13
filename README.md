# TechPulse

## Project Overview

TechPulse is a technology news and cryptocurrency market tracking platform built with Next.js App Router. It includes a statically generated homepage, incrementally revalidated post details, a server-rendered crypto market, client-side article search, and a browser-persisted reading list.

## Technology Stack

- Next.js 16.5.0 with App Router
- React and React DOM 19.3.1
- TypeScript
- Tailwind CSS 4.3.3
- pnpm 12.23.0 (the repository includes `pnpm-lock.yaml`)
- DummyJSON Posts API for article and tag data
- CoinPaprika API for cryptocurrency market data
- Node.js built-in test runner for API and storage regression tests (no additional test dependencies)

## Project Structure

```text
src/
├── app/                 # App Router pages, root layout, and global styles
├── components/
│   ├── common/          # Navbar and Footer
│   ├── features/        # Homepage cards, bookmarks, hero, tags, search input
│   └── ui/              # Shared UI elements
├── context/             # Reading list state and LocalStorage persistence
├── hooks/               # Reusable React hooks
├── lib/api/             # API access and data fetching
├── types/               # Article and cryptocurrency data types
└── utils/               # Formatting helpers
```

## Prerequisites

- Node.js 20.9 or newer
- pnpm 12.23.0

Enable pnpm through Corepack if needed, then install dependencies:

```bash
corepack enable
pnpm install
```

## Environment Variables

Copy `.env.example` to `.env.local` for local configuration. The example file contains placeholders and public endpoints only; do not put secrets in `NEXT_PUBLIC_*` variables.

| Variable | Purpose | Default / current status |
|---|---|---|
| `NEXT_PUBLIC_POSTS_API_URL` | DummyJSON base URL used by the post data layer | Defaults to `https://dummyjson.com` |
| `CRYPTO_API_URL` | Server-side CoinPaprika base URL | Defaults to `https://api.coinpaprika.com/v1` |

`.env.local` and other environment files remain ignored by Git. `.env.example` is allowed to be tracked.

## Development

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Type Checking and Linting

```bash
pnpm exec tsc --noEmit
pnpm exec eslint src
```

## Automated Tests

```bash
pnpm test
```

The tests use Node.js's built-in test runner and directly import TypeScript modules. Use Node.js 22.18 or newer to run them with native TypeScript type stripping; the application itself supports Node.js 20.9 or newer. Tests use mocked fetch and in-memory storage and do not access browser bookmarks.

## Production Build and Start

```bash
pnpm run build
pnpm start
```

The production build should report `/` with the `○ (Static)` marker.

The build needs outbound network access to DummyJSON while generating static homepage and post data. If the configured `next/font/google` fonts are not already available to the build environment, Google Fonts also needs to be reachable during the build. CI and deployment build environments must allow these requests. The Market route fetches live data from CoinPaprika on each server request. Upstream failures are surfaced by the relevant route; the application does not substitute mock production data.

## API Endpoints

The homepage currently requests data from DummyJSON:

- `GET /posts/tag-list` — topic tags
- `GET /posts?limit=6&sortBy=views&order=desc` — six featured posts
- `GET /posts/{id}` — article details, cached with 30-second revalidation
- `GET /posts/search?q={keyword}` — browser-side article search (no-store)

The post data layer uses `cache: "force-cache"` for the homepage and 30-second revalidation for detail pages. The market route requests `GET https://api.coinpaprika.com/v1/tickers` on each server request with `cache: "no-store"`, sorts by rank, and displays up to 10 assets.

The post API boundary validates unknown response data at runtime, including posts, post collections, and tags. Search uses the same post validators while retaining `no-store` and request cancellation.

The reading list distinguishes empty, malformed, and missing storage data. Migration writes validated legacy bookmarks to the current key before cleanup, retains recoverable raw data after failures, and deduplicates by post ID. When persistence cannot be confirmed, the UI reports memory-only changes or a recovery action separately from hydration status.

## Rendering Strategies

- **Homepage (`/`): SSG — implemented.** It is a Server Component, fetches tags and featured posts in parallel, and is statically rendered.
- **Post detail (`/post/[id]`): ISR — implemented.** IDs 1–5 are prerendered at build time; other valid IDs are generated on demand and cached. The detail fetch revalidates after 30 seconds, and missing articles render the route's Not Found page.
- **Market (`/market`): SSR — implemented.** It fetches CoinPaprika tickers on each request without the Next.js Data Cache, then renders the top 10 ranked assets and server render time. Empty data and API failures have separate states.
- **Search (`/search`): CSR — implemented.** The client debounces input by 400 ms, calls DummyJSON from the browser with `no-store`, validates API responses, cancels obsolete requests, and displays loading, success, empty, and error states.

## Development Progress

- Phases 1–4: project foundation, shared components, and reading list foundation completed.
- Phase 5: homepage SSG completed, including the hero, topic bar, featured posts, and bookmark integration.
- Post-audit remediation: LocalStorage migration and validation, Clear All Bookmarks, shared footer, project metadata, environment example tracking, and this README have been addressed.
- Phase 6: Post Detail ISR implemented with build-time prerendering for IDs 1–5, on-demand static generation for other valid IDs, 30-second revalidation, and Not Found handling.
- Phase 7: Crypto Market SSR implemented with CoinPaprika, no-store fetching, Top 10 ranking, formatters, and error handling.
- Phase 8: client-side article search with `useDebounce`, `SearchInput`, `SearchResults`, and `SkeletonCard`; includes a 400 ms debounce, request cancellation, runtime response validation, retry, loading/empty/error states, and Reading List integration.
- Phase 8 verification: TypeScript, ESLint, production build, and an HTTP 200 smoke test for the initial `/search` shell passed. Browser interaction, debounce timing, responsive layouts, bookmarks, LocalStorage, and hydration remain unverified because no browser was available.
- Phase 9B: runtime API validation, safer reading-list migration and persistence status, and automated API/storage regression tests are implemented. Run `pnpm test` alongside type checking, linting, and the production build. Browser interaction, responsive layouts, accessibility, and hydration still require Phase 9C verification.
