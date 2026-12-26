const COLS = { 3: 'lg:grid-cols-3', 4: 'lg:grid-cols-4' }

/* Pasos en orden: el mismo formato en la portada y en Cómo funciona ARIA */
export default function NumberedPanels({ items, cols = 3 }: {
  items: ReadonlyArray<{ t: string; d: string; tag?: string }>; cols?: 3 | 4
}) {
  return (
    <ol className={`pasos-luz pasos-luz-${cols} grid gap-x-10 gap-y-10 sm:grid-cols-2 ${COLS[cols]}`}>
      {items.map((s, i) => (
        <li key={s.t} className="text-center">
          <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-[9px] bg-lit text-lg font-bold text-dark" aria-hidden>{i + 1}</span>
          <h3 className="card-title mt-4">{s.t}</h3>
          <p className="mt-2 text-base">{s.d}</p>
          {s.tag && <p className="mt-3 text-base font-semibold text-ink">{s.tag}</p>}
        </li>
      ))}
    </ol>
  )
}
