import { useState } from 'react'
import { CADENCES, LIMITS, RITUALS, ROLES, STATUS, applyEdit, createAction, validate } from '../lib/rules.js'

const blank = { role: '', ritual: '', cadence: '', text: '', contribution: '', indicator: '' }

function Field({ label, error, children }) {
  return (
    <label className="label">
      {label}
      {children}
      {error && <span className="error block" role="alert">{error}</span>}
    </label>
  )
}

export default function ActionForm({ data, goals, goal, user, editing, onGoal, onAdd, onUpdate, onStopEdit, onDone }) {
  const [values, setValues] = useState(editing ?? blank)
  const [errors, setErrors] = useState({})
  // A new proposal follows the goal chosen above; an edit keeps its own goal until changed.
  const goalId = editing ? values.goalId : goal.id
  const set = (key) => (e) => setValues({ ...values, [key]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    const input = { ...values, goalId }
    const found = validate(input, data.actions, editing?.id)
    setErrors(found)
    if (Object.keys(found).length) return
    if (editing) {
      const next = applyEdit(editing, input, user)
      if (next === editing) return onDone('Nothing changed, so the status stays the same.')
      onUpdate(next)
      onStopEdit()
      onDone(`Saved. "${next.text}" is now: ${STATUS[next.status]}.`)
    } else {
      const next = createAction(input, user, `a${Date.now()}`)
      onAdd(next)
      setValues(blank)
      onDone(`Sent. "${next.text}" is now: ${STATUS[next.status]}.`)
    }
  }

  const choice = (key, label, options) => (
    <Field label={label} error={errors[key]}>
      <select className="field" name={key} value={values[key]} onChange={set(key)}>
        <option value="">Choose…</option>
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </Field>
  )

  const text = (key, label, hint, Tag = 'input') => (
    <Field label={label} error={errors[key]}>
      <Tag className="field" name={key} placeholder={hint} maxLength={LIMITS[key]} value={values[key]} onChange={set(key)} />
    </Field>
  )

  return (
    <form onSubmit={submit} noValidate className="card mt-4 grid gap-3 md:grid-cols-2">
      <h3 className="text-xl font-bold md:col-span-2">{editing ? 'Edit this action' : 'Propose an action'}</h3>
      <div className="md:col-span-2">
        <Field label="Goal">
          <select
            className="field"
            name="goalId"
            value={goalId}
            onChange={(e) => (editing ? set('goalId')(e) : onGoal(e.target.value))}
          >
            {goals.map((g) => (
              <option key={g.id} value={g.id}>{g.title}</option>
            ))}
          </select>
        </Field>
      </div>
      {choice('role', 'Role', ROLES)}
      {choice('ritual', 'Ritual', RITUALS)}
      {text('text', 'Action', 'What will you do?')}
      {choice('cadence', 'Cadence', CADENCES)}
      {text('contribution', 'How this helps the goal', 'One or two sentences', 'textarea')}
      {text('indicator', 'Indicator', 'What will you count? It must be different from other actions.')}
      <p className="text-sm text-muted md:col-span-2">Do not type people's names. Entries stay in this browser only.</p>
      <div className="flex flex-wrap gap-2 md:col-span-2">
        <button type="submit" className="btn">
          {editing ? 'Save and send for approval' : user === 'lead' ? 'Send to sustainability manager' : 'Send to team lead'}
        </button>
        {editing && <button type="button" className="btn-alt" onClick={onStopEdit}>Cancel</button>}
      </div>
    </form>
  )
}
