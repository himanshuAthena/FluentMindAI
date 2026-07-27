import { db } from './db'

const EXPORT_VERSION = 1

interface ExportPayload {
  version: number
  exportedAt: string
  tables: {
    vocabulary: unknown[]
    mistakes: unknown[]
    conversations: unknown[]
    dailyProgress: unknown[]
    achievements: unknown[]
    roleplays: unknown[]
    stories: unknown[]
  }
  settings: Record<string, string | null>
}

const SETTINGS_KEYS = ['fluentmind-settings', 'fluentmind-auth', 'fluentmind-ui']

export async function exportAllData(): Promise<string> {
  const [vocabulary, mistakes, conversations, dailyProgress, achievements, roleplays, stories] =
    await Promise.all([
      db.vocabulary.toArray(),
      db.mistakes.toArray(),
      db.conversations.toArray(),
      db.dailyProgress.toArray(),
      db.achievements.toArray(),
      db.roleplays.toArray(),
      db.stories.toArray(),
    ])

  const settings: Record<string, string | null> = {}
  for (const key of SETTINGS_KEYS) {
    settings[key] = localStorage.getItem(key)
  }

  const payload: ExportPayload = {
    version: EXPORT_VERSION,
    exportedAt: new Date().toISOString(),
    tables: {
      vocabulary,
      mistakes,
      conversations,
      dailyProgress,
      achievements,
      roleplays,
      stories,
    },
    settings,
  }

  return JSON.stringify(payload, null, 2)
}

export function downloadExport(json: string): void {
  const blob = new Blob([json], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `fluentmind-backup-${new Date().toISOString().slice(0, 10)}.json`
  document.body.appendChild(a)
  a.click()
  a.remove()
  URL.revokeObjectURL(url)
}

export async function importAllData(json: string): Promise<void> {
  const payload = JSON.parse(json) as ExportPayload
  if (!payload || typeof payload !== 'object' || !payload.tables) {
    throw new Error('This file does not look like a FluentMind AI backup.')
  }

  await db.transaction(
    'rw',
    [
      db.vocabulary,
      db.mistakes,
      db.conversations,
      db.dailyProgress,
      db.achievements,
      db.roleplays,
      db.stories,
    ],
    async () => {
      await Promise.all([
        db.vocabulary.clear(),
        db.mistakes.clear(),
        db.conversations.clear(),
        db.dailyProgress.clear(),
        db.achievements.clear(),
        db.roleplays.clear(),
        db.stories.clear(),
      ])
      await Promise.all([
        db.vocabulary.bulkAdd(payload.tables.vocabulary as never[]),
        db.mistakes.bulkAdd(payload.tables.mistakes as never[]),
        db.conversations.bulkAdd(payload.tables.conversations as never[]),
        db.dailyProgress.bulkAdd(payload.tables.dailyProgress as never[]),
        db.achievements.bulkAdd(payload.tables.achievements as never[]),
        db.roleplays.bulkAdd(payload.tables.roleplays as never[]),
        db.stories.bulkAdd(payload.tables.stories as never[]),
      ])
    },
  )

  if (payload.settings) {
    for (const [key, value] of Object.entries(payload.settings)) {
      if (value !== null) localStorage.setItem(key, value)
    }
  }
}

export async function resetAllData(): Promise<void> {
  await Promise.all([
    db.vocabulary.clear(),
    db.mistakes.clear(),
    db.conversations.clear(),
    db.dailyProgress.clear(),
    db.achievements.clear(),
    db.roleplays.clear(),
    db.stories.clear(),
  ])
  for (const key of SETTINGS_KEYS) {
    localStorage.removeItem(key)
  }
}
