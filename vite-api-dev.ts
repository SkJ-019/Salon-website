import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { loadEnv, type Plugin } from 'vite'

const SERVER_VARS = ['DATABASE_URL', 'OWNER_PASSWORD', 'SESSION_SECRET', 'CRON_SECRET']

/** Runs the api/ folder inside `npm run dev`. Vercel does this itself when deployed, so this is local only. */
export function apiDev(): Plugin {
  return {
    name: 'api-dev',
    apply: 'serve',
    configureServer(server) {
      const { root, mode } = server.config
      const vars = loadEnv(mode, root, '')
      for (const name of SERVER_VARS) if (vars[name]) process.env[name] ??= vars[name]

      server.middlewares.use(async (req, res, next) => {
        const url = new URL(req.url ?? '/', `http://${req.headers.host ?? 'localhost'}`)
        if (!url.pathname.startsWith('/api/')) return next()
        try {
          const file = resolve(root, `.${url.pathname}.ts`)
          const valid = /^(\/[a-z][a-z-]*)+$/.test(url.pathname) && existsSync(file)
          const handler = valid ? (await server.ssrLoadModule(file))[req.method ?? 'GET'] : undefined
          if (!handler) {
            res.statusCode = valid ? 405 : 404
            return res.end()
          }
          const chunks: Buffer[] = []
          for await (const chunk of req) chunks.push(chunk as Buffer)
          const response: Response = await handler(
            new Request(url, {
              method: req.method,
              headers: Object.entries(req.headers).map(([k, v]): [string, string] => [k, String(v)]),
              body: chunks.length > 0 ? Buffer.concat(chunks) : undefined,
            }),
          )
          res.statusCode = response.status
          response.headers.forEach((value, key) => res.setHeader(key, value))
          res.end(Buffer.from(await response.arrayBuffer()))
        } catch (error) {
          next(error)
        }
      })
    },
  }
}
