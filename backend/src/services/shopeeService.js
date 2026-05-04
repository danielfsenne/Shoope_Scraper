import axios from 'axios'
import { buildHeaders } from '../utils/headers.js'

const SHOPEE_BASE = 'https://shopee.com.br/api/v4'

const shopeeClient = axios.create({
  baseURL: SHOPEE_BASE,
  timeout: 15000,
  headers: buildHeaders(),
})

function shopeeError(message, statusCode = 502) {
  const err = new Error(message)
  err.statusCode = statusCode
  return err
}

/**
 * Busca produtos por palavra-chave.
 * @param {string} keyword
 * @param {number} page  — página 0-indexed
 * @param {number} limit — itens por página (padrão 20)
 */
export async function searchItems({ keyword, page = 0, limit = 20 }) {
  try {
    const response = await shopeeClient.get('/search/search_items', {
      params: {
        by: 'relevancy',
        keyword,
        limit,
        newest: page * limit,
        order: 'desc',
        page_type: 'search',
        scenario: 'PAGE_GLOBAL_SEARCH',
        version: 2,
      },
    })

    const data = response.data
    if (data.error && data.error !== 0) {
      throw shopeeError(`Shopee retornou erro: ${data.error_msg ?? data.error}`)
    }

    return data
  } catch (err) {
    if (err.statusCode) throw err
    const status = err.response?.status ?? 502
    throw shopeeError(
      `Falha ao conectar com a Shopee: ${err.message}`,
      status >= 500 ? 502 : status
    )
  }
}

/**
 * Busca detalhes de um produto específico.
 * @param {number|string} itemid
 * @param {number|string} shopid
 */
export async function getItemDetail({ itemid, shopid }) {
  try {
    const response = await shopeeClient.get('/item/get', {
      params: { itemid, shopid },
    })

    const data = response.data
    if (data.error && data.error !== 0) {
      throw shopeeError(`Shopee retornou erro: ${data.error_msg ?? data.error}`)
    }

    return data
  } catch (err) {
    if (err.statusCode) throw err
    const status = err.response?.status ?? 502
    throw shopeeError(
      `Falha ao buscar produto na Shopee: ${err.message}`,
      status >= 500 ? 502 : status
    )
  }
}
