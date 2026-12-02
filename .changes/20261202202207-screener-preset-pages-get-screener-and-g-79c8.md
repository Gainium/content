---
bump: minor
section: Added
---
- Screener preset pages: `GET /screener` and `GET /screener/:slug` serve articles from `docs/screener`, each carrying the screener view (filters, sort, columns) its page shows; a page with an invalid view or missing fields is not served, and `npm run check:screener` reports it
