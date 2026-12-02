import { generateText } from 'ai'
import { ADMIN_UID } from '@/lib/adminAccount'

/**
 * Traducción automática para el admin: recibe textos en español de la carta y devuelve EN, DE, PT y FR.
 * Usa Vercel AI Gateway (modelo barato y rápido). Solo responde a la cuenta admin de la carta:
 * el panel manda el token de su sesión de Firebase y aquí Google confirma de quién es.
 */

export const runtime = 'nodejs'
export const maxDuration = 60

async function isAdmin(req: Request): Promise<boolean> {
  const token = /^Bearer (.+)$/.exec(req.headers.get('authorization') ?? '')?.[1]
  const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY
  if (!token || !apiKey) return false
  try {
    const res = await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${apiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ idToken: token }),
      cache: 'no-store',
    })
    if (!res.ok) return false
    const data = (await res.json()) as { users?: { localId?: string }[] }
    return data.users?.[0]?.localId === ADMIN_UID
  } catch {
    return false
  }
}

const MODEL = 'google/gemini-2.5-flash-lite'
const LANGS = ['en', 'de', 'pt', 'fr'] as const

type Job = { id: string; text: string; kind?: string }

const SYSTEM = `You translate texts from the menu of "Sabores", a tapas bar in Seville (Spain), from Spanish into English, German, European Portuguese and French.
Rules:
- Short and natural, in the style of a restaurant menu. Same meaning, nothing added.
- Spanish dish names that visitors know (salmorejo, patatas bravas, pluma ibérica, presa, carrillada, croquetas, chacina, cachopo, migas…) may stay in Spanish, adding a very short explanation in parentheses only when it helps.
- Keep units, numbers and proper names (Pedro Ximénez, Black Angus, Rota…) as they are.
- kind "section": a menu section title. kind "dish": a dish name. kind "description": the short line under a dish. kind "option": a flavour or side option. kind "note": a short notice. kind "tag": a one- or two-word label shown next to a dish (e.g. "Nuevo", "Casero").
- kind "ingredient": an ingredient as it is written inside a dish title after "Rice with …" (lowercase unless it is a proper noun), e.g. "carrillada" -> en "braised pork cheek", de "geschmorten Schweinebäckchen", pt "bochecha de porco", fr "joue de porc braisée".
Answer ONLY with JSON, no code fences: {"<id>": {"en": "...", "de": "...", "pt": "...", "fr": "..."}, ...}`

export async function POST(req: Request) {
  if (!(await isAdmin(req))) return Response.json({ error: 'forbidden' }, { status: 403 })
  let body: { items?: Job[] }
  try {
    body = await req.json()
  } catch {
    return Response.json({ error: 'bad request' }, { status: 400 })
  }
  const items = (body.items ?? [])
    .filter((j) => j && typeof j.id === 'string' && typeof j.text === 'string' && j.text.trim())
    .slice(0, 80)
    .map((j) => ({ id: j.id.slice(0, 80), text: j.text.trim().slice(0, 400), kind: (j.kind ?? 'dish').slice(0, 20) }))
  if (!items.length) return Response.json({ results: {} })

  try {
    const { text } = await generateText({
      model: MODEL,
      system: SYSTEM,
      prompt: JSON.stringify(items),
      temperature: 0.2,
    })
    const json = JSON.parse(text.replace(/^```(?:json)?\s*|\s*```$/g, '').trim()) as Record<string, Record<string, string>>
    const results: Record<string, Record<string, string>> = {}
    for (const j of items) {
      const r = json[j.id]
      if (!r) continue
      const clean: Record<string, string> = {}
      for (const l of LANGS) if (typeof r[l] === 'string' && r[l].trim()) clean[l] = r[l].trim().slice(0, 400)
      if (Object.keys(clean).length === LANGS.length) results[j.id] = clean
    }
    return Response.json({ results })
  } catch (err: any) {
    console.error('translate error', err?.message ?? err)
    return Response.json({ error: 'translate-failed', detail: String(err?.message ?? err).slice(0, 300) }, { status: 502 })
  }
}

/**
 * Comprobación sin clave: traduce siempre el mismo texto fijo (una vez por instancia),
 * para saber si la traducción automática funciona sin exponer nada.
 */
let health: { ok: boolean; sample?: Record<string, string>; error?: string } | null = null
export async function GET() {
  if (!health) {
    try {
      const { text } = await generateText({ model: MODEL, system: SYSTEM, prompt: JSON.stringify([{ id: 'x', text: 'Croquetas caseras', kind: 'dish' }]), temperature: 0 })
      const sample = JSON.parse(text.replace(/^```(?:json)?\s*|\s*```$/g, '').trim())?.x
      health = { ok: !!sample?.en, sample }
    } catch (err: any) {
      health = { ok: false, error: String(err?.message ?? err).slice(0, 200) }
    }
  }
  const res = health
  if (!res.ok) health = null // si falló, que se pueda volver a probar
  return Response.json(res)
}
