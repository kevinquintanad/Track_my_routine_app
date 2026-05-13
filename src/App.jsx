import { useState } from 'react'
import Navigation from './components/Navigation'
import HomePage from './pages/HomePage'
import WorkoutPage from './pages/WorkoutPage'
import HistoryPage from './pages/HistoryPage'
import RoutinesPage from './pages/RoutinesPage'
import './App.css'

export default function App() {
  const [tab, setTab] = useState('home')
  const [workoutParams, setWorkoutParams] = useState({})

  function handleNavigate(targetTab, params = {}) {
    if (targetTab === 'workout') {
      setWorkoutParams(params)
    }
    setTab(targetTab)
  }

  return (
    <div className="app">
      <main className="app-main">
        {tab === 'home' && <HomePage onNavigate={handleNavigate} />}
        {tab === 'workout' && (
          <WorkoutPage
            key={workoutParams.selectedDayId || 'select'}
            initialDayId={workoutParams.selectedDayId}
          />
        )}
        {tab === 'history' && <HistoryPage />}
        {tab === 'routines' && <RoutinesPage />}
      </main>
      <Navigation current={tab} onChange={t => { setWorkoutParams({}); setTab(t) }} />
    </div>
  )
}
