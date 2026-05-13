import { useMemo } from 'react'
import { useApp } from '../context/AppContext'
import './HomePage.css'

function getWeekNumber(date) {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()))
  const dayNum = d.getUTCDay() || 7
  d.setUTCDate(d.getUTCDate() + 4 - dayNum)
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1))
  return Math.ceil((((d - yearStart) / 86400000) + 1) / 7)
}

function formatDate(date) {
  return date.toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' })
}

export default function HomePage({ onNavigate }) {
  const { activeRoutine, sessions } = useApp()

  const now = new Date()
  const currentWeek = getWeekNumber(now)
  const currentYear = now.getFullYear()

  const thisWeekSessions = useMemo(() =>
    sessions.filter(s => {
      const d = new Date(s.completedAt)
      return getWeekNumber(d) === currentWeek && d.getFullYear() === currentYear
    }), [sessions, currentWeek, currentYear])

  const completedDayIds = new Set(thisWeekSessions.map(s => s.dayId))
  const totalDays = activeRoutine?.days.length || 0
  const doneDays = completedDayIds.size
  const progress = totalDays > 0 ? doneDays / totalDays : 0

  const circumference = 2 * Math.PI * 38
  const offset = circumference - progress * circumference

  return (
    <div className="page-scroll">
      {/* Header */}
      <div className="home-header">
        <div>
          <p className="caption2" style={{ marginBottom: 4 }}>
            Semana {currentWeek} · {currentYear}
          </p>
          <h1 className="title-1">{capitalizeFirst(formatDate(now))}</h1>
        </div>
        <div className="week-ring">
          <svg width="90" height="90" viewBox="0 0 90 90">
            <circle
              className="progress-ring-bg"
              cx="45" cy="45" r="38"
              strokeWidth="7"
              style={{ transform: 'rotate(-90deg)', transformOrigin: 'center' }}
            />
            <circle
              className="progress-ring-fill"
              cx="45" cy="45" r="38"
              strokeWidth="7"
              stroke="var(--blue)"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              strokeLinecap="round"
              style={{ transform: 'rotate(-90deg)', transformOrigin: 'center' }}
            />
          </svg>
          <div className="ring-label">
            <span className="ring-done">{doneDays}</span>
            <span className="ring-total">/{totalDays}</span>
          </div>
        </div>
      </div>

      {/* Routine name */}
      <div className="section-header" style={{ marginTop: 8 }}>
        <span className="title-3">{activeRoutine?.name}</span>
        <button className="section-header-action" onClick={() => onNavigate('routines')}>
          Ver rutina
        </button>
      </div>

      {/* Day cards */}
      <div className="days-grid">
        {activeRoutine?.days.map(day => {
          const done = completedDayIds.has(day.id)
          const lastSession = sessions.find(s => s.dayId === day.id)
          return (
            <DayCard
              key={day.id}
              day={day}
              done={done}
              lastSession={lastSession}
              onClick={() => onNavigate('workout', { selectedDayId: day.id })}
            />
          )
        })}
      </div>

      {/* Weekly tip */}
      <div className="tip-card">
        <span className="tip-icon">💡</span>
        <div>
          <p className="headline" style={{ marginBottom: 2 }}>Progresión gradual</p>
          <p className="subhead text-secondary">Aumenta el peso o las repeticiones cada semana de forma progresiva.</p>
        </div>
      </div>
    </div>
  )
}

function DayCard({ day, done, lastSession, onClick }) {
  return (
    <button className={`day-card ${done ? 'done' : ''}`} onClick={onClick}>
      <div className="day-card-header" style={{ background: done ? day.color : undefined }}>
        <div className="day-number" style={{ color: done ? '#fff' : day.color }}>
          DÍA {day.number}
        </div>
        {done && (
          <div className="done-badge">
            <CheckIcon />
          </div>
        )}
      </div>
      <div className="day-card-body">
        <p className="headline" style={{ color: done ? day.color : 'var(--label)' }}>{day.name}</p>
        <p className="caption" style={{ marginTop: 2 }}>{day.focus}</p>
        <div className="day-card-meta">
          <span className="caption">{day.exercises.length} ejercicios</span>
          {lastSession && (
            <span className="caption" style={{ color: 'var(--label4)' }}>
              {new Date(lastSession.completedAt).toLocaleDateString('es-ES', { day: 'numeric', month: 'short' })}
            </span>
          )}
        </div>
      </div>
    </button>
  )
}

function CheckIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M3 8L6.5 11.5L13 5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function capitalizeFirst(str) {
  return str.charAt(0).toUpperCase() + str.slice(1)
}
