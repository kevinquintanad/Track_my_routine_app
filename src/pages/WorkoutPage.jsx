import { useState, useEffect, useRef } from 'react'
import { useApp } from '../context/AppContext'
import './WorkoutPage.css'

function genId() {
  return Math.random().toString(36).slice(2) + Date.now().toString(36)
}

export default function WorkoutPage({ initialDayId }) {
  const { activeRoutine, saveSession } = useApp()
  const [selectedDayId, setSelectedDayId] = useState(null)
  const [phase, setPhase] = useState('select')
  const [logs, setLogs] = useState({})
  const [comment, setComment] = useState('')
  const [startTime] = useState(Date.now())
  const [elapsed, setElapsed] = useState(0)
  const timerRef = useRef(null)

  const selectedDay = activeRoutine?.days.find(d => d.id === selectedDayId)

  useEffect(() => {
    if (phase === 'active') {
      timerRef.current = setInterval(() => setElapsed(e => e + 1), 1000)
    }
    return () => clearInterval(timerRef.current)
  }, [phase])

  // Auto-start if a day was pre-selected (e.g. tapped from Home)
  useEffect(() => {
    if (initialDayId && activeRoutine) {
      startWorkout(initialDayId)
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  function startWorkout(dayId) {
    const day = activeRoutine.days.find(d => d.id === dayId)
    if (!day) return
    const initial = {}
    day.exercises.forEach(ex => {
      initial[ex.id] = { completed: false, weight: '', notes: '', actualReps: '' }
    })
    setSelectedDayId(dayId)
    setLogs(initial)
    setPhase('active')
  }

  function toggleExercise(exId) {
    setLogs(prev => ({
      ...prev,
      [exId]: { ...prev[exId], completed: !prev[exId].completed }
    }))
  }

  function updateLog(exId, field, value) {
    setLogs(prev => ({
      ...prev,
      [exId]: { ...prev[exId], [field]: value }
    }))
  }

  function finishWorkout() {
    if (!selectedDay) return
    const session = {
      id: genId(),
      routineId: activeRoutine.id,
      routineName: activeRoutine.name,
      dayId: selectedDay.id,
      dayName: selectedDay.name,
      dayFocus: selectedDay.focus,
      dayColor: selectedDay.color,
      dayNumber: selectedDay.number,
      startedAt: startTime,
      completedAt: Date.now(),
      durationSeconds: elapsed,
      logs: selectedDay.exercises.map(ex => ({
        exerciseId: ex.id,
        exerciseName: ex.name,
        sets: ex.sets,
        reps: ex.reps,
        recommendedWeight: ex.weight,
        completed: logs[ex.id]?.completed || false,
        weight: logs[ex.id]?.weight || '',
        actualReps: logs[ex.id]?.actualReps || '',
        notes: logs[ex.id]?.notes || '',
      })),
      comment,
      completedCount: Object.values(logs).filter(l => l.completed).length,
      totalCount: selectedDay.exercises.length,
    }
    saveSession(session)
    setPhase('done')
  }

  function resetWorkout() {
    setSelectedDayId(null)
    setPhase('select')
    setLogs({})
    setComment('')
    setElapsed(0)
  }

  const completedCount = Object.values(logs).filter(l => l.completed).length
  const totalCount = selectedDay?.exercises.length || 0

  if (phase === 'done') {
    return <WorkoutDone session={{ dayName: selectedDay?.name, dayFocus: selectedDay?.focus, dayColor: selectedDay?.color, completedCount, totalCount, elapsed }} onReset={resetWorkout} />
  }

  if (phase === 'active' && selectedDay) {
    return (
      <div className="page-scroll">
        <div className="workout-active-header" style={{ borderBottomColor: selectedDay.color + '30' }}>
          <div className="flex items-center gap-12">
            <div className="day-pill" style={{ background: selectedDay.color + '18', color: selectedDay.color }}>
              DÍA {selectedDay.number}
            </div>
            <div>
              <p className="headline">{selectedDay.name}</p>
              <p className="caption">{selectedDay.focus}</p>
            </div>
          </div>
          <div className="workout-timer">{formatDuration(elapsed)}</div>
        </div>

        {/* Progress bar */}
        <div className="workout-progress-bar">
          <div
            className="workout-progress-fill"
            style={{ width: `${totalCount > 0 ? (completedCount / totalCount) * 100 : 0}%`, background: selectedDay.color }}
          />
        </div>
        <p className="workout-progress-text">{completedCount}/{totalCount} ejercicios completados</p>

        {/* Exercise list */}
        <div className="exercise-list">
          {selectedDay.exercises.map((ex, i) => {
            const log = logs[ex.id] || {}
            return (
              <ExerciseRow
                key={ex.id}
                exercise={ex}
                log={log}
                color={selectedDay.color}
                index={i + 1}
                onToggle={() => toggleExercise(ex.id)}
                onUpdate={(field, value) => updateLog(ex.id, field, value)}
              />
            )
          })}
        </div>

        {/* Tips */}
        {selectedDay.tips?.length > 0 && (
          <div className="tips-section">
            <p className="caption2" style={{ marginBottom: 8 }}>Tips del día</p>
            {selectedDay.tips.map((tip, i) => (
              <div key={i} className="tip-row">
                <span style={{ color: selectedDay.color }}>✓</span>
                <p className="subhead">{tip}</p>
              </div>
            ))}
          </div>
        )}

        {/* Comment */}
        <div className="comment-section">
          <p className="headline" style={{ marginBottom: 8 }}>Notas de la sesión</p>
          <textarea
            placeholder="¿Cómo te fue hoy? Anota cualquier observación..."
            value={comment}
            onChange={e => setComment(e.target.value)}
          />
        </div>

        {/* Finish button */}
        <div className="workout-footer">
          <button className="btn btn-success" onClick={finishWorkout}>
            Terminar entrenamiento
          </button>
          <button className="btn btn-secondary" style={{ marginTop: 8 }} onClick={resetWorkout}>
            Cancelar
          </button>
        </div>
      </div>
    )
  }

  // Day selector
  return (
    <div className="page-scroll">
      <div className="page-header">
        <h1 className="title-1">Entrenar</h1>
        <p className="subhead text-secondary" style={{ marginTop: 4 }}>Elige el día de hoy</p>
      </div>
      <div style={{ padding: '0 16px', display: 'flex', flexDirection: 'column', gap: 12 }}>
        {activeRoutine?.days.map(day => (
          <button key={day.id} className="day-select-btn" onClick={() => startWorkout(day.id)}>
            <div className="day-select-icon" style={{ background: day.color + '18' }}>
              <span style={{ fontSize: 22 }}>{day.icon}</span>
            </div>
            <div className="day-select-info">
              <div className="flex items-center gap-8">
                <span className="caption2" style={{ color: day.color }}>DÍA {day.number}</span>
              </div>
              <p className="headline">{day.name}</p>
              <p className="caption">{day.focus}</p>
            </div>
            <div className="day-select-meta">
              <span className="caption">{day.exercises.length} ejerc.</span>
              <ChevronIcon />
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}

function ExerciseRow({ exercise, log, color, index, onToggle, onUpdate }) {
  const [expanded, setExpanded] = useState(false)

  return (
    <div className={`exercise-row ${log.completed ? 'completed' : ''}`}>
      <div className="exercise-row-main">
        <button className={`checkbox ${log.completed ? 'checked' : ''}`} onClick={onToggle} style={log.completed ? { background: color, borderColor: color } : {}}>
          {log.completed && (
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M2.5 7L5.5 10L11.5 4" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
        </button>
        <div className="exercise-row-info">
          <p className={`headline ${log.completed ? 'text-secondary' : ''}`} style={log.completed ? { textDecoration: 'line-through' } : {}}>
            {index}. {exercise.name}
          </p>
          <div className="exercise-badges">
            <span className="pill" style={{ background: 'var(--fill)', color: 'var(--label2)', fontSize: 12 }}>
              {exercise.sets}×{exercise.reps}
            </span>
            <span className="pill" style={{ background: 'var(--fill2)', color: 'var(--label3)', fontSize: 12 }}>
              {exercise.rest}
            </span>
          </div>
          <p className="caption" style={{ marginTop: 2 }}>Peso recomendado: {exercise.weight}</p>
        </div>
        <button className="expand-btn" onClick={() => setExpanded(e => !e)}>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" style={{ transform: expanded ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }}>
            <path d="M5 7.5L10 12.5L15 7.5" stroke="var(--label3)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>

      {expanded && (
        <div className="exercise-row-inputs">
          <div className="input-row">
            <label className="input-label">Peso usado</label>
            <input
              type="text"
              placeholder={exercise.weight}
              value={log.weight}
              onChange={e => onUpdate('weight', e.target.value)}
            />
          </div>
          <div className="input-row">
            <label className="input-label">Reps realizadas</label>
            <input
              type="text"
              placeholder={exercise.reps}
              value={log.actualReps}
              onChange={e => onUpdate('actualReps', e.target.value)}
            />
          </div>
          <div className="input-row">
            <label className="input-label">Notas</label>
            <input
              type="text"
              placeholder="Observaciones del ejercicio..."
              value={log.notes}
              onChange={e => onUpdate('notes', e.target.value)}
            />
          </div>
        </div>
      )}
    </div>
  )
}

function WorkoutDone({ session, onReset }) {
  const pct = session.totalCount > 0 ? Math.round((session.completedCount / session.totalCount) * 100) : 0
  return (
    <div className="page-scroll">
      <div className="done-screen">
        <div className="done-icon">🎯</div>
        <h2 className="title-2" style={{ marginTop: 16 }}>¡Entrenamiento completado!</h2>
        <p className="subhead text-secondary" style={{ marginTop: 8 }}>
          {session.dayName} — {session.dayFocus}
        </p>

        <div className="done-stats">
          <div className="done-stat">
            <p className="title-2" style={{ color: session.dayColor }}>{pct}%</p>
            <p className="caption">Completado</p>
          </div>
          <div className="done-stat">
            <p className="title-2">{session.completedCount}/{session.totalCount}</p>
            <p className="caption">Ejercicios</p>
          </div>
          <div className="done-stat">
            <p className="title-2">{formatDuration(session.elapsed)}</p>
            <p className="caption">Duración</p>
          </div>
        </div>

        <button className="btn btn-primary" style={{ marginTop: 24 }} onClick={onReset}>
          Volver al inicio
        </button>
      </div>
    </div>
  )
}

function ChevronIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <path d="M6.5 4.5L11.5 9L6.5 13.5" stroke="var(--label4)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function formatDuration(seconds) {
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}
