/** 选图喵 — host half: file ingest, preview generation, AI culling, export and agent tools. */
import { XuantumiaoService } from './src/service.js'
import { createXuantumiaoHandler } from './src/http.js'
import { createXuantumiaoTools } from './src/tools.js'

export const name = 'xuantumiao'
export const inject = ['webServer', 'connection', 'tools']

export function apply(ctx) {
  const service = new XuantumiaoService(ctx)
  service.init().catch((error) => {
    console.error('[dsh-xuantumiao] initialization failed:', error)
  })

  ctx.effect(() => () => service.dispose(), 'dsh-xuantumiao: jobs')

  ctx.effect(() => ctx.webServer.register({
    kind: 'prefix',
    path: '/xuantumiao',
    handler: createXuantumiaoHandler(service),
  }), 'dsh-xuantumiao: HTTP routes')

  for (const definition of createXuantumiaoTools(service)) {
    ctx.effect(() => ctx.tools.register(definition), `dsh-xuantumiao: tool ${definition.name}`)
  }
}
