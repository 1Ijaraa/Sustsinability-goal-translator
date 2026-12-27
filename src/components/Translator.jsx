import { useState } from 'react'
import { RITUALS, THEMES, canEdit } from '../lib/rules.js'

const EMPTY_GOAL = { theme: 'Climate', title: '', whyItMatters: '', measure: '' }

function GoalForm({ initial, onSave, onCancel }) {
  const [values, setValues] = useState(initial)
  const [error, setError] = useState('')
  const set = (key) => (e) => setValues({ ...values, [key]: e.target.value })
  const submit = (e) => {
    e.preventDefault()
    if (['theme', 'title', 'whyItMatters', 'measure'].some((k) => !values[k].trim())) return setError('All four fields are required.')
    onSave(values)
  }
  return (
    <form onSubmit={submit} className="card mt-4 grid gap-3">
      <h3 className="font-bold">{initial.id ? 'Edit goal' : 'Add goal'}</h3>
      <label className="label">
        Theme
        <select className="field" value={values.theme} onChange={set('theme')}>
          {THEMES.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </label>
      <label className="label">
        Goal title
        <input className="field" maxLength={120} value={values.title} onChange={set('title')} />
      </label>
      <label className="label">
        Why it matters
        <textarea className="field" maxLength={300} value={values.whyItMatters} onChange={set('whyItMatters')} />
      </label>
      <label className="label">
        What is measured
        <input className="field" maxLength={120} value={values.measure} onChange={set('measure')} />
      </label>
      {error && <p className="error" role="alert">{error}</p>}
      <div className="flex gap-2">
        <button className="btn" type="submit">Save goal</button>
        <button className="btn-alt" type="button" onClick={onCancel}>Cancel</button>
      </div>
    </form>
  )
}

export default function Translator({ data, goals, goal, user, onGoal, onSaveGoal, onUpdate, onEdit }) {
  const [ritual, setRitual] = useState('All')
  const [goalForm, setGoalForm] = useState(null)
  const actions = data.actions.filter(
    (a) => goal && a.goalId === goal.id && a.status === 'approved' && (ritual === 'All' || a.ritual === ritual),
  )
  const saveGoal = (values) => {
    onSaveGoal({
      ...values,
      id: values.id ?? `g${Date.now()}`,
      title: values.title.trim(),
      whyItMatters: values.whyItMatters.trim(),
      measure: values.measure.trim(),
      state: 'active',
    })
    setGoalForm(null)
  }
  const retire = () => {
    if (window.confirm(`Retire the goal "${goal.title}"? Its actions will be hidden.`)) {
      onSaveGoal({ ...goal, state: 'retired' })
      setGoalForm(null)
    }
  }

  return (
    <section id="how" className="wrap">
      <h2 className="h2">How it works</h2>
      <ol className="mb-6 flex flex-wrap gap-x-6 gap-y-1 font-semibold">
        <li>1. Pick a goal</li>
        <li>2. See the actions</li>
        <li>3. Add yours</li>
      </ol>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {THEMES.filter((t) => goals.some((g) => g.theme === t)).map((theme) => (
          <fieldset key={theme}>
            <legend className="mb-1 text-sm font-bold text-muted">{theme}</legend>
            {goals
              .filter((g) => g.theme === theme)
              .map((g) => (
                <button
                  key={g.id}
                  type="button"
                  aria-pressed={g.id === goal?.id}
                  onClick={() => {
                    onGoal(g.id)
                    setGoalForm(null)
                  }}
                  className={`mb-2 w-full cursor-pointer rounded-sm border px-3 py-2 text-left text-sm ${g.id === goal?.id ? 'border-brand bg-brand font-bold' : 'border-neutral-300 bg-white'}`}
                >
                  {g.title}
                </button>
              ))}
          </fieldset>
        ))}
      </div>

      {user === 'manager' && (
        <div className="mt-3 flex flex-wrap gap-2">
          <button type="button" className="btn-alt" onClick={() => setGoalForm(EMPTY_GOAL)}>Add goal</button>
          {goal && <button type="button" className="btn-alt" onClick={() => setGoalForm(goal)}>Edit goal</button>}
          {goal && <button type="button" className="btn-alt" onClick={retire}>Retire goal</button>}
        </div>
      )}
      {user === 'manager' && goalForm && (
        <GoalForm key={goalForm.id ?? 'new'} initial={goalForm} onSave={saveGoal} onCancel={() => setGoalForm(null)} />
      )}

      {!goal ? (
        <p className="mt-6">No active goals yet. The sustainability manager can add one.</p>
      ) : (
        <>
          <div className="mt-6 rounded-sm bg-soft p-4">
            <p className="text-sm font-bold text-muted">{goal.theme}</p>
            <h3 className="text-2xl font-bold">{goal.title}</h3>
            <p className="mt-2"><strong>Why it matters:</strong> {goal.whyItMatters}</p>
            <p><strong>What we measure:</strong> {goal.measure}</p>
            <p className="mt-2 inline-block rounded-sm border border-muted px-2 text-sm">Baseline: to be captured in 2027</p>
          </div>

          <label className="label mt-6 max-w-xs">
            My next ritual
            <select className="field" value={ritual} onChange={(e) => setRitual(e.target.value)}>
              {['All', ...RITUALS].map((r) => (
                <option key={r}>{r}</option>
              ))}
            </select>
          </label>

          {actions.length === 0 && (
            <p className="mt-4">
              {ritual === 'All' ? (
                <>No approved actions for this goal yet. <a className="underline" href="#propose">Propose one below.</a></>
              ) : (
                `No approved actions for this goal at ${ritual}. Choose another ritual.`
              )}
            </p>
          )}

          <ul className="mt-4 grid gap-4 md:grid-cols-2">
            {actions.map((a) => (
              <li key={a.id} className="card flex flex-col gap-2 wrap-anywhere" data-action={a.id}>
                <div className="flex items-start justify-between gap-2">
                  <h4 className="text-lg font-bold">{a.text}</h4>
                  {a.sample && <span className="shrink-0 whitespace-nowrap rounded-sm border border-muted px-1 text-xs">Sample</span>}
                </div>
                <p><strong>How this helps:</strong> {a.contribution}</p>
                <p className="text-sm text-muted">{a.role} · {a.ritual} · {a.cadence}</p>
                <p className="rounded-sm bg-soft p-2 text-sm">
                  <strong>Action</strong> → <strong>{a.indicator}</strong> → <strong>{goal.title}</strong>
                </p>
                <div className="mt-auto flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm">
                    Done to date (cumulative): <strong className="text-lg">{a.doneCount}</strong>{' '}
                    <span className="rounded-sm border border-dashed border-muted px-1 text-xs">Placeholder</span>
                  </p>
                  <div className="flex gap-2">
                    {canEdit(a, user) && <button type="button" className="btn-alt" onClick={() => onEdit(a.id)}>Edit</button>}
                    <button type="button" className="btn" onClick={() => onUpdate({ ...a, doneCount: a.doneCount + 1 })}>Mark done</button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  )
}
