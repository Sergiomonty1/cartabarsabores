'use client'

import { useState } from 'react'
import type { VisitStats } from '@/lib/menuService'

/** Estadísticas de la carta en el admin: últimos 14 días, idiomas y mesas. */

const LANG_NAMES: Record<string, string> = { es: 'Español', en: 'Inglés', de: 'Alemán', pt: 'Portugués', fr: 'Francés' }
const WEEKDAY = ['D', 'L', 'M', 'X', 'J', 'V', 'S']

const keyOf = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`

export default function VisitStatsPanel({ stats }: { stats: VisitStats }) {
  const [hover, setHover] = useState<number | null>(null)

  const days = Array.from({ length: 14 }, (_, i) => {
    const d = new Date()
    d.setDate(d.getDate() - (13 - i))
    return { date: d, n: stats.days[keyOf(d)] ?? 0 }
  })
  const max = Math.max(1, ...days.map((d) => d.n))
  const last7 = days.slice(7).reduce((s, d) => s + d.n, 0)
  const prev7 = days.slice(0, 7).reduce((s, d) => s + d.n, 0)
  const diff = prev7 ? Math.round(((last7 - prev7) / prev7) * 100) : null
  const shown = hover ?? 13
  const fmtDay = (d: Date) => {
    const s = d.toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' })
    return s.charAt(0).toUpperCase() + s.slice(1)
  }

  const langs = Object.entries(stats.langs)
    .filter(([, n]) => n > 0)
    .sort((a, b) => b[1] - a[1])
  const langTotal = langs.reduce((s, [, n]) => s + n, 0)
  const mesas = Object.entries(stats.mesas)
    .filter(([, n]) => n > 0)
    .sort((a, b) => b[1] - a[1])

  return (
    <div className="px-4 pb-4 pt-1 space-y-5 animate-fade-in">
      <div>
        <div className="flex items-baseline justify-between gap-3">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-white/45">Últimos 14 días</p>
          <p className="text-[11px] text-white/50">
            7 días: <span className="text-white/85 font-semibold tabular-nums">{last7}</span>
            {diff !== null && (
              <span className={diff >= 0 ? 'text-emerald-300/80' : 'text-red-300/80'}>
                {' '}
                ({diff >= 0 ? '+' : ''}
                {diff}% vs. semana anterior)
              </span>
            )}
          </p>
        </div>
        <p className="mt-1 text-xs text-white/70 h-4">
          <span>{fmtDay(days[shown].date)}</span>: <span className="font-semibold text-white tabular-nums">{days[shown].n}</span>{' '}
          {days[shown].n === 1 ? 'visita' : 'visitas'}
        </p>
        <div className="mt-2 flex items-end gap-[2px] h-24 border-b border-white/15" onMouseLeave={() => setHover(null)}>
          {days.map((d, i) => (
            <button
              key={i}
              type="button"
              onMouseEnter={() => setHover(i)}
              onFocus={() => setHover(i)}
              onClick={() => setHover(i)}
              aria-label={`${fmtDay(d.date)}: ${d.n} visitas`}
              className="flex-1 h-full flex items-end group"
            >
              <span
                className={`w-full rounded-t-[4px] transition-colors ${
                  i === shown ? 'bg-gold' : i === 13 ? 'bg-gold/75' : 'bg-gold/45 group-hover:bg-gold/65'
                }`}
                style={{ height: d.n ? `${Math.max(4, (d.n / max) * 100)}%` : '2px' }}
              />
            </button>
          ))}
        </div>
        <div className="flex gap-[2px] mt-1">
          {days.map((d, i) => (
            <span key={i} className={`flex-1 text-center text-[9px] tabular-nums ${i === 13 ? 'text-white/80 font-semibold' : 'text-white/35'}`}>
              {i === 13 ? 'hoy' : `${WEEKDAY[d.date.getDay()]}${d.date.getDate()}`}
            </span>
          ))}
        </div>
      </div>

      <div>
        <p className="text-[11px] font-semibold uppercase tracking-wider text-white/45 mb-2">Idioma de la carta</p>
        {langs.length ? (
          <div className="space-y-1.5">
            {langs.map(([l, n]) => (
              <div key={l} className="flex items-center gap-3 text-xs">
                <span className="w-20 text-white/75">{LANG_NAMES[l] ?? l.toUpperCase()}</span>
                <span className="flex-1 h-2 rounded-full bg-white/[0.06] overflow-hidden">
                  <span className="block h-full rounded-full bg-gold/70" style={{ width: `${(n / langTotal) * 100}%` }} />
                </span>
                <span className="w-16 text-right tabular-nums text-white/60">
                  {Math.round((n / langTotal) * 100)}% · {n}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-xs text-white/40">Todavía sin datos: se cuenta desde esta actualización.</p>
        )}
      </div>

      <div>
        <p className="text-[11px] font-semibold uppercase tracking-wider text-white/45 mb-2">Desde los QR de mesa</p>
        {mesas.length ? (
          <div className="flex flex-wrap gap-1.5">
            {mesas.map(([m, n]) => (
              <span key={m} className="px-2.5 py-1 rounded-lg bg-white/[0.05] border border-white/[0.08] text-xs text-white/75">
                Mesa {m} · <span className="font-semibold text-white tabular-nums">{n}</span>
              </span>
            ))}
          </div>
        ) : (
          <p className="text-xs text-white/40">Aún nadie ha entrado con un QR de mesa (los creas en «Códigos QR»).</p>
        )}
      </div>
    </div>
  )
}
