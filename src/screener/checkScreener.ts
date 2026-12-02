import { parseScreenerSource, readMarkdownDir } from '../contentParser'

/**
 * Checks every `docs/screener/<slug>.md` the way the API loads it (main-app
 * spec 321 §10.2): a page that fails here is one the API would not serve.
 * On top of the load-time validation: the file name is the slug, slugs are
 * unique, and every `related` slug is a page that exists.
 */
export async function checkScreenerDir(dir: string): Promise<string[]> {
  const { exists, files } = await readMarkdownDir(dir)
  if (!exists) return [`${dir} not found`]
  const errors: string[] = []
  const pages = new Map<string, string[]>()
  for (const { file, raw } of files) {
    let result
    try {
      result = parseScreenerSource(raw)
    } catch (error) {
      errors.push(`${file}: does not parse: ${(error as Error).message}`)
      continue
    }
    if (!result.doc) {
      result.errors.forEach((e) => errors.push(`${file}: ${e} (not served)`))
      continue
    }
    const { slug, related } = result.doc.metadata
    if (file !== `${slug}.md`) {
      errors.push(`${file}: file name must be "${slug}.md" (its slug)`)
    }
    if (pages.has(slug)) {
      errors.push(`${file}: duplicate slug "${slug}"`)
      continue
    }
    pages.set(slug, related)
  }
  pages.forEach((related, slug) => {
    related
      .filter((r) => !pages.has(r) || r === slug)
      .forEach((r) =>
        errors.push(
          `${slug}.md: related "${r}" is ${r === slug ? 'the page itself' : 'not a screener page'}`,
        ),
      )
  })
  return errors
}
