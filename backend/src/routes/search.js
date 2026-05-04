import { Router } from 'express'
import { searchItems } from '../services/shopeeService.js'

const router = Router()

const CDN = 'https://down-br.img.susercontent.com/file/'

function normalizeItem(raw) {
  return {
    itemid: raw.itemid,
    shopid: raw.shopid,
    name: raw.name,
    image: raw.image ? CDN + raw.image : null,
    price: raw.price / 100000,
    priceMax: (raw.price_max ?? raw.price) / 100000,
    currency: 'BRL',
    rating: raw.item_rating?.rating_star ?? 0,
    ratingCount: raw.item_rating?.rating_count?.[0] ?? 0,
    sold: raw.historical_sold ?? raw.sold ?? 0,
    shopName: raw.shop_name ?? '',
    location: raw.shop_location ?? '',
    stock: raw.stock ?? 0,
  }
}

router.get('/', async (req, res, next) => {
  try {
    const keyword = (req.query.keyword ?? '').trim()
    if (!keyword) {
      return res.status(400).json({ error: 'O parâmetro "keyword" é obrigatório.' })
    }
    if (keyword.length > 100) {
      return res.status(400).json({ error: 'A keyword não pode ter mais de 100 caracteres.' })
    }

    const page = Math.max(0, parseInt(req.query.page ?? '0', 10) || 0)

    const data = await searchItems({ keyword, page })

    const rawItems = data.items ?? []
    const items = rawItems.map((entry) => normalizeItem(entry.item_basic ?? entry))
    const totalCount = Math.min(data.total_count ?? rawItems.length, 1000)

    res.json({ items, totalCount, page, keyword })
  } catch (err) {
    next(err)
  }
})

export default router
