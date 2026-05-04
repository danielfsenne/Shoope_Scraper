import { Router } from 'express'
import { getItemDetail } from '../services/shopeeService.js'

const router = Router()

const CDN = 'https://down-br.img.susercontent.com/file/'

function normalizeItemDetail(raw) {
  const images = (raw.images ?? []).map((hash) => CDN + hash)
  const attributes = (raw.attributes ?? []).map((attr) => ({
    name: attr.name,
    value: attr.value,
  }))

  const ratingBreakdown = raw.item_rating?.rating_count ?? []

  return {
    itemid: raw.itemid,
    shopid: raw.shopid,
    name: raw.name,
    description: raw.description ?? '',
    images,
    price: raw.price / 100000,
    priceMax: (raw.price_max ?? raw.price) / 100000,
    currency: 'BRL',
    rating: raw.item_rating?.rating_star ?? 0,
    ratingCount: raw.item_rating?.rating_count?.[0] ?? 0,
    ratingBreakdown,
    sold: raw.historical_sold ?? raw.sold ?? 0,
    stock: raw.stock ?? 0,
    shopName: raw.shop_name ?? '',
    shopLocation: raw.shop_location ?? '',
    shopRating: raw.shop_rating ?? 0,
    categories: (raw.categories ?? []).map((c) => c.display_name ?? c.name ?? ''),
    attributes,
  }
}

router.get('/', async (req, res, next) => {
  try {
    const itemid = req.query.itemid
    const shopid = req.query.shopid

    if (!itemid || !shopid) {
      return res.status(400).json({ error: 'Os parâmetros "itemid" e "shopid" são obrigatórios.' })
    }

    const data = await getItemDetail({ itemid, shopid })
    const item = normalizeItemDetail(data.item ?? {})

    res.json({ item })
  } catch (err) {
    next(err)
  }
})

export default router
