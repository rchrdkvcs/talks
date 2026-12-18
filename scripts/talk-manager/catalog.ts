import type { Talk } from './domain.ts'
import fs from 'node:fs/promises'
import { resolve } from 'node:path'
import { catalogDir, distDir, talkPdfHref, talkPublicBase, talkSourceHref } from './paths.ts'
import { selectPublicTalks } from './policy.ts'
import { renderWebIndex } from './web-index.ts'

interface CatalogTalk {
  slug: string
  title: string
  description: string
  status: string
  date: string
  lang: string
  event: string | null
  speaker: string | null
  venue: string | null
  duration: string | null
  tags: string[]
  links: Record<string, string>
}

function catalogTalk(talk: Talk): CatalogTalk {
  const slug = talk.metadata.slug

  return {
    slug,
    title: talk.metadata.title,
    description: talk.metadata.description,
    status: talk.metadata.status,
    date: talk.metadata.date,
    lang: talk.metadata.lang,
    event: talk.metadata.event || null,
    speaker: talk.metadata.speaker || null,
    venue: talk.metadata.venue || null,
    duration: talk.metadata.duration || null,
    tags: talk.metadata.tags,
    links: {
      slides: talkPublicBase(slug),
      pdf: talkPdfHref(slug),
      source: talkSourceHref(slug),
      ...talk.metadata.links,
    },
  }
}

export function catalogData(talks: Talk[]) {
  return talks.map(catalogTalk)
}

export function talkReadme(talk: Talk) {
  const item = catalogTalk(talk)
  const lines = [
    `# ${item.title}`,
    '',
    item.description,
    '',
    '## Metadata',
    '',
    `- Slug: ${item.slug}`,
    `- Status: ${item.status}`,
    `- Date: ${item.date}`,
    `- Language: ${item.lang}`,
  ]

  if (item.event)
    lines.push(`- Event: ${item.event}`)
  if (item.speaker)
    lines.push(`- Speaker: ${item.speaker}`)
  if (item.venue)
    lines.push(`- Venue: ${item.venue}`)
  if (item.duration)
    lines.push(`- Duration: ${item.duration}`)
  if (item.tags.length)
    lines.push(`- Tags: ${item.tags.join(', ')}`)

  lines.push('', '## Links', '', `- Slides: ${item.links.slides}`, `- PDF: ${item.links.pdf}`, `- Source: ${item.links.source}`)

  for (const [label, url] of Object.entries(item.links)) {
    if (!['slides', 'pdf', 'source'].includes(label))
      lines.push(`- ${label}: ${url}`)
  }

  lines.push('', '## Commands', '', '```bash', `npm run dev -- ${item.slug}`, `npm run build -- ${item.slug}`, `npm run export -- ${item.slug}`, '```', '')

  return lines.join('\n')
}

function catalogMarkdown(items: CatalogTalk[]) {
  const lines = [
    '# Talk Catalog',
    '',
    'Generated from Talk Metadata. Run `npm run sync` to refresh.',
    '',
  ]

  for (const item of items) {
    lines.push(`## ${item.title}`, '')
    lines.push(`- Slug: ${item.slug}`)
    lines.push(`- Status: ${item.status}`)
    lines.push(`- Date: ${item.date}`)
    lines.push(`- Language: ${item.lang}`)
    if (item.event)
      lines.push(`- Event: ${item.event}`)
    if (item.tags.length)
      lines.push(`- Tags: ${item.tags.join(', ')}`)
    lines.push(`- Slides: ${item.links.slides}`)
    lines.push(`- PDF: ${item.links.pdf}`)
    lines.push('', item.description, '')
  }

  return lines.join('\n')
}

export async function generateCatalog(talks: Talk[], publicOnly: boolean) {
  const selectedTalks = publicOnly
    ? selectPublicTalks(talks)
    : talks
  const items = catalogData(selectedTalks)

  await fs.mkdir(catalogDir, { recursive: true })
  await fs.writeFile(resolve(catalogDir, 'talks.json'), `${JSON.stringify(items, null, 2)}\n`, 'utf-8')
  await fs.writeFile(resolve(catalogDir, 'README.md'), catalogMarkdown(items), 'utf-8')

  return selectedTalks
}

export async function generateWebIndex(talks: Talk[]) {
  await fs.mkdir(distDir, { recursive: true })
  await fs.writeFile(resolve(distDir, 'index.html'), renderWebIndex(catalogData(talks)), 'utf-8')
}
