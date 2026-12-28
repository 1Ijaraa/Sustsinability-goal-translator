const FIGURES = [
  ['2027', 'We measure our baseline, using full-year 2026 data.'],
  ['2032–2035', 'Near-term target year. The year and the reduction targets are set in 2027, once the baseline is real.'],
  ['2045', 'Proposed long-term net-zero year.'],
]

export default function Intro() {
  return (
    <section id="top" className="wrap">
      <h1 className="max-w-3xl text-3xl font-bold sm:text-5xl">From company goals to what you do today</h1>
      <p className="mt-4 max-w-2xl text-lg">
        See FinnSoft Innovation's sustainability direction, why it matters, and the small daily actions that move it.
      </p>
      <ul className="mt-10 grid gap-4 sm:grid-cols-3">
        {FIGURES.map(([figure, text]) => (
          <li key={figure} className="card border-t-4 border-t-brand">
            <p className="text-4xl font-bold whitespace-nowrap text-brand md:text-5xl">{figure}</p>
            <p className="mt-2">{text}</p>
            <p className="mt-3 text-xs font-semibold text-muted">Proposed by the sustainability team</p>
          </li>
        ))}
      </ul>
      <p className="mt-6 font-semibold">We are not publishing percentage targets until we have measured.</p>
    </section>
  )
}
