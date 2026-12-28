import { useEffect, useState } from 'react'
import Header from './components/Header.jsx'
import Intro from './components/Intro.jsx'
import Why from './components/Why.jsx'
import Translator from './components/Translator.jsx'
import Approval from './components/Approval.jsx'
import Footer from './components/Footer.jsx'
import { freshData, load, save } from './lib/storage.js'

const scrollTo = (id) => document.getElementById(id)?.scrollIntoView()

export default function App() {
  const [data, setData] = useState(load)
  const [user, setUser] = useState('employee')
  const [goalId, setGoalId] = useState('g1')
  const [editingId, setEditingId] = useState(null)
  const [stored, setStored] = useState(true)
  const [resets, setResets] = useState(0)

  useEffect(() => setStored(save(data)), [data])

  const activeGoals = data.goals.filter((g) => g.state === 'active')
  const goal = activeGoals.find((g) => g.id === goalId) ?? activeGoals[0]

  const changeUser = (next) => {
    setUser(next)
    setEditingId(null)
  }
  const updateAction = (action) =>
    setData((d) => ({ ...d, actions: d.actions.map((a) => (a.id === action.id ? action : a)) }))
  const addAction = (action) => setData((d) => ({ ...d, actions: [...d.actions, action] }))
  const saveGoal = (next) => {
    setData((d) => ({
      ...d,
      goals: d.goals.some((g) => g.id === next.id) ? d.goals.map((g) => (g.id === next.id ? next : g)) : [...d.goals, next],
    }))
    if (next.state === 'active') setGoalId(next.id)
  }
  const pickTheme = (theme) => {
    const first = activeGoals.find((g) => g.theme === theme)
    if (first) {
      setGoalId(first.id)
      scrollTo('how')
    }
  }
  const startEdit = (id) => {
    setEditingId(id)
    requestAnimationFrame(() => scrollTo('propose'))
  }
  const reset = () => {
    if (!window.confirm('Reset the demo? Everything you added in this browser will be replaced by the sample data.')) return
    setData(freshData())
    setGoalId('g1')
    setEditingId(null)
    setResets((n) => n + 1)
  }

  return (
    <>
      <Header user={user} onUser={changeUser} />
      {!stored && (
        <p role="alert" className="bg-brand px-4 py-2 text-center font-semibold">
          Entries cannot be kept in this browser. They will be lost when you close or refresh the page.
        </p>
      )}
      <main key={resets}>
        <Intro />
        <Why goals={activeGoals} onTheme={pickTheme} />
        <Translator
          data={data}
          goals={activeGoals}
          goal={goal}
          user={user}
          onGoal={setGoalId}
          onSaveGoal={saveGoal}
          onUpdate={updateAction}
          onEdit={startEdit}
        />
        <Approval
          key={user}
          data={data}
          goals={activeGoals}
          goal={goal}
          user={user}
          editingId={editingId}
          onGoal={setGoalId}
          onEdit={startEdit}
          onStopEdit={() => setEditingId(null)}
          onAdd={addAction}
          onUpdate={updateAction}
        />
      </main>
      <Footer onReset={reset} />
    </>
  )
}
