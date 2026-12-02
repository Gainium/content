import fs from 'fs/promises'
import path from 'path'
import matter from 'gray-matter'
import {
  BlogPostFrontmatter,
  HelpDocFrontmatter,
  IndicatorFrontmatter,
  ParsedBlogPost,
  ParsedHelpDoc,
  ParsedIndicator,
  ParsedScreener,
  ParsedStrategy,
  ScreenerFrontmatter,
  StrategyFrontmatter,
} from './types'
import { validateIndicatorFrontmatter } from './indicators/validateIndicator'
import { validateStrategyFrontmatter } from './strategies/validateStrategy'
import { validateScreenerFrontmatter } from './screener/validateScreener'

/**
 * The one parse + validate path for content files. The API server
 * (contentLoader) and the CI check (scripts/check-indicators.ts) both go
 * through these functions, so CI sees exactly what the server would serve.
 */

const REQUIRED_HELP_FIELDS = [
  'id',
  'name',
  'slug',
  'description',
  'createdAt',
  'updatedAt',
  'publishedAt',
  'locale',
  'categories',
] as const
const REQUIRED_BLOG_FIELDS = [
  'title',
  'slug',
  'excerpt',
  'createdAt',
  'updatedAt',
  'publishedAt',
  'locale',
] as const

export interface ParseResult<T> {
  /** Undefined when the file must not be served; see `errors`. */
  doc?: T
  errors: string[]
  warnings: string[]
}

export interface MarkdownFile {
  /** File name, e.g. `rsi.md`. */
  file: string
  filePath: string
  raw: string
}

/** Tab-indented frontmatter breaks YAML; convert leading tabs to spaces. */
export function normalizeFrontmatter(rawContent: string): {
  content: string
  normalized: boolean
} {
  const frontmatterMatch = rawContent.match(/^(---\n)([\s\S]*?)(\n---\n?)/)

  if (!frontmatterMatch || !/^\t+/m.test(frontmatterMatch[2])) {
    return { content: rawContent, normalized: false }
  }

  const normalizedFrontmatter = frontmatterMatch[2].replace(/^\t+/gm, (tabs) =>
    '  '.repeat(tabs.length),
  )

  return {
    content: rawContent.replace(
      frontmatterMatch[0],
      `${frontmatterMatch[1]}${normalizedFrontmatter}${frontmatterMatch[3]}`,
    ),
    normalized: true,
  }
}

function parseMarkdown(rawContent: string) {
  const { content: normalizedContent, normalized } =
    normalizeFrontmatter(rawContent)
  const { data, content } = matter(normalizedContent)
  return {
    data: data as Record<string, unknown>,
    content: content.trim(),
    rawContent: normalizedContent,
    warnings: normalized ? ['normalized tab-indented frontmatter'] : [],
  }
}

function missingFields(
  data: Record<string, unknown>,
  required: readonly string[],
): string[] {
  const missing = required.filter((field) => {
    const value = data[field]
    if (Array.isArray(value)) return value.length === 0
    return value === undefined || value === null || value === ''
  })
  return missing.length > 0
    ? [`missing frontmatter fields: ${missing.join(', ')}`]
    : []
}

export function parseHelpDocSource(
  rawContent: string,
): ParseResult<ParsedHelpDoc> {
  const parsed = parseMarkdown(rawContent)
  const errors = missingFields(parsed.data, REQUIRED_HELP_FIELDS)

  // Indicator pages belong in docs/indicators. A non-native one in
  // docs/help would reach every /help consumer (spec 053 invariant I-1).
  if (parsed.data.kind !== undefined) {
    errors.push(
      `help docs cannot declare "kind" (got "${parsed.data.kind}"); indicator pages live in docs/indicators`,
    )
  }

  return {
    doc:
      errors.length === 0
        ? {
            metadata: parsed.data as unknown as HelpDocFrontmatter,
            content: parsed.content,
            rawContent: parsed.rawContent,
          }
        : undefined,
    errors,
    warnings: parsed.warnings,
  }
}

export function parseBlogPostSource(
  rawContent: string,
): ParseResult<ParsedBlogPost> {
  const parsed = parseMarkdown(rawContent)
  const errors = missingFields(parsed.data, REQUIRED_BLOG_FIELDS)
  return {
    doc:
      errors.length === 0
        ? {
            metadata: parsed.data as unknown as BlogPostFrontmatter,
            content: parsed.content,
            rawContent: parsed.rawContent,
          }
        : undefined,
    errors,
    warnings: parsed.warnings,
  }
}

/**
 * An invalid indicator page is never served: e.g. a builtin/community page
 * without a webhook path (`alerts: none`) or without attribution.
 */
export function parseIndicatorSource(
  rawContent: string,
): ParseResult<ParsedIndicator> & {
  data: Record<string, unknown>
  content: string
} {
  const parsed = parseMarkdown(rawContent)
  const errors = validateIndicatorFrontmatter(parsed.data)
  return {
    data: parsed.data,
    content: parsed.content,
    doc:
      errors.length === 0
        ? {
            metadata: parsed.data as unknown as IndicatorFrontmatter,
            content: parsed.content,
            rawContent: parsed.rawContent,
          }
        : undefined,
    errors,
    warnings: parsed.warnings,
  }
}

/** A strategy page (spec 061 §5); its recipe and results are attached by the loader. */
export function parseStrategySource(
  rawContent: string,
): ParseResult<ParsedStrategy> {
  const parsed = parseMarkdown(rawContent)
  const errors = validateStrategyFrontmatter(parsed.data)
  // gray-matter reads an unquoted YYYY-MM-DD as a Date
  for (const key of ['publishedAt', 'updatedAt'])
    if (parsed.data[key] instanceof Date)
      parsed.data[key] = (parsed.data[key] as Date).toISOString().slice(0, 10)
  return {
    doc:
      errors.length === 0
        ? {
            metadata: parsed.data as unknown as StrategyFrontmatter,
            content: parsed.content,
            rawContent: parsed.rawContent,
          }
        : undefined,
    errors,
    warnings: parsed.warnings,
  }
}

/**
 * A screener preset page (main-app spec 321 §10.2). Its frontmatter `view`
 * is what the site's table shows; a page whose view or fields fail
 * validation is never served.
 */
export function parseScreenerSource(
  rawContent: string,
): ParseResult<ParsedScreener> {
  const parsed = parseMarkdown(rawContent)
  const errors = validateScreenerFrontmatter(parsed.data)
  // gray-matter reads an unquoted YYYY-MM-DD as a Date
  if (parsed.data.updated instanceof Date)
    parsed.data.updated = parsed.data.updated.toISOString().slice(0, 10)
  if (parsed.data.related === undefined) parsed.data.related = []
  return {
    doc:
      errors.length === 0
        ? {
            metadata: parsed.data as unknown as ScreenerFrontmatter,
            content: parsed.content,
            rawContent: parsed.rawContent,
          }
        : undefined,
    errors,
    warnings: parsed.warnings,
  }
}

/** `*.md` files of a directory, sorted by name. `exists: false` if absent. */
export async function readMarkdownDir(
  dir: string,
): Promise<{ exists: boolean; files: MarkdownFile[] }> {
  const names = await fs.readdir(dir).catch(() => undefined)
  if (!names) return { exists: false, files: [] }
  const files = await Promise.all(
    names
      .filter((file) => file.endsWith('.md'))
      .sort()
      .map(async (file) => {
        const filePath = path.join(dir, file)
        return { file, filePath, raw: await fs.readFile(filePath, 'utf-8') }
      }),
  )
  return { exists: true, files }
}
