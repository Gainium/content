# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.11.0] - 2026-12-31

### Added

- Indicator library: UT Bot Alerts, with two bot setups and TradingView alert steps.

## [1.10.10] - 2026-12-27

### Fixed

- Help: the article on writing a rule for Max now says that adjusting TP % and closing early share one rule, how to set which comes first, and the length limits.

## [1.10.9] - 2026-12-23

### Changed

- Help: Panic close warning and your own Telegram command for it

## [1.10.8] - 2026-12-22

### Added

- Help: your own Telegram commands in Automations

## [1.10.7] - 2026-12-22

### Added

- Help page for Panic close, and the Panic close action in Automations

## [1.10.6] - 2026-12-21

### Changed

- Webhook, Signal Bot and Automations help: the UUID shown on request, replacing it, and the webhook secret

## [1.10.5] - 2026-12-20

### Added

- Help page on how to report a security issue privately, plus a SECURITY.md

## [1.10.4] - 2026-12-19

### Added

- Self-hosted deployment guide: setting up Telegram and email alerts

## [1.10.3] - 2026-12-19

### Fixed

- Help: the Hyperliquid connection guide explains what your wallet is asked to sign

## [1.10.2] - 2026-12-19

### Added

- Help: taking profit in both currencies on spot DCA bots

## [1.10.1] - 2026-12-19

### Fixed

- The Combo help articles never described the minigrid buy/sel

## [1.10.0] - 2026-12-16

### Added

- Aster crypto screener page (coins on Aster, sorted by 7-day volatility)

## [1.9.0] - 2026-12-16

### Added

- Help: Connect to Aster, Unlimited trading on Aster, and Renew your Aster API wallet

### Changed

- Help: Connect to Aster explains how to join the Aster beta
- Help: the Aster guides cover spot as well as futures: one connection for both markets, the builder fee per market on the Free integration (0.07% spot, 0.045% futures), and one API wallet renewal for both

### Fixed

- Help: the Aster guides describe what happens to refused orders while the builder fee approval or API wallet is missing, when the builder fee is charged, and that Aster is cloud only for now

## [1.8.6] - 2026-12-14

### Changed

- Grid trailing help: screenshots

## [1.8.5] - 2026-12-14

### Changed

- Grid trailing help: futures grids

## [1.8.4] - 2026-12-14

### Added

- Help article: grid trailing up and trailing down (beta)

## [1.8.3] - 2026-12-13

### Changed

- Trailing orders help: combo take profit trailing distance goes up to 250 points

## [1.8.2] - 2026-12-11

### Changed

- Trailing orders help: what happens when a trailing take profit fires but does not close

## [1.8.1] - 2026-12-10

### Changed

- Combo bot help: minimum take profit as a price move, with the leverage table

## [1.8.0] - 2026-12-10

### Added

- Help article: trailing orders

## [1.7.9] - 2026-12-09

### Changed

- Help: Adaptive Close and Combo bot articles name the Advanced section (was Experimental)

## [1.7.8] - 2026-12-09

### Added

- Help: Coin Lists article (lists, the blacklist, Add from list, following a list)

## [1.7.7] - 2026-12-09

### Changed

- Reverse grid and DCA walkthrough guides link the live bear market and fear and greed pages

## [1.7.6] - 2026-12-07

### Changed

- Help articles and strategies say DCA orders

## [1.7.5] - 2026-12-05

### Security

- Updated development tooling dependencies (cross-spawn, glob, minimatch, esbuild) to patched releases

## [1.7.4] - 2026-12-02

### Changed

- Most volatile screener list now filters on 7-day volatility of 15% or more and 1-day volatility of 3% or more, not only on volume

## [1.7.3] - 2026-12-02

### Added

- Screener: most volatile coins preset page.

## [1.7.2] - 2026-12-02

### Added

- Screener articles can use indicator columns (RSI, Bollinger %B, volume oscillator, MA ratio) in their views.

## [1.7.1] - 2026-12-02

### Changed

- Signal Bots help: the form's new layout (one quote currency, base order size with balance, execution blocks incl. signal close execution, global variables, credit cost in the footer) and how signal closes and reversals use the close execution

## [1.7.0] - 2026-12-02

### Added

- Screener preset pages: `GET /screener` and `GET /screener/:slug` serve articles from `docs/screener`, each carrying the screener view (filters, sort, columns) its page shows; a page with an invalid view or missing fields is not served, and `npm run check:screener` reports it

## [1.6.0] - 2026-12-02

### Added

- Help article for Signal Bots: running a TradingView strategy from one alert, guards, signal log and troubleshooting; cross-links from related articles

### Changed

- Signal Bots and Bot Credit System articles: Signal Bot pricing (10 credits per max open deal), per-bot alert secret and regeneration, pairs added from the signal with quote, allow and block filters

## [1.5.0] - 2026-11-28

### Added

- GET /strategies/recipes serves every strategy recipe, with or without a write-up, so the strategy library can test new recipes

### Changed

- check:strategies also checks recipes that have no page, and accepts a tunedOn window for tuned recipes

## [1.4.0] - 2026-11-16

### Added

- Indicator pages for On-Balance Volume, Chaikin Money Flow and Choppiness Index; KAMA, ALMA and LSMA on the Moving Averages and Moving Average Ratio pages, with edge recipes for all of them

## [1.3.5] - 2026-11-16

### Changed

- Help: DCA mode by indicators covers levels with several AND/OR conditions; AND/OR and indicator articles updated

## [1.3.4] - 2026-11-15

### Changed

- Order execution help: chasing limit waits at the best bid or ask

## [1.3.3] - 2026-11-15

### Added

- Help article: order execution for base orders, DCA, take profit and stop loss

## [1.3.2] - 2026-11-12

### Changed

- Exchange connection guides link to Gainium's sign-up page for Binance, Bitget, Bybit, Kraken, KuCoin and OKX

## [1.3.1] - 2026-11-09

### Security

- Updated the qs dependency to 6.16.2 to pick up an upstream fix for a crash when serializing comma-format arrays

## [1.3.0] - 2026-10-25
### Added
- Indicator edge data: `docs/indicators/<slug>.edge.json` holds the price behaviour of an
  indicator's common settings against random entries, and `<slug>.edge-recipe.json` the
  settings to test.
- `GET /indicators/:slug` includes `edge`, the parsed `<slug>.edge.json`, when the page has
  one. The response is otherwise unchanged.
- `npm run check:indicators` validates every edge data file: its shape; no verdict on too few
  moves; no edge or worse-than-random label where the robustness check found it fragile; every
  label consistent with its edge and luck band; every number in the commentary present in the
  data; dated, and no more than 45 days old; and the style rules. Recipes are checked for their
  required keys.

## [1.2.1] - 2026-10-25
### Added
- `npm run images:check`: lists every image under `docs/images` that is not optimized and
  exits non-zero; runs in CI.
- The pre-commit hook optimizes staged images under `docs/images` and stages the result.
### Changed
- `npm run images:webp` re-encodes a WebP whenever it is missing, older than its source,
  wider than the max width, or not written by the optimizer (tracked by a source hash stored
  in the WebP). Width is capped at 1600 px (`--max-width` or `IMAGE_MAX_WIDTH`), quality 80,
  metadata stripped. PNG sources are losslessly recompressed when that makes them smaller.
  Accepts file or folder arguments and `--staged`.
- All images under `docs/images` re-encoded with these settings; WebP files are about 30%
  smaller overall. File names and URLs are unchanged.

## [1.2.0] - 2026-10-25
### Added
- Writing style guide (`docs/STYLE.md`) and a style check (`npm run check:style`) that rejects
  stock filler phrases and time-window claims in indicator pages.
- Indicator page template v2: opening answer, definition and formula, settings and tips,
  trading setups, using it in Gainium, related indicators and FAQ, validated by `check:indicators`.
- Settings tables generated from the indicator catalog (`scripts/describe-native.ts`) and
  checked against it, so documented defaults cannot drift.
### Changed
- All built-in indicator pages rewritten to template v2, with new charts and screenshots.

## [1.1.0] - 2026-10-24
### Added
- Indicator library content type (`docs/indicators/`) and API:
  `GET /indicators`, `GET /indicators/:slug`, `GET /indicators/manifest`.
  Built-in Gainium indicators are returned by default; other indicator pages
  only with `?include=all`.
- `/search` returns Gainium indicator pages with `source: "indicator"`.
- `npm run check:indicators`: validates indicator pages and checks them
  against the dashboard's indicator catalog; runs in CI.

### Changed
- The indicator articles moved from `docs/help/` to `docs/indicators/`
  unchanged. `GET /help/:slug` still answers for them, with a `movedTo` field.
- `INDICATORS_HELP_COMPAT` (default on): `/help` listings and `/search` keep
  returning the moved articles as help items, marked with `movedTo`, until
  clients have moved to `/indicators`.
- Help listings are sorted by slug. A content reload swaps in the new corpus
  at once instead of clearing it first.

## [1.0.4] - 2026-09-03
### Added
- CI now runs a real `npm test` (mocha) on every PR. This repo had no
  test runner or CI before; `test/placeholder.spec.ts` is a stand-in
  until real coverage lands.

## [1.0.3] - 2026-06-02
### Added
- Self-hosted deployment guide help article (`docs/help/Gainium Self-Hosted — Deployment Guide.md`)

## [1.0.2] - 2026-05-14
### Added
- Set branch

## [1.0.1] - 2026-03-06
### Added
- New endpoints
  - `GET /categories`
  - `GET /tags`

## [1.0.0] - 2026-03-05
### Added
- Initial release of Gainium Content API service
- Express API server running on port 7570
- Content loading system with intelligent caching (stale-while-revalidate)
- Git integration for automatic content synchronization
- Cron job running every minute to check for content updates
- Full-text search across help documentation and blog posts
- Search result deduplication (highest relevance match per document)
- Pagination support for all collection endpoints
  - Default 100 items per page for metadata-only responses
  - Default 20 items per page for full content responses
  - Configurable limits with max of 1000 items per page
- Help documentation endpoints:
  - `GET /help` - List all help docs (metadata only)
  - `GET /help/full` - List all help docs with full content
  - `GET /help/category/:id` - Filter by category
  - `GET /help/tag/:id` - Filter by tag
  - `GET /help/:slug` - Get single document by slug
- Blog post endpoints:
  - `GET /blog` - List all blog posts (metadata only)
  - `GET /blog/full` - List all blog posts with full content
  - `GET /blog/category/:id` - Filter by category
  - `GET /blog/tag/:id` - Filter by tag
  - `GET /blog/:slug` - Get single post by slug
- Search endpoints:
  - `GET /search?q={query}` - Search with metadata and match excerpts
  - `GET /search/full?q={query}` - Search with full document content
- Metadata endpoint:
  - `GET /metadata` - Git commit information
- Standard Gainium logger with configurable log levels
- Memory-efficient indexing (stores slugs instead of full documents)
- TypeScript with strict mode compilation
- ESLint configuration with automatic formatting
- Prettier code formatting (no semicolons, single quotes)
- Husky pre-commit hooks
- PM2 ecosystem configuration for production deployment
- Comprehensive API documentation in README.md
- Image paths converted to full URLs (https://gainium.io/images/...)
