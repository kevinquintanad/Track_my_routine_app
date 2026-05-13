import { createContext, useContext, useCallback } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { INITIAL_ROUTINE } from '../data/routines'

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [routines, setRoutines] = useLocalStorage('routines', [INITIAL_ROUTINE])
  const [sessions, setSessions] = useLocalStorage('sessions', [])

  const activeRoutine = routines.find(r => r.isActive) || routines[0]

  const saveSession = useCallback((session) => {
    setSessions(prev => [session, ...prev])
  }, [setSessions])

  const updateSession = useCallback((sessionId, updates) => {
    setSessions(prev => prev.map(s => s.id === sessionId ? { ...s, ...updates } : s))
  }, [setSessions])

  const createRoutineVersion = useCallback((updatedDays, name, description) => {
    const newRoutine = {
      ...activeRoutine,
      id: `routine-${Date.now()}`,
      name: name || activeRoutine.name,
      description: description || activeRoutine.description,
      days: updatedDays,
      createdAt: Date.now(),
      isActive: true,
    }
    setRoutines(prev => [
      newRoutine,
      ...prev.map(r => ({ ...r, isActive: false }))
    ])
  }, [activeRoutine, setRoutines])

  const reactivateRoutine = useCallback((routineId) => {
    setRoutines(prev => prev.map(r => ({ ...r, isActive: r.id === routineId })))
  }, [setRoutines])

  const deleteSession = useCallback((sessionId) => {
    setSessions(prev => prev.filter(s => s.id !== sessionId))
  }, [setSessions])

  return (
    <AppContext.Provider value={{
      routines,
      activeRoutine,
      sessions,
      saveSession,
      updateSession,
      createRoutineVersion,
      reactivateRoutine,
      deleteSession,
    }}>
      {children}
    </AppContext.Provider>
  )
}

export const useApp = () => {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be inside AppProvider')
  return ctx
}
