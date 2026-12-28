import { THEMES } from '../lib/rules.js'

const BLOCKS = [
  ['Who we want to be', 'We want technology work to bring joy, not suffering. Care for people, profit and planet is part of doing that well.'],
  ['Our value chain', 'Our footprint reaches beyond our own walls: the computing our software uses, the hardware we buy, the electricity in our studio, the paper on our boards and the travel of people who visit our workshops.'],
  ['Our net-zero direction', 'The sustainability team proposes net zero by 2045. We measure first (2027, on 2026 data), then set the near-term target.'],
  ['What others will ask', 'Customers and investors increasingly ask suppliers for climate and ESG information when they buy or invest. CSRD readiness means we can answer with real numbers.'],
  ['A shared journey', 'No single team can do this. The sustainability team sets direction; operational teams decide what it looks like on a working day.'],
]

export default function Why({ goals, onTheme }) {
  return (
    <section id="why" className="bg-soft">
      <div className="wrap">
        <h2 className="h2">Why we are asking</h2>
        <p className="mb-6">This is about commitment and care, not a compliance exercise.</p>
        <div className="grid gap-4 sm:grid-cols-2">
          {BLOCKS.map(([title, text]) => (
            <article key={title} className="card">
              <h3 className="font-bold">{title}</h3>
              <p className="mt-1">{text}</p>
            </article>
          ))}
        </div>
        <h3 className="mt-10 mb-3 text-xl font-bold">Our priority themes</h3>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {THEMES.map((theme) => {
            const count = goals.filter((g) => g.theme === theme).length
            return (
              <li key={theme}>
                <button
                  type="button"
                  disabled={!count}
                  onClick={() => onTheme(theme)}
                  className={`card h-full w-full text-left ${count ? 'cursor-pointer border-b-4 border-b-brand hover:bg-soft' : 'border-dashed'}`}
                >
                  <span className="block font-bold">{theme}</span>
                  <span className="text-sm text-muted">{count ? `${count} goal${count > 1 ? 's' : ''}` : 'No goal set yet'}</span>
                </button>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
