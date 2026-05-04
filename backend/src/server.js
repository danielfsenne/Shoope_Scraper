import 'dotenv/config'
import app from './app.js'

const PORT = process.env.PORT ?? 3001

app.listen(PORT, () => {
  console.log(`✓ Backend rodando em http://localhost:${PORT}`)
  console.log(`  Endpoints disponíveis:`)
  console.log(`    GET /api/search?keyword=<termo>&page=<0-N>`)
  console.log(`    GET /api/item?itemid=<id>&shopid=<id>`)
})
