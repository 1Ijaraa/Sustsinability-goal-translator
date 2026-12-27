import { useState } from 'react'
import ActionForm from './ActionForm.jsx'
import { DECISIONS, STATUS, USERS, canEdit, decide, inQueue } from '../lib/rules.js'

const PATH = ['Employee proposes', 'Team lead accepts', 'Sustainability manager approves', 'Approved']

const EMPTY_QUEUE = {
  employee: 'Nothing has been returned to you.',
  lead: 'Nothing is waiting for the team lead.',
  manager: 'Nothing is waiting for the sustainability manager.',
}

function QueueItem({ action, goal, user, onUpdate, onEdit, onDone }) {
  const [comment, setComment] = useState('')
  const [error, setError] = useState('')
  const decisions = DECISIONS[user]?.[action.status] ?? []

  const choose = (decision) => {
    if (decision.needsComment && !comment.trim()) return setError(`Add a comment to ${decision.label.toLowerCase()} this proposal.`)
    onUpdate(decide(action, decision, user, comment))
    onDone(`"${action.text}" is now: ${STATUS[decision.to]}.`)
  }

  return (
    <li className="card wrap-anywhere" data-queue={action.id}>
      <h4 className="font-bold">{action.text}</h4>
      <p className="text-sm text-muted">{goal?.title} · {action.role} · {action.ritual} · {action.cadence}</p>
      <p className="mt-1">{action.contribution}</p>
      <p className="text-sm"><strong>Indicator:</strong> {action.indicator}</p>
      {action.comment && <p className="mt-2 border-l-4 border-brand pl-2"><strong>Comment:</strong> {action.comment}</p>}
      {decisions.length > 0 ? (
        <>
          <label className="label mt-3">
            Comment (needed to {decisions.find((d) => d.needsComment).label.toLowerCase()})
            <textarea className="field" maxLength={300} value={comment} onChange={(e) => setComment(e.target.value)} />
          </label>
          {error && <p className="error" role="alert">{error}</p>}
          <div className="mt-2 flex gap-2">
            {decisions.map((d) => (
              <button key={d.label} type="button" className={d.needsComment ? 'btn-alt' : 'btn'} onClick={() => choose(d)}>
                {d.label}
              </button>
            ))}
          </div>
        </>
      ) : (
        <button type="button" className="btn mt-3" onClick={() => onEdit(action.id)}>
          {user === 'lead' ? 'Revise and resubmit' : 'Edit and resubmit'}
        </button>
      )}
    </li>
  )
}

export default function Approval({ data, goals, goal, user, editingId, onGoal, onEdit, onStopEdit, onAdd, onUpdate }) {
  const [message, setMessage] = useState('')
  const goalOf = (action) => data.goals.find((g) => g.id === action.goalId)
  const live = (action) => goalOf(action)?.state === 'active'
  const queue = data.actions.filter((a) => live(a) && inQueue(a, user))
  const editing = data.actions.find((a) => a.id === editingId && live(a) && canEdit(a, user))

  return (
    <section id="now" className="bg-soft">
      <div className="wrap">
        <h2 className="h2">What you do now</h2>
        <p className="mb-4">Two decisions turn an idea into an agreed action.</p>

        <ol className="flex flex-col items-stretch gap-2 md:flex-row md:items-center" aria-label="Approval path">
          {PATH.map((step, i) => (
            <li key={step} className="flex flex-col items-center gap-2 md:flex-1 md:flex-row">
              {i > 0 && <span aria-hidden="true" className="rotate-90 text-2xl text-muted md:rotate-0">→</span>}
              <span className="card w-full text-center font-semibold">{step}</span>
            </li>
          ))}
        </ol>
        <ul className="mt-3 text-sm">
          <li>↩ The team lead can return a proposal to the employee, with a comment.</li>
          <li>↩ The sustainability manager can reject it back to the team lead, with a comment, to improve and resubmit.</li>
          <li>→ A team lead's own proposal goes straight to the sustainability manager.</li>
          <li>↻ Editing an accepted or approved action sends it back for approval.</li>
        </ul>

        <p className="mt-6 text-lg">You are acting as <strong>{USERS[user]}</strong>. Switch roles at the top of the page.</p>
        <p role="status" className={message ? 'card mt-3 border-l-4 border-l-brand font-semibold' : ''}>{message}</p>

        <div id="propose" className="scroll-mt-40 md:scroll-mt-24">
          {user !== 'manager' && goal && (
            <ActionForm
              key={editing?.id ?? 'new'}
              data={data}
              goals={goals}
              goal={goal}
              user={user}
              editing={editing}
              onGoal={onGoal}
              onAdd={onAdd}
              onUpdate={onUpdate}
              onStopEdit={onStopEdit}
              onDone={setMessage}
            />
          )}
        </div>

        <h3 className="mt-8 mb-3 text-xl font-bold">Waiting for you ({queue.length})</h3>
        {queue.length === 0 && <p>{EMPTY_QUEUE[user]}</p>}
        <ul className="grid gap-4 md:grid-cols-2">
          {queue.map((a) => (
            <QueueItem key={a.id} action={a} goal={goalOf(a)} user={user} onUpdate={onUpdate} onEdit={onEdit} onDone={setMessage} />
          ))}
        </ul>

        <h3 className="mt-8 mb-3 text-xl font-bold">All proposals</h3>
        <ul className="grid gap-2">
          {data.actions.map((a) => (
            <li key={a.id} className="card wrap-anywhere" data-proposal={a.id}>
              <div className="flex flex-wrap items-start justify-between gap-2">
                <p className="font-semibold">{a.text}</p>
                <span className={`rounded-sm px-2 text-sm font-semibold ${a.status === 'approved' ? 'bg-brand' : 'border border-muted'}`}>
                  {STATUS[a.status]}
                </span>
              </div>
              <p className="text-sm text-muted">{goalOf(a)?.title}{!live(a) && ' · Goal retired'}</p>
              {a.comment && <p className="text-sm"><strong>Latest comment:</strong> {a.comment}</p>}
              <div className="mt-1 flex flex-wrap items-start gap-3">
                <details className="text-sm">
                  <summary className="cursor-pointer">History</summary>
                  {a.history.length === 0 ? (
                    <p>Sample action; no history.</p>
                  ) : (
                    <ol>
                      {a.history.map((h, i) => (
                        <li key={i}>{h.date} · {h.step} by {h.role}{h.comment && `: ${h.comment}`}</li>
                      ))}
                    </ol>
                  )}
                </details>
                {live(a) && canEdit(a, user) && <button type="button" className="text-sm underline" onClick={() => onEdit(a.id)}>Edit</button>}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
