import type { CommandOptions, Talk } from './domain.ts'
import prompts from 'prompts'

export function selectAuthoringTalks(talks: Talk[]) {
  return talks.filter(talk => talk.metadata.status !== 'archived')
}

export function selectPublicTalks(talks: Talk[]) {
  return talks.filter(talk => talk.metadata.status === 'ready')
}

export function labelTalk(talk: Talk) {
  const meta = [
    talk.metadata.status,
    talk.metadata.date,
    talk.metadata.event,
    talk.metadata.lang,
  ].filter(Boolean).join(' | ')

  return `${talk.slug} - ${talk.metadata.title} (${meta})`
}

// Short label for the interactive picker: the title, plus the status when the
// talk is not ready. The slug and event go in the focused-choice description.
export function pickerChoice(talk: Talk) {
  const { title, status, date, event } = talk.metadata
  return {
    title: status === 'ready'
      ? title
      : `${title} (${status})`,
    description: [talk.slug, date, event].filter(Boolean).join(' · '),
    value: talk.slug,
  }
}

export async function pickTalk(talks: Talk[], options: CommandOptions) {
  if (!talks.length)
    throw new Error('No talks found in ./talks')

  if (options.slug) {
    const talk = talks.find(talk => talk.slug === options.slug)
    if (!talk)
      throw new Error(`Talk not found: ${options.slug}`)
    return talk
  }

  if (options.yes)
    return talks[0]

  const result = await prompts({
    type: 'select',
    name: 'slug',
    message: 'Pick a talk',
    choices: talks.map(pickerChoice),
  })

  const talk = talks.find(talk => talk.slug === result.slug)
  if (!talk)
    throw new Error('No talk selected')

  return talk
}
