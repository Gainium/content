import { SCREENER_COLUMNS, SCREENER_OPS, ScreenerColumn } from '../types'

/**
 * Screener preset pages (main-app spec 321 §10.2). An article's frontmatter
 * carries the `view` the site applies to its screener table, so a new
 * article is a new preset page. A page with any problem here is not served
 * and fails `check:screener`: a wrong view would publish a wrong list.
 */

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/

/** Text columns: matched exactly (`eq`) or against a list (`in`). */
const TEXT_COLUMNS: readonly ScreenerColumn[] = ['symbol', 'name']
/** List columns: a row matches when its list holds the value (`eq`) or any of the values (`in`). */
const LIST_COLUMNS: readonly ScreenerColumn[] = ['exchanges', 'categories']
/** Shown, never filtered or sorted on. */
const DISPLAY_ONLY_COLUMNS: readonly ScreenerColumn[] = ['sparkline7d']

/**
 * Venue codes as they appear in the screener API's `exchanges` field (spot,
 * then linear and inverse futures). A code outside this list would match no
 * coin and silently empty the page, so it is refused.
 */
export const SCREENER_EXCHANGE_CODES = [
  'binance',
  'binanceUsdm',
  'binanceCoinm',
  'bybit',
  'bybitLinear',
  'bybitInverse',
  'okx',
  'okxLinear',
  'okxInverse',
  'bitget',
  'bitgetUsdm',
  'bitgetCoinm',
  'kucoin',
  'kucoinLinear',
  'kucoinInverse',
  'kraken',
  'krakenUsdm',
  'krakenCoinm',
  'coinbase',
  'hyperliquid',
  'hyperliquidLinear',
  'aster',
  'asterUsdm',
] as const

const isNonEmptyString = (value: unknown): value is string =>
  typeof value === 'string' && value.trim().length > 0

const isFiniteNumber = (value: unknown): value is number =>
  typeof value === 'number' && Number.isFinite(value)

const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value)

const isColumn = (value: unknown): value is ScreenerColumn =>
  SCREENER_COLUMNS.includes(value as ScreenerColumn)

const unknownKeys = (obj: Record<string, unknown>, allowed: string[]) =>
  Object.keys(obj).filter((key) => !allowed.includes(key))

function validateFilter(filter: unknown, where: string): string[] {
  if (!isObject(filter)) return [`${where} must be { column, op, value }`]
  const errors = unknownKeys(filter, ['column', 'op', 'value']).map(
    (key) => `${where} has unknown key "${key}"`,
  )
  const { column, op, value } = filter
  if (!isColumn(column)) {
    errors.push(`${where}.column "${String(column)}" is not a screener column`)
    return errors
  }
  if (!SCREENER_OPS.includes(op as never)) {
    errors.push(
      `${where}.op "${String(op)}" must be one of ${SCREENER_OPS.join(' | ')}`,
    )
    return errors
  }
  if (DISPLAY_ONLY_COLUMNS.includes(column)) {
    errors.push(`${where}: "${column}" cannot be filtered`)
    return errors
  }
  const textual = TEXT_COLUMNS.includes(column) || LIST_COLUMNS.includes(column)
  if (textual) {
    if (op === 'eq') {
      if (!isNonEmptyString(value))
        errors.push(`${where}: "${column}" eq needs a string value`)
    } else if (op === 'in') {
      if (
        !Array.isArray(value) ||
        value.length === 0 ||
        !value.every(isNonEmptyString)
      )
        errors.push(
          `${where}: "${column}" in needs a non-empty list of strings`,
        )
    } else {
      errors.push(`${where}: "${column}" takes eq or in, not ${op}`)
    }
    if (column === 'exchanges' && errors.length === 0) {
      const codes = (op === 'in' ? value : [value]) as string[]
      codes
        .filter((code) => !SCREENER_EXCHANGE_CODES.includes(code as never))
        .forEach((code) =>
          errors.push(`${where}: "${code}" is not a screener venue code`),
        )
    }
    return errors
  }
  // Numeric columns
  if (op === 'gte' || op === 'lte' || op === 'eq') {
    if (!isFiniteNumber(value))
      errors.push(`${where}: "${column}" ${op} needs a number`)
  } else if (op === 'between') {
    if (
      !Array.isArray(value) ||
      value.length !== 2 ||
      !value.every(isFiniteNumber) ||
      value[0] > value[1]
    )
      errors.push(`${where}: "${column}" between needs [min, max] numbers`)
  } else {
    errors.push(
      `${where}: "${column}" is numeric and takes gte, lte, between or eq`,
    )
  }
  return errors
}

/** Problems with a `view`; empty means the site can apply it. */
export function validateScreenerView(view: unknown): string[] {
  if (!isObject(view))
    return ['"view" is required: { filters, sort, columns? }']
  const errors = unknownKeys(view, ['filters', 'sort', 'columns']).map(
    (key) => `"view" has unknown key "${key}"`,
  )
  if (!Array.isArray(view.filters)) {
    errors.push('"view.filters" must be a list (it may be empty)')
  } else {
    view.filters.forEach((filter, i) =>
      errors.push(...validateFilter(filter, `view.filters[${i}]`)),
    )
  }
  const sort = view.sort
  if (!isObject(sort)) {
    errors.push('"view.sort" is required: { column, desc }')
  } else {
    unknownKeys(sort, ['column', 'desc']).forEach((key) =>
      errors.push(`"view.sort" has unknown key "${key}"`),
    )
    if (!isColumn(sort.column) || DISPLAY_ONLY_COLUMNS.includes(sort.column))
      errors.push(
        `"view.sort.column" "${String(sort.column)}" is not a sortable screener column`,
      )
    if (typeof sort.desc !== 'boolean')
      errors.push('"view.sort.desc" must be true or false')
  }
  if (view.columns !== undefined) {
    const columns = view.columns
    if (!Array.isArray(columns) || columns.length === 0) {
      errors.push('"view.columns" must be a non-empty list when present')
    } else {
      columns
        .filter((c) => !isColumn(c))
        .forEach((c) =>
          errors.push(
            `"view.columns": "${String(c)}" is not a screener column`,
          ),
        )
      if (new Set(columns).size !== columns.length)
        errors.push('"view.columns" lists a column twice')
    }
  }
  return errors
}

/**
 * Validate a screener page's frontmatter. Returns human-readable problems;
 * empty means valid. `updated` may be a Date (gray-matter reads an unquoted
 * YYYY-MM-DD as one); the parser turns it back into a string.
 */
export function validateScreenerFrontmatter(
  data: Record<string, unknown>,
): string[] {
  const errors: string[] = []
  for (const field of [
    'title',
    'slug',
    'description',
    'h1',
    'question',
  ] as const) {
    if (!isNonEmptyString(data[field])) errors.push(`"${field}" is required`)
  }
  if (isNonEmptyString(data.slug) && !SLUG_PATTERN.test(data.slug)) {
    errors.push(`"slug" must be lowercase-kebab-case, got "${data.slug}"`)
  }
  const updated = data.updated
  if (
    !(updated instanceof Date && !isNaN(updated.getTime())) &&
    !(isNonEmptyString(updated) && DATE_PATTERN.test(updated))
  ) {
    errors.push('"updated" is required as YYYY-MM-DD')
  }
  if (
    data.related !== undefined &&
    !(Array.isArray(data.related) && data.related.every(isNonEmptyString))
  ) {
    errors.push('"related" must be a list of screener slugs')
  }
  if (
    !Array.isArray(data.faq) ||
    data.faq.length === 0 ||
    !data.faq.every(
      (item) =>
        isObject(item) && isNonEmptyString(item.q) && isNonEmptyString(item.a),
    )
  ) {
    errors.push('"faq" is required: a list of { q, a }')
  }
  errors.push(...validateScreenerView(data.view))
  return errors
}
