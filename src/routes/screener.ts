import { Router, Request, Response } from 'express'
import { contentLoader } from '../contentLoader'
import { ParsedScreener, ScreenerListItem } from '../types'
import { paginateArray } from './createContentRouter'

/**
 * Screener preset pages (main-app spec 321 §10.2). Each page's `view` is the
 * saved table state the site applies to /crypto-screener/<slug>, so a new
 * article is a new preset page with no site deploy. Only pages whose view
 * validated at load are here (src/screener/validateScreener.ts).
 *
 * Not part of /help, /blog or /search: these pages are about a live list of
 * coins, which the search feed (Max) has no use for.
 */
const router = Router()

const toListItem = ({ metadata }: ParsedScreener): ScreenerListItem => ({
  slug: metadata.slug,
  title: metadata.title,
  description: metadata.description,
  h1: metadata.h1,
  question: metadata.question,
  updated: metadata.updated,
  related: metadata.related,
  view: metadata.view,
})

// GET /screener[?page=&limit=] — every page unless `limit` is given
router.get('/', (req: Request, res: Response) => {
  const docs = contentLoader.getScreenerPages()
  const page = Math.max(1, parseInt(req.query.page as string) || 1)
  const limit = Math.max(
    1,
    Math.min(1000, parseInt(req.query.limit as string) || docs.length || 1),
  )
  const { data, pagination } = paginateArray(docs, page, limit)
  res.json({ data: data.map(toListItem), pagination })
})

// GET /screener/:slug — same shape as GET /indicators/:slug
router.get('/:slug', (req: Request, res: Response) => {
  const doc = contentLoader.getScreenerPageBySlug(req.params.slug)
  if (!doc) {
    return res.status(404).json({ error: 'Document not found' })
  }
  res.json({ metadata: doc.metadata, content: doc.content })
})

export default router
