/**
 * Screener preset page checks (main-app spec 321 §10.2).
 *
 *   npm run check:screener
 *
 * Every docs/screener/<slug>.md: required frontmatter, a `view` the site's
 * table can apply (known columns, ops and venue codes), file name = slug,
 * and `related` slugs that exist. A failing page is not served by the API.
 *
 * CONTENT_DOCS_DIR overrides the docs directory (default: ./docs).
 */
import path from 'path'
import { checkScreenerDir } from '../src/screener/checkScreener'

const DOCS_DIR =
  process.env.CONTENT_DOCS_DIR ?? path.join(__dirname, '..', 'docs')

checkScreenerDir(path.join(DOCS_DIR, 'screener'))
  .then((errors) => {
    if (errors.length) {
      console.error(`✗ ${errors.length} screener page problem(s):`)
      errors.forEach((e) => console.error(`  ${e}`))
      process.exit(1)
    }
    console.log('✓ screener pages pass the spec 321 §10.2 checks')
  })
  .catch((error) => {
    console.error(`✗ check:screener could not run: ${error?.message || error}`)
    process.exit(1)
  })
