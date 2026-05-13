import { useState } from 'react'
import { useApp } from '../context/AppContext'
import './HistoryPage.css'

function getWeekNumber(date) {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()))
  const dayNum = d.getUTCDay() || 7
  d.setUTCDate(d.getUTCDate() + 4 - dayNum)
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1))
  return Math.ceil((((d - yearStart) / 86400000) + 1) / 7)
}

function groupByWeek(sessions) {
  const groups = {}
  sessions.forEach(s => {
    const d = new Date(s.completedAt)
    const week = getWeekNumber(d)
    const year = d.getFullYear()
    const key = `${year}-W${week}`
    if (!groups[key]) groups[key] = { week, year, sessions: [] }
    groups[key].sessions.push(s)
  })
  return Object.entries(groups).sort(([a], [b]) => b.localeCompare(a)).map(([, v]) => v)
}

export default function HistoryPage() {
  const { sessions, deleteSession } = useApp()
  const [expandedSession, setExpandedSession] = useState(null)
  const [deleteConfirm, setDeleteConfirm] = useState(null)

  const groups = groupByWeek(sessions)

  const totalSessions = sessions.length
  const totalExercises = sessions.reduce((acc, s) => acc + (s.completedCount || 0), 0)

  if (sessions.length === 0) {
    return (
      <div className="page-scroll">
        <div className="page-header">
          <h1 className="title-1">Historial</h1>
        </div>
        <div className="empty-state">
          <div className="empty-state-icon">📋</div>
          <p className="headline">Sin registros aún</p>
          <p className="subhead text-secondary">Completa tu primer entrenamiento para verlo aquí.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="page-scroll">
      <div className="page-header">
        <h1 className="title-1">Historial</h1>
      </div>

      {/* Stats bar */}
      <div className="history-stats">
        <div className="history-stat">
          <p className="title-2 text-blue">{totalSessions}</p>
          <p className="caption">Sesiones</p>
        </div>
        <div className="stat-divider" />
        <div className="history-stat">
          <p className="title-2 text-green">{totalExercises}</p>
          <p className="caption">Ejercicios</p>
        </div>
        <div className="stat-divider" />
        <div className="history-stat">
          <p className="title-2">{groups.length}</p>
          <p className="caption">Semanas</p>
        </div>
      </div>

      {/* Sessions grouped by week */}
      {groups.map(group => (
        <div key={`${group.year}-W${group.week}`}>
          <div className="section-header">
            <span className="headline">Semana {group.week} · {group.year}</span>
            <span className="caption">{group.sessions.length} sesión{group.sessions.length !== 1 ? 'es' : ''}</span>
          </div>
          <div className="list-group">
            {group.sessions.map((session, i) => (
              <div key={session.id}>
                <SessionRow
                  session={session}
                  expanded={expandedSession === session.id}
                  onToggle={() => setExpandedSession(id => id === session.id ? null : session.id)}
                  onDelete={() => setDeleteConfirm(session.id)}
                />
                {i < group.sessions.length - 1 && <div className="divider" />}
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* Delete confirm modal */}
      {deleteConfirm && (
        <div className="modal-overlay" onClick={() => setDeleteConfirm(null)}>
          <div className="modal-sheet" onClick={e => e.stopPropagation()} style={{ padding: 24, borderRadius: 24 }}>
            <p className="title-3" style={{ marginBottom: 8 }}>Eliminar sesión</p>
            <p className="body text-secondary" style={{ marginBottom: 20 }}>Esta acción no se puede deshacer.</p>
            <button className="btn btn-destructive w-full" style={{ marginBottom: 10 }} onClick={() => { deleteSession(deleteConfirm); setDeleteConfirm(null); setExpandedSession(null) }}>
              Eliminar
            </button>
            <button className="btn btn-secondary" onClick={() => setDeleteConfirm(null)}>
              Cancelar
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

function SessionRow({ session, expanded, onToggle, onDelete }) {
  const date = new Date(session.completedAt)
  const pct = session.totalCount > 0 ? Math.round((session.completedCount / session.totalCount) * 100) : 0
  const duration = session.durationSeconds ? formatDuration(session.durationSeconds) : null

  return (
    <div className="session-row">
      <button className="session-row-main" onClick={onToggle}>
        <div className="session-color-dot" style={{ background: session.dayColor }} />
        <div className="session-row-info">
          <div className="flex items-center gap-8">
            <span className="headline">{session.dayName}</span>
            <span className="badge" style={{ background: session.dayColor + '18', color: session.dayColor, fontSize: 11 }}>
              Día {session.dayNumber}
            </span>
          </div>
          <p className="caption" style={{ marginTop: 2 }}>{session.dayFocus}</p>
          <div className="session-meta">
            <span className="caption">{formatDate(date)}</span>
            {duration && <span className="caption" style={{ color: 'var(--label4)' }}>· {duration}</span>}
          </div>
        </div>
        <div className="session-pct">
          <span className="headline" style={{ color: pct === 100 ? 'var(--green)' : 'var(--label)' }}>{pct}%</span>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ transform: expanded ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s', marginTop: 2 }}>
            <path d="M3.5 6L8 10L12.5 6" stroke="var(--label4)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </button>

      {expanded && (
        <div className="session-detail">
          {/* Exercise logs */}
          <div className="session-exercises">
            {session.logs?.map((log, i) => (
              <div key={i} className="session-exercise-row">
                <div className={`session-check ${log.completed ? 'done' : ''}`} style={log.completed ? { background: session.dayColor } : {}}>
                  {log.completed && (
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                      <path d="M2 5L4.5 7.5L8.5 3" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </div>
                <div className="session-exercise-info">
                  <p className="subhead" style={!log.completed ? { color: 'var(--label3)' } : {}}>{log.exerciseName}</p>
                  <div className="flex gap-8" style={{ marginTop: 2 }}>
                    {log.weight && <span className="caption"><strong>{log.weight}</strong></span>}
                    {log.actualReps && <span className="caption" style={{ color: 'var(--label3)' }}>· {log.actualReps} reps</span>}
                    {!log.weight && !log.actualReps && <span className="caption" style={{ color: 'var(--label4)' }}>{log.recommendedWeight}</span>}
                  </div>
                  {log.notes && <p className="caption" style={{ marginTop: 2, color: 'var(--blue)', fontStyle: 'italic' }}>"{log.notes}"</p>}
                </div>
              </div>
            ))}
          </div>

          {/* Comment */}
          {session.comment && (
            <div className="session-comment">
              <p className="caption2" style={{ marginBottom: 4 }}>Notas de la sesión</p>
              <p className="subhead" style={{ fontStyle: 'italic', color: 'var(--label2)' }}>"{session.comment}"</p>
            </div>
          )}

          <button className="btn btn-destructive btn-sm" style={{ margin: '12px 0 4px' }} onClick={onDelete}>
            Eliminar sesión
          </button>
        </div>
      )}
    </div>
  )
}

function formatDate(date) {
  return date.toLocaleDateString('es-ES', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })
}

function formatDuration(seconds) {
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  if (m === 0) return `${s}s`
  return `${m}m ${s}s`
}
