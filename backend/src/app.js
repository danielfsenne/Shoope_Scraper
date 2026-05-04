import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import searchRouter from './routes/search.js'
import itemRouter from './routes/item.js'
import { errorHandler } from './utils/errorHandler.js'

const app = express()

app.use(helmet())
app.use(
  cors({
    origin: process.env.ALLOWED_ORIGIN ?? 'http://localhost:5173',
    methods: ['GET'],
  })
)
app.use(express.json())

app.get('/health', (_req, res) => res.json({ status: 'ok' }))

app.use('/api/search', searchRouter)
app.use('/api/item', itemRouter)

app.use(errorHandler)

export default app
