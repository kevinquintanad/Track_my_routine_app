import './Navigation.css'

const tabs = [
  { id: 'home', label: 'Inicio', icon: HomeIcon },
  { id: 'workout', label: 'Entrenar', icon: WorkoutIcon },
  { id: 'history', label: 'Historial', icon: HistoryIcon },
  { id: 'routines', label: 'Rutinas', icon: RoutinesIcon },
]

export default function Navigation({ current, onChange }) {
  return (
    <nav className="bottom-nav">
      {tabs.map(tab => (
        <button
          key={tab.id}
          className={`nav-tab ${current === tab.id ? 'active' : ''}`}
          onClick={() => onChange(tab.id)}
        >
          <tab.icon active={current === tab.id} />
          <span className="nav-label">{tab.label}</span>
        </button>
      ))}
    </nav>
  )
}

function HomeIcon({ active }) {
  return (
    <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
      <path
        d="M3.5 11.5L13 3.5L22.5 11.5V22.5H16.5V16.5H9.5V22.5H3.5V11.5Z"
        fill={active ? 'var(--blue)' : 'none'}
        stroke={active ? 'var(--blue)' : 'var(--label3)'}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function WorkoutIcon({ active }) {
  return (
    <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
      <rect x="2" y="11.5" width="4" height="3" rx="1.5" fill={active ? 'var(--blue)' : 'var(--label3)'} />
      <rect x="20" y="11.5" width="4" height="3" rx="1.5" fill={active ? 'var(--blue)' : 'var(--label3)'} />
      <rect x="5.5" y="9" width="3" height="8" rx="1.5" fill={active ? 'var(--blue)' : 'var(--label3)'} />
      <rect x="17.5" y="9" width="3" height="8" rx="1.5" fill={active ? 'var(--blue)' : 'var(--label3)'} />
      <rect x="8" y="11" width="10" height="4" rx="2" fill={active ? 'var(--blue)' : 'var(--label3)'} />
    </svg>
  )
}

function HistoryIcon({ active }) {
  return (
    <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
      <circle cx="13" cy="13" r="9.5" stroke={active ? 'var(--blue)' : 'var(--label3)'} strokeWidth="1.8" />
      <path d="M13 8V13.5L16.5 16" stroke={active ? 'var(--blue)' : 'var(--label3)'} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function RoutinesIcon({ active }) {
  return (
    <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
      <rect x="4" y="5" width="18" height="2.5" rx="1.25" fill={active ? 'var(--blue)' : 'var(--label3)'} />
      <rect x="4" y="11.75" width="18" height="2.5" rx="1.25" fill={active ? 'var(--blue)' : 'var(--label3)'} />
      <rect x="4" y="18.5" width="12" height="2.5" rx="1.25" fill={active ? 'var(--blue)' : 'var(--label3)'} />
    </svg>
  )
}
