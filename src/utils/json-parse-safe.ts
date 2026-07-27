/**
 * Local models often wrap JSON in markdown fences or add stray prose. This pulls
 * the most plausible JSON object out of raw model output before we hand it to zod.
 */
export function extractJson(text: string): unknown {
  const fenced = text.match(/```(?:json)?\s*([\s\S]*?)```/i)
  const candidate = (fenced?.[1] ?? text).trim()

  try {
    return JSON.parse(candidate)
  } catch {
    // fall through to brace-matching below
  }

  const start = candidate.indexOf('{')
  const end = candidate.lastIndexOf('}')
  if (start !== -1 && end !== -1 && end > start) {
    try {
      return JSON.parse(candidate.slice(start, end + 1))
    } catch {
      // fall through
    }
  }

  throw new Error('Could not find valid JSON in model response')
}
