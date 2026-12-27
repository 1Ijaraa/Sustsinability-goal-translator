export default function Footer({ onReset }) {
  return (
    <footer className="border-t-4 border-brand">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-4 py-8">
        <div>
          <p className="font-semibold">These are avoided emissions estimates, not inventory reductions.</p>
          <p className="text-sm text-muted">Demo version: entries are stored only in this browser.</p>
        </div>
        <button type="button" className="btn-alt" onClick={onReset}>Reset demo</button>
      </div>
    </footer>
  )
}
