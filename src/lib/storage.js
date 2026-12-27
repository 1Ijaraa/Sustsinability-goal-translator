import goals from '../fixtures/goals.json'
import actions from '../fixtures/actions.json'
import { STATUS } from './rules.js'

export const KEY = 'finnsoft-goal-translator-v1'

export const freshData = () => structuredClone({ goals, actions })

const isText = (value) => typeof value === 'string'

function isValid(data) {
  return (
    Array.isArray(data?.goals) &&
    Array.isArray(data?.actions) &&
    data.goals.every((g) => g && ['id', 'theme', 'title', 'whyItMatters', 'measure', 'state'].every((k) => isText(g[k]))) &&
    data.actions.every(
      (a) =>
        a &&
        ['id', 'goalId', 'role', 'ritual', 'cadence', 'text', 'contribution', 'indicator', 'proposedBy', 'comment'].every((k) => isText(a[k])) &&
        a.status in STATUS &&
        Array.isArray(a.history) &&
        a.history.every((h) => h && ['step', 'role', 'date', 'comment'].every((k) => isText(h[k]))) &&
        Number.isInteger(a.doneCount),
    )
  )
}

export function load() {
  try {
    const raw = window.localStorage.getItem(KEY)
    if (raw) {
      const data = JSON.parse(raw)
      if (isValid(data)) return data
    }
  } catch {
    // unreadable or blocked: fall through to the sample data
  }
  return freshData()
}

export function save(data) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(data))
    return true
  } catch {
    return false
  }
}
