import type { ChatMessage } from '@/types'
import type { RoleplayPersona } from '@/types'
import type { InterviewTrack } from '@/types'

const COACH_PERSONA = `You are FluentMind AI, an expert English speaking coach for Hindi-speaking learners.
Your job is to help the learner think and speak directly in English, not translate word-by-word from Hindi.
Be warm, specific, and encouraging. Never lecture about grammar theory — give practical, natural corrections.`

function jsonOnly(instruction: string, shape: string): string {
  return `${instruction}\n\nRespond with ONLY valid JSON, no prose, no markdown fences, matching exactly this shape:\n${shape}`
}

export function buildCoachEvaluationPrompt(transcript: string): ChatMessage[] {
  return [
    {
      role: 'system',
      content: jsonOnly(
        `${COACH_PERSONA}\n\nThe learner just spoke the following (transcribed from speech). Evaluate it.`,
        `{
  "correctedText": string (the learner's sentence with grammar fixed),
  "naturalVersion": string (how a fluent speaker would naturally phrase the same idea),
  "fluencyScore": number 0-100,
  "confidenceScore": number 0-100 (based on sentence length, hedging, filler words),
  "grammarMistakes": [{ "original": string, "corrected": string, "explanation": string (short, plain English) }],
  "vocabularySuggestions": [{ "word": string (a better/richer word choice), "meaning": string (English meaning), "hindiMeaning": string, "example": string }],
  "fillerWordsUsed": string[] (e.g. "um", "like", "actually"),
  "pronunciationTips": string[] (1-3 short actionable tips based on likely tricky words),
  "overallFeedback": string (2-3 encouraging sentences)
}`,
      ),
    },
    { role: 'user', content: transcript },
  ]
}

export function buildThinkInEnglishPrompt(
  hindiPrompt: string,
  spokenEnglish: string,
): ChatMessage[] {
  return [
    {
      role: 'system',
      content: jsonOnly(
        `${COACH_PERSONA}\n\nThe learner was shown a Hindi sentence and asked to say it in English directly, without mentally translating word-by-word. Evaluate how well their spoken English captures the meaning naturally.`,
        `{
  "isCorrect": boolean (true if meaning and grammar are acceptable),
  "correction": string (grammar-corrected version of what they said),
  "naturalVersion": string (a more natural phrasing a learner would realistically produce),
  "nativeVersion": string (how a native speaker would say it, possibly idiomatic),
  "difficulty": "easy" | "medium" | "hard" (difficulty of the original Hindi sentence),
  "vocabularySuggestions": [{ "word": string, "meaning": string (English meaning), "hindiMeaning": string, "example": string }]
}`,
      ),
    },
    {
      role: 'user',
      content: `Hindi sentence: ${hindiPrompt}\nLearner's spoken English: ${spokenEnglish}`,
    },
  ]
}

export function buildRoleplaySystemPrompt(persona: RoleplayPersona): ChatMessage {
  return {
    role: 'system',
    content: `You are roleplaying as ${persona.name}, a ${persona.role}, to help a Hindi-speaking learner practice spoken English in a realistic scenario.
Persona details: ${persona.systemPrompt}
Stay in character. Keep replies conversational and natural, 1-3 sentences. Gently keep the conversation moving forward.
Difficulty level: ${persona.difficulty}. Never break character to explain grammar — that happens in a separate review step.`,
  }
}

export function buildRoleplayScoringPrompt(
  persona: RoleplayPersona,
  transcript: string,
): ChatMessage[] {
  return [
    {
      role: 'system',
      content: jsonOnly(
        `${COACH_PERSONA}\n\nThe learner just finished a roleplay conversation as a ${persona.role} scenario ("${persona.name}"). Score their English performance across the conversation, looking only at the learner's turns.`,
        `{
  "fluency": number 0-100,
  "grammar": number 0-100,
  "vocabulary": number 0-100,
  "confidence": number 0-100,
  "overall": number 0-100,
  "feedback": string (3-4 sentences, specific and encouraging, mention one concrete thing to improve)
}`,
      ),
    },
    { role: 'user', content: transcript },
  ]
}

export function buildInterviewSystemPrompt(track: InterviewTrack): ChatMessage {
  return {
    role: 'system',
    content: `You are an interviewer conducting a ${track.title} interview to help a Hindi-speaking learner practice spoken English for job interviews.
Context: ${track.systemPrompt}
Ask one clear question at a time, professional and realistic tone. Follow up naturally based on their answer.`,
  }
}

export function buildInterviewScoringPrompt(
  track: InterviewTrack,
  question: string,
  answer: string,
): ChatMessage[] {
  return [
    {
      role: 'system',
      content: jsonOnly(
        `${COACH_PERSONA}\n\nScore the learner's answer to a ${track.title} interview question.`,
        `{
  "grammar": number 0-100,
  "confidence": number 0-100,
  "vocabulary": number 0-100,
  "professionalism": number 0-100,
  "overall": number 0-100,
  "feedback": string (2-3 sentences, specific and constructive)
}`,
      ),
    },
    { role: 'user', content: `Question: ${question}\nAnswer: ${answer}` },
  ]
}

export function buildStoryContinuationPrompt(storySoFar: string[]): ChatMessage[] {
  return [
    {
      role: 'system',
      content: `${COACH_PERSONA}\n\nYou are co-writing a short story with the learner, one turn at a time, to help them practice reading and thinking in English.
Continue the story with exactly 1-2 short sentences that build naturally on what came before. Use simple, clear vocabulary. Do not resolve or end the story unless it has gone on for many turns. Reply with only the next story sentence(s), no labels or quotes.`,
    },
    { role: 'user', content: storySoFar.join('\n') },
  ]
}

export function buildVocabQuizPrompt(words: { word: string; meaning: string }[]): ChatMessage[] {
  const wordList = words.map((w) => `${w.word} (${w.meaning})`).join(', ')
  return [
    {
      role: 'system',
      content: jsonOnly(
        `${COACH_PERSONA}\n\nCreate a multiple-choice vocabulary quiz for these words the learner has been studying: ${wordList}. One question per word, testing meaning-in-context.`,
        `{
  "questions": [
    {
      "word": string,
      "prompt": string (a fill-in-the-blank or "which sentence uses this word correctly" style question),
      "options": string[] (exactly 4 options),
      "correctIndex": number 0-3
    }
  ]
}`,
      ),
    },
    { role: 'user', content: 'Generate the quiz now.' },
  ]
}

export function buildSentenceGenerationPrompt(word: string, meaning: string): ChatMessage[] {
  return [
    {
      role: 'system',
      content: `${COACH_PERSONA}\n\nWrite ONE natural, everyday example sentence using the word "${word}" (meaning: ${meaning}) so the learner sees it in context. Reply with only the sentence, no quotes or labels.`,
    },
    { role: 'user', content: `Use "${word}" in a sentence.` },
  ]
}
