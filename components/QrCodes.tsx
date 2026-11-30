'use client'

import { useEffect, useMemo, useState } from 'react'
import { createPortal } from 'react-dom'
import QRCode from 'qrcode'

/**
 * Códigos QR de la carta, desde el admin: uno general y uno por mesa (?mesa=N, que sale en las estadísticas).
 * Se pueden descargar en PNG o imprimir (6 por folio A4, ya con su texto).
 */

const MESAS_KEY = 'sabores-qr-mesas'
const QR_OPTS = { margin: 1, errorCorrectionLevel: 'M' as const, color: { dark: '#021530', light: '#ffffff' } }

type Code = { key: string; label: string; url: string; src: string }

function download(src: string, name: string) {
  const a = document.createElement('a')
  a.href = src
  a.download = name
  document.body.appendChild(a)
  a.click()
  a.remove()
}

export default function QrCodes({ barName, onClose }: { barName: string; onClose: () => void }) {
  const [mesas, setMesas] = useState(10)
  const [codes, setCodes] = useState<Code[]>([])
  const [printing, setPrinting] = useState<'general' | 'mesas' | null>(null)
  const base = typeof window !== 'undefined' ? `${window.location.origin}/menu/tapas` : ''

  useEffect(() => {
    try {
      const n = Number(localStorage.getItem(MESAS_KEY))
      if (n >= 1 && n <= 60) setMesas(n)
    } catch {}
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [onClose])

  useEffect(() => {
    try {
      localStorage.setItem(MESAS_KEY, String(mesas))
    } catch {}
    let alive = true
    const list = [
      { key: 'general', label: 'Carta', url: base },
      ...Array.from({ length: mesas }, (_, i) => ({ key: `mesa-${i + 1}`, label: `Mesa ${i + 1}`, url: `${base}?mesa=${i + 1}` })),
    ]
    Promise.all(list.map((c) => QRCode.toDataURL(c.url, { ...QR_OPTS, width: 720 }).then((src) => ({ ...c, src })))).then(
      (done) => alive && setCodes(done)
    )
    return () => {
      alive = false
    }
  }, [mesas, base])

  // imprime cuando la hoja de impresión ya está pintada
  useEffect(() => {
    if (!printing) return
    const done = () => setPrinting(null)
    window.addEventListener('afterprint', done)
    const t = setTimeout(() => window.print(), 150)
    return () => {
      clearTimeout(t)
      window.removeEventListener('afterprint', done)
    }
  }, [printing])

  const general = codes.find((c) => c.key === 'general')
  const tables = codes.filter((c) => c.key !== 'general')
  const toPrint = useMemo(() => (printing === 'general' ? (general ? Array(6).fill(general) : []) : tables), [printing, general, tables])

  return (
    <>
      <div className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center" role="dialog" aria-modal="true" aria-label="Códigos QR">
        <button type="button" aria-label="Cerrar" onClick={onClose} className="absolute inset-0 bg-black/60" />
        <div className="relative w-full sm:max-w-lg max-h-[92vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl border border-white/10 bg-[#04244f] shadow-2xl animate-fade-in">
          <div className="sticky top-0 z-10 flex items-center gap-3 px-5 py-4 bg-[#04244f] border-b border-white/[0.07]">
            <p className="font-display text-2xl font-semibold text-white flex-1">Códigos QR</p>
            <button
              type="button"
              onClick={onClose}
              className="w-9 h-9 rounded-full border border-white/15 text-white/70 hover:bg-white/[0.06] transition"
              aria-label="Cerrar"
            >
              ✕
            </button>
          </div>

          <div className="p-5 space-y-6">
            <section className="flex gap-4 items-center">
              <div className="w-32 h-32 flex-shrink-0 rounded-2xl bg-white p-2">
                {general && <img src={general.src} alt="QR de la carta" className="w-full h-full" />}
              </div>
              <div className="min-w-0 space-y-2">
                <p className="text-sm font-semibold text-white">QR general</p>
                <p className="text-[11px] text-white/45 break-all">{base}</p>
                <div className="flex flex-wrap gap-2 pt-1">
                  <button
                    type="button"
                    disabled={!general}
                    onClick={() => general && download(general.src, 'sabores-qr-carta.png')}
                    className="px-3 py-2 rounded-xl text-xs font-semibold border border-white/15 text-white/85 hover:bg-white/[0.06] transition disabled:opacity-40"
                  >
                    Descargar PNG
                  </button>
                  <button
                    type="button"
                    disabled={!general}
                    onClick={() => setPrinting('general')}
                    className="px-3 py-2 rounded-xl text-xs font-semibold border border-gold/35 text-gold-soft hover:bg-gold/10 transition disabled:opacity-40"
                  >
                    Imprimir (6 por folio)
                  </button>
                </div>
              </div>
            </section>

            <section className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="flex-1">
                  <p className="text-sm font-semibold text-white">QR por mesa</p>
                  <p className="text-[11px] text-white/45 mt-0.5">Abren la misma carta; en Estadísticas verás desde qué mesa se mira.</p>
                </div>
                <div className="flex items-center rounded-xl border border-white/15 overflow-hidden">
                  <button type="button" onClick={() => setMesas((n) => Math.max(1, n - 1))} className="w-9 h-9 text-white/80 hover:bg-white/[0.06]" aria-label="Una mesa menos">
                    −
                  </button>
                  <span className="w-10 text-center text-sm font-semibold tabular-nums text-white">{mesas}</span>
                  <button type="button" onClick={() => setMesas((n) => Math.min(60, n + 1))} className="w-9 h-9 text-white/80 hover:bg-white/[0.06]" aria-label="Una mesa más">
                    +
                  </button>
                </div>
              </div>
              <div className="grid grid-cols-4 sm:grid-cols-5 gap-2">
                {tables.map((c) => (
                  <button
                    key={c.key}
                    type="button"
                    onClick={() => download(c.src, `sabores-qr-${c.key}.png`)}
                    title={`Descargar el QR de la ${c.label.toLowerCase()}`}
                    className="rounded-xl bg-white/[0.04] border border-white/[0.08] p-1.5 hover:bg-white/[0.08] transition"
                  >
                    <img src={c.src} alt={`QR ${c.label}`} className="w-full rounded-md bg-white" />
                    <span className="block mt-1 text-[11px] font-semibold text-white/75">{c.label}</span>
                  </button>
                ))}
              </div>
              <p className="text-[11px] text-white/40">Toca un QR para descargarlo.</p>
              <button
                type="button"
                disabled={!tables.length}
                onClick={() => setPrinting('mesas')}
                className="w-full py-3 rounded-xl text-sm font-semibold bg-gold text-[#021530] hover:brightness-105 transition disabled:opacity-40"
              >
                Imprimir los QR de las {mesas} mesas
              </button>
            </section>
          </div>
        </div>
      </div>

      {printing &&
        createPortal(
          <div id="qr-print">
            <style>{`
              #qr-print { display: none; }
              @media print {
                @page { size: A4; margin: 10mm; }
                html, body { background: #fff !important; }
                body > *:not(#qr-print) { display: none !important; }
                #qr-print { display: grid !important; grid-template-columns: 1fr 1fr; gap: 6mm; color: #021530; font-family: Georgia, 'Times New Roman', serif; }
                #qr-print .card { break-inside: avoid; background: #fff; border: 0.4mm dashed #9aa5b5; border-radius: 4mm; height: 84mm; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 4mm; }
                #qr-print .bar { font-size: 20pt; font-weight: 700; letter-spacing: 0.5pt; }
                #qr-print .langs { font-family: Arial, sans-serif; font-size: 8pt; color: #4a5568; margin: 1mm 0 3mm; }
                #qr-print img { width: 46mm; height: 46mm; }
                #qr-print .label { font-family: Arial, sans-serif; font-size: 13pt; font-weight: 700; margin-top: 3mm; }
              }
            `}</style>
            {toPrint.map((c, i) => (
              <div className="card" key={`${c.key}-${i}`}>
                <div className="bar">{barName || 'Sabores'}</div>
                <div className="langs">Carta · Menu · Speisekarte · Cardápio · Carte</div>
                <img src={c.src} alt="" />
                <div className="label">{c.key === 'general' ? 'Escanea para ver la carta' : c.label}</div>
              </div>
            ))}
          </div>,
          document.body
        )}
    </>
  )
}
