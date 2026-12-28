export const THEMES = ['Climate', 'Pollution', 'Water', 'Circular economy', 'People', 'Governance']
export const ROLES = ['Developer', 'Design researcher', 'Project manager', 'Operations / IT', 'Workshop host', 'Whole team']
export const RITUALS = ['Daily Stand-Up', 'Planning Game', 'Pairing', 'Pull Request Review', 'Closeout', 'Any time']
export const CADENCES = ['Daily', 'Weekly', 'Per iteration', 'As needed']
export const USERS = { employee: 'Employee', lead: 'Team lead', manager: 'Sustainability manager' }
export const STATUS = {
  awaiting_lead: 'Waiting for team lead',
  returned_to_employee: 'Returned to employee',
  awaiting_manager: 'Waiting for sustainability manager',
  returned_to_lead: 'Returned to team lead',
  approved: 'Approved',
}
export const LIMITS = { text: 160, contribution: 300, indicator: 80 }
export const FIELDS = ['goalId', 'role', 'ritual', 'cadence', 'text', 'contribution', 'indicator']

const today = () => new Date().toISOString().slice(0, 10)
const entry = (step, user, comment = '') => ({ step, role: USERS[user], date: today(), comment })

export const normalise = (value) => value.trim().replace(/\s+/g, ' ').toLowerCase()

export function validate(values, actions, ownId) {
  const errors = {}
  for (const key of FIELDS) {
    if (!String(values[key] ?? '').trim()) errors[key] = 'This field is required.'
  }
  for (const [key, max] of Object.entries(LIMITS)) {
    if ((values[key] ?? '').length > max) errors[key] = `Use ${max} characters or fewer.`
  }
  if (!errors.indicator) {
    const clash = actions.find((a) => a.id !== ownId && normalise(a.indicator) === normalise(values.indicator))
    if (clash) errors.indicator = `This indicator is already used by '${clash.text}'. Choose a different one.`
  }
  return errors
}

const trimmed = (values) => Object.fromEntries(FIELDS.map((key) => [key, values[key].trim()]))

export function createAction(values, user, id) {
  const status = user === 'lead' ? 'awaiting_manager' : 'awaiting_lead'
  return {
    id,
    ...trimmed(values),
    proposedBy: user,
    status,
    comment: '',
    history: [entry('Proposed', user)],
    doneCount: 0,
    sample: false,
  }
}

export function canEdit(action, user) {
  if (user === 'lead') return ['approved', 'awaiting_manager', 'returned_to_lead'].includes(action.status)
  if (user === 'employee') {
    return action.proposedBy === 'employee' && ['approved', 'awaiting_manager', 'returned_to_employee'].includes(action.status)
  }
  return false
}

// Returns the action unchanged when nothing was edited.
export function applyEdit(action, values, user) {
  const next = trimmed(values)
  if (FIELDS.every((key) => next[key] === action[key])) return action
  const resubmit = action.status.startsWith('returned')
  return {
    ...action,
    ...next,
    status: user === 'lead' ? 'awaiting_manager' : 'awaiting_lead',
    doneCount: normalise(next.indicator) === normalise(action.indicator) ? action.doneCount : 0,
    history: [...action.history, entry(resubmit ? 'Resubmitted' : 'Edited', user)],
  }
}

export const DECISIONS = {
  lead: {
    awaiting_lead: [
      { label: 'Accept', to: 'awaiting_manager', step: 'Accepted', needsComment: false },
      { label: 'Return', to: 'returned_to_employee', step: 'Returned', needsComment: true },
    ],
  },
  manager: {
    awaiting_manager: [
      { label: 'Approve', to: 'approved', step: 'Approved', needsComment: false },
      { label: 'Reject', to: 'returned_to_lead', step: 'Rejected', needsComment: true },
    ],
  },
}

export function decide(action, decision, user, comment) {
  const note = comment.trim()
  return {
    ...action,
    status: decision.to,
    comment: note,
    history: [...action.history, entry(decision.step, user, note)],
  }
}

export const inQueue = (action, user) =>
  ({
    employee: ['returned_to_employee'],
    lead: ['awaiting_lead', 'returned_to_lead'],
    manager: ['awaiting_manager'],
  })[user].includes(action.status)
