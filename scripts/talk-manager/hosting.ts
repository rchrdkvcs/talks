import type { Talk } from './domain.ts'
import { existsSync } from 'node:fs'
import fs from 'node:fs/promises'
import { resolve } from 'node:path'
import { distDir, talkBuildOutput, talkPublicBase } from './paths.ts'

interface Route {
  route: string
  rewrite?: string
}

// Each Talk is a single-page app under its own base, so deep links such as
// /fyc/3 must serve /fyc/index.html. Azure Static Web Apps has one global
// navigation fallback and applies a route rewrite even to existing files, so
// every built file or folder of a Talk is listed first to be served as is.
async function talkRoutes(talk: Talk): Promise<Route[]> {
  const base = talkPublicBase(talk.slug)
  const entries = await fs.readdir(talkBuildOutput(talk.slug), { withFileTypes: true })

  // A folder needs a wildcard to cover the files inside it.
  const servedAsIs = entries.map((entry) => {
    const route = `${base}${entry.name}`
    if (entry.isDirectory())
      return { route: `${route}/*` }
    return { route }
  })

  return [
    ...servedAsIs,
    { route: `${base}*`, rewrite: `${base}index.html` },
  ]
}

export async function generateHostingConfig(talks: Talk[]) {
  const routes: Route[] = []

  for (const talk of talks.filter(talk => existsSync(talkBuildOutput(talk.slug))))
    routes.push(...await talkRoutes(talk))

  await fs.writeFile(
    resolve(distDir, 'staticwebapp.config.json'),
    `${JSON.stringify({ routes }, null, 2)}\n`,
    'utf-8',
  )
}
