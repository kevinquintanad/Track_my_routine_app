import { useState } from 'react'
import { useApp } from '../context/AppContext'
import './RoutinesPage.css'

function genId() {
  return Math.random().toString(36).slice(2) + Date.now().toString(36)
}

export default function RoutinesPage() {
  const { routines, activeRoutine, createRoutineVersion, reactivateRoutine } = useApp()
  const [editMode, setEditMode] = useState(false)

  const archived = routines.filter(r => !r.isActive)

  if (editMode) {
    return <EditRoutineView routine={activeRoutine} onSave={(days, name, desc) => { createRoutineVersion(days, name, desc); setEditMode(false) }} onCancel={() => setEditMode(false)} />
  }

  return (
    <div className="page-scroll">
      <div className="page-header">
        <h1 className="title-1">Rutinas</h1>
      </div>

      {/* Active routine */}
      <div className="section-header" style={{ marginTop: 8 }}>
        <span className="headline" style={{ color: 'var(--green)' }}>● Rutina activa</span>
      </div>

      <div style={{ padding: '0 16px' }}>
        <div className="routine-card active">
          <div className="routine-card-header">
            <div>
              <p className="title-3">{activeRoutine?.name}</p>
              <p className="caption" style={{ marginTop: 4 }}>{activeRoutine?.description}</p>
            </div>
          </div>
          <div className="routine-meta-row">
            <MetaBadge icon="📅" label={activeRoutine?.frequency} />
            <MetaBadge icon="⏱" label={activeRoutine?.duration} />
            <MetaBadge icon="📊" label={activeRoutine?.level} />
          </div>

          {/* Days summary */}
          <div className="routine-days">
            {activeRoutine?.days.map(day => (
              <DaySummaryRow key={day.id} day={day} />
            ))}
          </div>

          <button className="btn btn-primary" style={{ marginTop: 12 }} onClick={() => setEditMode(true)}>
            Editar rutina
          </button>
          <p className="caption text-secondary" style={{ marginTop: 8, textAlign: 'center' }}>
            Editar crea una nueva versión. La versión anterior queda guardada.
          </p>
        </div>
      </div>

      {/* Archived routines */}
      {archived.length > 0 && (
        <>
          <div className="section-header">
            <span className="headline">Versiones anteriores</span>
            <span className="caption">{archived.length}</span>
          </div>
          <div style={{ padding: '0 16px', display: 'flex', flexDirection: 'column', gap: 10 }}>
            {archived.map(r => (
              <div key={r.id} className="routine-card archived">
                <div className="routine-card-header">
                  <div style={{ flex: 1 }}>
                    <p className="headline">{r.name}</p>
                    <p className="caption" style={{ marginTop: 2 }}>
                      Creada {new Date(r.createdAt).toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' })}
                    </p>
                    <p className="caption" style={{ marginTop: 2 }}>{r.days.length} días · {r.days.reduce((acc, d) => acc + d.exercises.length, 0)} ejercicios</p>
                  </div>
                  <button className="btn btn-secondary btn-sm" onClick={() => reactivateRoutine(r.id)}>
                    Activar
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  )
}

function DaySummaryRow({ day }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="day-summary-row">
      <button className="day-summary-btn" onClick={() => setOpen(o => !o)}>
        <div className="day-dot" style={{ background: day.color }} />
        <span className="subhead">Día {day.number} — {day.name}</span>
        <span className="caption" style={{ color: 'var(--label4)', marginLeft: 'auto' }}>{day.exercises.length} ejerc.</span>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ transform: open ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s', flexShrink: 0 }}>
          <path d="M3 6L8 10L13 6" stroke="var(--label4)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      {open && (
        <div className="day-summary-exercises">
          {day.exercises.map((ex, i) => (
            <div key={ex.id} className="ex-summary-row">
              <span className="caption" style={{ color: 'var(--label4)', minWidth: 16 }}>{i + 1}.</span>
              <div style={{ flex: 1 }}>
                <p className="subhead">{ex.name}</p>
                <p className="caption">{ex.sets}×{ex.reps} · {ex.rest} · {ex.weight}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

function MetaBadge({ icon, label }) {
  return (
    <span className="meta-badge">
      {icon} {label}
    </span>
  )
}

// ─── Edit View ────────────────────────────────────────────────────────────────

function EditRoutineView({ routine, onSave, onCancel }) {
  const [name, setName] = useState(routine.name)
  const [description, setDescription] = useState(routine.description)
  const [days, setDays] = useState(() => JSON.parse(JSON.stringify(routine.days)))
  const [editingDay, setEditingDay] = useState(null)

  const day = editingDay !== null ? days[editingDay] : null

  function updateExercise(dayIdx, exIdx, field, value) {
    setDays(prev => {
      const next = JSON.parse(JSON.stringify(prev))
      next[dayIdx].exercises[exIdx][field] = field === 'sets' ? (parseInt(value) || 1) : value
      return next
    })
  }

  function addExercise(dayIdx) {
    setDays(prev => {
      const next = JSON.parse(JSON.stringify(prev))
      next[dayIdx].exercises.push({
        id: `ex-new-${genId()}`,
        name: '',
        sets: 3,
        reps: '10-12',
        rest: '60 seg',
        weight: ''
      })
      return next
    })
  }

  function removeExercise(dayIdx, exIdx) {
    setDays(prev => {
      const next = JSON.parse(JSON.stringify(prev))
      next[dayIdx].exercises.splice(exIdx, 1)
      return next
    })
  }

  function moveExercise(dayIdx, exIdx, direction) {
    setDays(prev => {
      const next = JSON.parse(JSON.stringify(prev))
      const exs = next[dayIdx].exercises
      const target = exIdx + direction
      if (target < 0 || target >= exs.length) return prev;
      [exs[exIdx], exs[target]] = [exs[target], exs[exIdx]]
      return next
    })
  }

  if (editingDay !== null && day) {
    return (
      <div className="page-scroll">
        <div className="edit-header">
          <button className="btn-icon" onClick={() => setEditingDay(null)}>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M12.5 5L7.5 10L12.5 15" stroke="var(--blue)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <p className="headline">Día {day.number} — {day.name}</p>
          <div style={{ width: 36 }} />
        </div>

        <div style={{ padding: '0 16px', display: 'flex', flexDirection: 'column', gap: 10, marginTop: 12 }}>
          {day.exercises.map((ex, exIdx) => (
            <div key={ex.id} className="edit-exercise-card">
              <div className="edit-exercise-actions">
                <button className="btn-icon btn-sm" onClick={() => moveExercise(editingDay, exIdx, -1)} disabled={exIdx === 0}>↑</button>
                <button className="btn-icon btn-sm" onClick={() => moveExercise(editingDay, exIdx, 1)} disabled={exIdx === day.exercises.length - 1}>↓</button>
                <button className="btn-icon btn-sm" style={{ color: 'var(--red)', marginLeft: 'auto' }} onClick={() => removeExercise(editingDay, exIdx)}>✕</button>
              </div>
              <div className="edit-field-row">
                <label className="input-label">Nombre</label>
                <input value={ex.name} onChange={e => updateExercise(editingDay, exIdx, 'name', e.target.value)} placeholder="Nombre del ejercicio" />
              </div>
              <div className="edit-field-grid">
                <div className="edit-field-row">
                  <label className="input-label">Series</label>
                  <input type="number" min="1" max="20" value={ex.sets} onChange={e => updateExercise(editingDay, exIdx, 'sets', e.target.value)} />
                </div>
                <div className="edit-field-row">
                  <label className="input-label">Reps</label>
                  <input value={ex.reps} onChange={e => updateExercise(editingDay, exIdx, 'reps', e.target.value)} placeholder="8-12" />
                </div>
              </div>
              <div className="edit-field-grid">
                <div className="edit-field-row">
                  <label className="input-label">Descanso</label>
                  <input value={ex.rest} onChange={e => updateExercise(editingDay, exIdx, 'rest', e.target.value)} placeholder="60 seg" />
                </div>
                <div className="edit-field-row">
                  <label className="input-label">Peso ref.</label>
                  <input value={ex.weight} onChange={e => updateExercise(editingDay, exIdx, 'weight', e.target.value)} placeholder="20-30 kg" />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ padding: '12px 16px' }}>
          <button className="btn btn-secondary" onClick={() => addExercise(editingDay)}>
            + Añadir ejercicio
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="page-scroll">
      <div className="edit-header">
        <button className="btn-icon" onClick={onCancel}>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M12.5 5L7.5 10L12.5 15" stroke="var(--blue)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <p className="headline">Editar rutina</p>
        <button
          style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--blue)', fontWeight: 600, fontSize: 17, fontFamily: 'var(--font)' }}
          onClick={() => onSave(days, name, description)}
        >
          Guardar
        </button>
      </div>

      {/* Routine info */}
      <div style={{ padding: '16px 16px 0' }}>
        <div className="card" style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div className="edit-field-row">
            <label className="input-label">Nombre de la rutina</label>
            <input value={name} onChange={e => setName(e.target.value)} />
          </div>
          <div className="edit-field-row">
            <label className="input-label">Descripción</label>
            <textarea value={description} onChange={e => setDescription(e.target.value)} style={{ minHeight: 60 }} />
          </div>
        </div>
      </div>

      {/* Days */}
      <div className="section-header">
        <span className="headline">Días</span>
        <span className="caption">Toca para editar ejercicios</span>
      </div>

      <div style={{ padding: '0 16px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        {days.map((day, dayIdx) => (
          <button key={day.id} className="day-edit-btn" onClick={() => setEditingDay(dayIdx)}>
            <div className="day-dot" style={{ background: day.color, width: 12, height: 12 }} />
            <div style={{ flex: 1 }}>
              <p className="headline">Día {day.number} — {day.name}</p>
              <p className="caption">{day.focus} · {day.exercises.length} ejercicios</p>
            </div>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M6.5 4.5L11.5 9L6.5 13.5" stroke="var(--label4)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        ))}
      </div>

      <div style={{ padding: '20px 16px' }}>
        <button className="btn btn-primary" onClick={() => onSave(days, name, description)}>
          Guardar como nueva versión
        </button>
        <p className="caption text-secondary" style={{ marginTop: 8, textAlign: 'center' }}>
          La versión actual quedará guardada en el historial de rutinas.
        </p>
      </div>
    </div>
  )
}
