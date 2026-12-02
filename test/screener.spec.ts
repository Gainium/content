import { describe, it, before, after } from 'mocha'
import { expect } from 'chai'
import path from 'path'
import { AddressInfo } from 'net'
import { Server } from 'http'
import { contentLoader } from '../src/contentLoader'
import { createServer } from '../src/server'
import { parseScreenerSource } from '../src/contentParser'
import {
  validateScreenerFrontmatter,
  validateScreenerView,
} from '../src/screener/validateScreener'
import { checkScreenerDir } from '../src/screener/checkScreener'

/**
 * Screener preset pages (main-app spec 321 §10.2). Fixtures: `fixture-gainers`
 * and `fixture-venue` are valid; the other five each break one rule (unknown
 * column, unknown op, unknown venue code, no view, no h1) and must never be
 * served.
 */
const FIXTURES = path.join(__dirname, 'fixtures', 'docs')
const VALID = ['fixture-gainers', 'fixture-venue']
const INVALID = [
  'fixture-bad-column',
  'fixture-bad-op',
  'fixture-bad-venue',
  'fixture-no-view',
  'fixture-no-h1',
]

let server: Server
let baseUrl: string
let previousLogLevel: string | undefined

const get = async (route: string) => {
  const response = await fetch(`${baseUrl}${route}`)
  return { status: response.status, json: (await response.json()) as any }
}

const okView = () => ({
  filters: [{ column: 'volume24h', op: 'gte', value: 1e6 }],
  sort: { column: 'change24h', desc: true },
})

describe('screener content API (spec 321 §10.2)', () => {
  before(async () => {
    previousLogLevel = process.env.LOG_LEVEL
    process.env.LOG_LEVEL = 'error'
    await contentLoader.loadFromDirectory(FIXTURES)
    server = createServer().listen(0)
    await new Promise((resolve) => server.once('listening', resolve))
    baseUrl = `http://127.0.0.1:${(server.address() as AddressInfo).port}`
  })

  after(async () => {
    await new Promise((resolve) => server.close(resolve))
    if (previousLogLevel === undefined) delete process.env.LOG_LEVEL
    else process.env.LOG_LEVEL = previousLogLevel
  })

  it('GET /screener lists every valid page, never an invalid one', async () => {
    const { status, json } = await get('/screener')
    expect(status).to.equal(200)
    expect(json.data.map((d: any) => d.slug)).to.deep.equal(VALID)
    expect(json.pagination).to.include({ total: 2, page: 1, hasNext: false })
  })

  it('a list item carries exactly the contract fields', async () => {
    const { json } = await get('/screener')
    const item = json.data[0]
    expect(Object.keys(item).sort()).to.deep.equal(
      [
        'slug',
        'title',
        'description',
        'h1',
        'question',
        'updated',
        'related',
        'view',
      ].sort(),
    )
    // unquoted YAML date served as a string
    expect(item.updated).to.equal('2026-12-02')
    expect(item.view.sort).to.deep.equal({ column: 'change24h', desc: true })
    expect(item.view.filters[1]).to.deep.equal({
      column: 'marketCapRank',
      op: 'between',
      value: [21, 300],
    })
  })

  it('drops related slugs that have no page; a missing related is []', async () => {
    const { json } = await get('/screener')
    const [gainers, venue] = json.data
    expect(gainers.related).to.deep.equal(['fixture-venue'])
    expect(venue.related).to.deep.equal([])
  })

  it('paginates only when asked', async () => {
    const { json } = await get('/screener?limit=1&page=2')
    expect(json.data.map((d: any) => d.slug)).to.deep.equal(['fixture-venue'])
    expect(json.pagination).to.include({ total: 2, totalPages: 2 })
  })

  it('GET /screener/:slug has the /indicators/:slug shape plus faq and view', async () => {
    const { status, json } = await get('/screener/fixture-gainers')
    expect(status).to.equal(200)
    expect(Object.keys(json).sort()).to.deep.equal(['content', 'metadata'])
    expect(json.metadata).to.include({
      slug: 'fixture-gainers',
      title: 'Fixture gainers',
      h1: 'Fixture gainers',
      question: 'Which fixture coins rose the most?',
      updated: '2026-12-02',
    })
    expect(json.metadata.faq).to.have.length(2)
    expect(json.metadata.faq[0]).to.deep.equal({
      q: 'Zebra question one?',
      a: 'Zebra answer one.',
    })
    expect(json.metadata.view.columns).to.include('sparkline7d')
    expect(json.content).to.match(/^## What the list shows/)
  })

  it('404s every invalid page and an unknown slug', async () => {
    for (const slug of [...INVALID, 'nope']) {
      const { status, json } = await get(`/screener/${slug}`)
      expect(status, slug).to.equal(404)
      expect(json).to.deep.equal({ error: 'Document not found' })
    }
  })

  it('does not leak into /help, /blog or /search', async () => {
    expect((await get('/help/fixture-gainers')).status).to.equal(404)
    expect((await get('/blog/fixture-gainers')).status).to.equal(404)
    const help = await get('/help')
    expect(help.json.data.map((d: any) => d.slug)).not.to.include(
      'fixture-gainers',
    )
    const search = await get('/search?q=zebrafixture')
    expect(search.json.data.map((d: any) => d.slug)).not.to.include.members(
      VALID,
    )
  })
})

describe('screener view validation (spec 321 §10.2)', () => {
  it('accepts every op on a column of the right kind', () => {
    expect(
      validateScreenerView({
        filters: [
          { column: 'change24h', op: 'gte', value: 5 },
          { column: 'athDistance', op: 'lte', value: -50 },
          { column: 'marketCapRank', op: 'between', value: [21, 300] },
          { column: 'perpVenues', op: 'eq', value: 0 },
          { column: 'exchanges', op: 'in', value: ['okx', 'okxLinear'] },
          { column: 'exchanges', op: 'eq', value: 'kraken' },
          { column: 'categories', op: 'in', value: ['Meme'] },
          { column: 'symbol', op: 'eq', value: 'btc' },
        ],
        sort: { column: 'absChange24h', desc: false },
        columns: ['symbol', 'price', 'perpVenues', 'sparkline7d'],
      }),
    ).to.deep.equal([])
    expect(
      validateScreenerView({ filters: [], sort: okView().sort }),
    ).to.deep.equal([])
  })

  it('refuses an unknown column, op or key', () => {
    const bad = (filter: unknown) =>
      validateScreenerView({ ...okView(), filters: [filter] })
    expect(bad({ column: 'rsi14', op: 'gte', value: 70 })[0]).to.match(
      /not a screener column/,
    )
    expect(bad({ column: 'change24h', op: 'gt', value: 5 })[0]).to.match(
      /must be one of/,
    )
    expect(
      bad({ column: 'change24h', op: 'gte', value: 5, unit: '%' })[0],
    ).to.match(/unknown key "unit"/)
    expect(validateScreenerView({ ...okView(), limit: 15 })[0]).to.match(
      /unknown key "limit"/,
    )
  })

  it('refuses a value that does not fit the op or the column', () => {
    const bad = (filter: unknown) =>
      validateScreenerView({ ...okView(), filters: [filter] })
    expect(
      bad({ column: 'volume24h', op: 'gte', value: '10M' }),
    ).to.have.length(1)
    expect(
      bad({ column: 'change24h', op: 'between', value: [5] }),
    ).to.have.length(1)
    expect(
      bad({ column: 'change24h', op: 'between', value: [9, 1] }),
    ).to.have.length(1)
    expect(
      bad({ column: 'change24h', op: 'in', value: [1, 2] }),
    ).to.have.length(1)
    expect(bad({ column: 'exchanges', op: 'gte', value: 1 })).to.have.length(1)
    expect(bad({ column: 'exchanges', op: 'in', value: [] })).to.have.length(1)
    expect(bad({ column: 'sparkline7d', op: 'gte', value: 1 })).to.have.length(
      1,
    )
  })

  it('refuses a venue code the screener does not use', () => {
    const errors = validateScreenerView({
      ...okView(),
      filters: [
        { column: 'exchanges', op: 'in', value: ['binance', 'Binance'] },
      ],
    })
    expect(errors).to.deep.equal([
      'view.filters[0]: "Binance" is not a screener venue code',
    ])
  })

  it('refuses a bad sort or column list', () => {
    expect(validateScreenerView({ filters: [] })).to.have.length(1)
    expect(
      validateScreenerView({
        filters: [],
        sort: { column: 'sparkline7d', desc: true },
      }),
    ).to.have.length(1)
    expect(
      validateScreenerView({
        filters: [],
        sort: { column: 'price', desc: 'yes' },
      }),
    ).to.have.length(1)
    expect(
      validateScreenerView({ ...okView(), columns: ['price', 'price'] }),
    ).to.have.length(1)
    expect(
      validateScreenerView({ ...okView(), columns: ['price', 'rsi'] }),
    ).to.have.length(1)
    expect(validateScreenerView({ ...okView(), columns: [] })).to.have.length(1)
  })

  it('requires the frontmatter fields the site renders', () => {
    const errors = validateScreenerFrontmatter({ view: okView() })
    for (const field of [
      'title',
      'slug',
      'description',
      'h1',
      'question',
      'updated',
      'faq',
    ])
      expect(errors.join('\n'), field).to.include(`"${field}"`)
    expect(
      validateScreenerFrontmatter({
        title: 'T',
        slug: 'Top_Gainers',
        description: 'D',
        h1: 'H',
        question: 'Q',
        updated: '2 Dec',
        faq: [{ q: 'Q' }],
        related: 'x',
        view: okView(),
      }),
    ).to.have.length(4)
  })

  it('an invalid page parses to no doc', () => {
    const raw = `---\ntitle: T\nslug: t\ndescription: D\nh1: H\nquestion: Q\nupdated: 2026-12-02\nfaq: [{ q: Q, a: A }]\nview: { filters: [{ column: rsi, op: gte, value: 1 }], sort: { column: price, desc: true } }\n---\nBody`
    const { doc, errors } = parseScreenerSource(raw)
    expect(doc).to.equal(undefined)
    expect(errors).to.have.length(1)
  })
})

describe('check:screener (spec 321 §10.2)', () => {
  it('reports every invalid fixture and the dangling related slug', async () => {
    const errors = await checkScreenerDir(path.join(FIXTURES, 'screener'))
    for (const slug of INVALID)
      expect(
        errors.some((e) => e.startsWith(`${slug}.md:`)),
        slug,
      ).to.equal(true)
    expect(errors).to.include(
      'fixture-gainers.md: related "fixture-missing" is not a screener page',
    )
    expect(errors.some((e) => e.startsWith('fixture-venue.md'))).to.equal(false)
  })

  it('the published pages pass', async () => {
    const errors = await checkScreenerDir(
      path.join(__dirname, '..', 'docs', 'screener'),
    )
    expect(errors).to.deep.equal([])
  })
})
