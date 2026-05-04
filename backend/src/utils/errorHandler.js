/**
 * Middleware central de erros do Express (4 argumentos).
 * Deve ser registrado por último em app.js.
 */
export function errorHandler(err, req, res, next) {
  const status = err.statusCode ?? 500
  const message = err.message ?? 'Erro interno no servidor'
  if (process.env.NODE_ENV !== 'production') {
    console.error(`[Error] ${status} ${req.method} ${req.path} — ${message}`)
  }
  res.status(status).json({ error: message })
}
