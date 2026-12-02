import type { MenuData, MenuItem, Translations } from '@/types/menu'
import { buildDish } from '@/lib/riceBuilder'
import { isKnownTag } from '@/lib/translations'

/**
 * Traducción automática al guardar en el admin.
 * Busca lo que falta por traducir (o lo que se ha cambiado en español desde la última traducción),
 * lo manda a /api/translate y devuelve la carta con las traducciones puestas.
 * Si algo falla, devuelve la carta tal cual y el motivo: guardar nunca se bloquea por esto.
 */

const LANGS = ['en', 'de', 'pt', 'fr'] as const
const full = (t?: Translations) => LANGS.every((l) => !!t?.[l]?.trim())
/** Rellena solo los idiomas que faltan (respeta lo traducido a mano). */
const merge = (old: Translations | undefined, t: Translations): Translations => {
  const out: Translations = { ...t }
  for (const l of LANGS) if (old?.[l]?.trim()) out[l] = old[l]
  return out
}

type Job = { id: string; text: string; kind: string; apply: (t: Translations) => void }

/** ¿Se cambió el texto en español después de traducirlo? */
export function isStale(it: MenuItem): { name: boolean; description: boolean } {
  const from = it.i18nFrom
  if (!from) return { name: false, description: false }
  return {
    name: from.name !== undefined && from.name.trim() !== it.name.trim(),
    description: (from.description ?? '').trim() !== (it.description ?? '').trim(),
  }
}

/** `idToken`: token de la sesión de la cuenta admin (ver lib/adminAuth.ts); /api/translate lo comprueba con Google. */
export async function autoTranslate(menu: MenuData, idToken: string): Promise<{ menu: MenuData; count: number; error?: string }> {
  const m: MenuData = JSON.parse(JSON.stringify(menu))
  const jobs: Job[] = []
  const touched = new Set<MenuItem>()
  const add = (text: string | undefined, kind: string, apply: (t: Translations) => void) => {
    if (!text?.trim()) return
    jobs.push({ id: `t${jobs.length}`, text: text.trim(), kind, apply })
  }

  for (const c of m.categories ?? []) {
    if (!full(c.nameI18n)) add(c.name, 'section', (t) => (c.nameI18n = merge(c.nameI18n, t)))
    if (c.note?.trim() && !full(c.noteI18n)) add(c.note, 'note', (t) => (c.noteI18n = merge(c.noteI18n, t)))
    if (c.description?.trim() && !full(c.descriptionI18n)) add(c.description, 'description', (t) => (c.descriptionI18n = merge(c.descriptionI18n, t)))
    for (const it of c.items ?? []) {
      if (!it.name?.trim()) continue
      if (it.builder) {
        for (const o of it.builder.options) {
          if (o.style || full(o.nameI18n)) continue
          add(o.name, 'ingredient', (t) => {
            o.nameI18n = merge(o.nameI18n, t)
            touched.add(it)
          })
        }
        continue
      }
      const stale = isStale(it)
      if (stale.name || !full(it.nameI18n))
        add(it.name, 'dish', (t) => {
          it.nameI18n = stale.name ? t : merge(it.nameI18n, t)
          touched.add(it)
        })
      if (it.description?.trim() && (stale.description || !full(it.descriptionI18n)))
        add(it.description, 'description', (t) => {
          it.descriptionI18n = stale.description ? t : merge(it.descriptionI18n, t)
          touched.add(it)
        })
      if (it.tag?.trim() && !isKnownTag(it.tag) && !full(it.tagI18n)) add(it.tag, 'tag', (t) => (it.tagI18n = merge(it.tagI18n, t)))
      for (const v of it.variants ?? []) {
        if (v.name?.trim() && !full(v.nameI18n)) add(v.name, 'option', (t) => (v.nameI18n = merge(v.nameI18n, t)))
      }
    }
  }
  for (const wc of m.wineCategories ?? []) {
    if (!full(wc.nameI18n)) add(wc.name, 'section', (t) => (wc.nameI18n = merge(wc.nameI18n, t)))
  }

  if (!jobs.length) return { menu, count: 0 }

  let done = 0
  try {
    for (let i = 0; i < jobs.length; i += 60) {
      const chunk = jobs.slice(i, i + 60)
      const res = await fetch('/api/translate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${idToken}` },
        body: JSON.stringify({ items: chunk.map(({ id, text, kind }) => ({ id, text, kind })) }),
      })
      if (!res.ok) {
        const info = await res.json().catch(() => null)
        throw new Error(info?.detail || info?.error || `HTTP ${res.status}`)
      }
      const { results } = (await res.json()) as { results: Record<string, Translations> }
      for (const j of chunk) {
        const t = results?.[j.id]
        if (!t) continue
        j.apply(t)
        done++
      }
    }
  } catch (err: any) {
    if (!done) return { menu, count: 0, error: String(err?.message ?? err) }
  }

  // los platos traducidos quedan marcados con el español del que salieron; el arroz del día rehace su nombre
  for (const it of Array.from(touched)) {
    if (it.builder) {
      const d = buildDish(it.builder)
      it.name = d.name
      it.nameI18n = d.nameI18n
      it.allergens = d.allergens
    } else {
      it.i18nFrom = { name: it.name, description: it.description }
    }
  }
  return { menu: m, count: done }
}
