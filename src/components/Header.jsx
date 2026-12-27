import { USERS } from '../lib/rules.js'

const LINKS = [
  ['top', 'Overview'],
  ['why', 'Why'],
  ['how', 'How it works'],
  ['now', 'What you do now'],
]

export default function Header({ user, onUser }) {
  return (
    <header className="sticky top-0 z-10 border-b-2 border-brand bg-white">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-2">
        <span className="text-lg font-bold">FinnSoft Innovation</span>
        <nav aria-label="Page sections" className="flex flex-wrap gap-x-4 text-sm">
          {LINKS.map(([id, label]) => (
            <a key={id} href={`#${id}`} className="underline-offset-4 hover:underline">
              {label}
            </a>
          ))}
        </nav>
        <div className="flex flex-wrap items-center gap-2">
          <div role="group" aria-label="Your role" className="flex flex-wrap">
            {Object.entries(USERS).map(([key, label]) => (
              <button
                key={key}
                type="button"
                aria-pressed={user === key}
                onClick={() => onUser(key)}
                className={`cursor-pointer border border-muted px-2 py-1 text-sm ${user === key ? 'bg-brand font-bold' : 'bg-white'}`}
              >
                {label}
              </button>
            ))}
          </div>
          <span className="text-xs text-muted">Demo: switch roles to try the approval path.</span>
        </div>
      </div>
    </header>
  )
}
