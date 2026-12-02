'use client'

import { useEffect, useMemo, useState } from 'react'
import { createPortal } from 'react-dom'
import QRCode from 'qrcode'

/**
 * QR de la carta, desde el admin: uno solo para todo el bar (origen + /menu/tapas, sin parámetros).
 * No cambiar la dirección ni las opciones: así el QR que ya está impreso sigue valiendo.
 * Se puede descargar en PNG o imprimir (6 por folio A4, ya con su texto).
 */

const QR_OPTS = { margin: 1, errorCorrectionLevel: 'M' as const, color: { dark: '#021530', light: '#ffffff' } }

function download(src: string, name: string) {
  const a = document.createElement('a')
  a.href = src
  a.download = name
  document.body.appendChild(a)
  a.click()
  a.remove()
}

export default function QrCodes({ barName, onClose }: { barName: string; onClose: () => void }) {
  const [general, setGeneral] = useState<string | null>(null)
  const [printing, setPrinting] = useState(false)
  const base = typeof window !== 'undefined' ? `${window.location.origin}/menu/tapas` : ''

  useEffect(() => {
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
    let alive = true
    QRCode.toDataURL(base, { ...QR_OPTS, width: 720 }).then((src) => alive && setGeneral(src))
    return () => {
      alive = false
    }
  }, [base])

  // imprime cuando la hoja de impresión ya está pintada
  useEffect(() => {
    if (!printing) return
    const done = () => setPrinting(false)
    window.addEventListener('afterprint', done)
    const t = setTimeout(() => window.print(), 150)
    return () => {
      clearTimeout(t)
      window.removeEventListener('afterprint', done)
    }
  }, [printing])

  const toPrint = useMemo(() => (printing && general ? Array<string>(6).fill(general) : []), [printing, general])

  return (
    <>
      <div className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center" role="dialog" aria-modal="true" aria-label="Código QR">
        <button type="button" aria-label="Cerrar" onClick={onClose} className="absolute inset-0 bg-black/60" />
        <div className="relative w-full sm:max-w-lg max-h-[92vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl border border-white/10 bg-[#04244f] shadow-2xl animate-fade-in">
          <div className="sticky top-0 z-10 flex items-center gap-3 px-5 py-4 bg-[#04244f] border-b border-white/[0.07]">
            <p className="font-display text-2xl font-semibold text-white flex-1">Código QR</p>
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
                {general && <img src={general} alt="QR de la carta" className="w-full h-full" />}
              </div>
              <div className="min-w-0 space-y-2">
                <p className="text-sm font-semibold text-white">QR general</p>
                <p className="text-[11px] text-white/45 break-all">{base}</p>
                <div className="flex flex-wrap gap-2 pt-1">
                  <button
                    type="button"
                    disabled={!general}
                    onClick={() => general && download(general, 'sabores-qr-carta.png')}
                    className="px-3 py-2 rounded-xl text-xs font-semibold border border-white/15 text-white/85 hover:bg-white/[0.06] transition disabled:opacity-40"
                  >
                    Descargar PNG
                  </button>
                  <button
                    type="button"
                    disabled={!general}
                    onClick={() => setPrinting(true)}
                    className="px-3 py-2 rounded-xl text-xs font-semibold border border-gold/35 text-gold-soft hover:bg-gold/10 transition disabled:opacity-40"
                  >
                    Imprimir (6 por folio)
                  </button>
                </div>
              </div>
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
            {toPrint.map((src, i) => (
              <div className="card" key={i}>
                <div className="bar">{barName || 'Sabores'}</div>
                <div className="langs">Carta · Menu · Speisekarte · Cardápio · Carte</div>
                <img src={src} alt="" />
                <div className="label">Escanea para ver la carta</div>
              </div>
            ))}
          </div>,
          document.body
        )}
    </>
  )
}
