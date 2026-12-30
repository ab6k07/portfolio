import { createContext, useContext, useState, useCallback } from 'react'

const SkillFilterContext = createContext(null)

export function SkillFilterProvider({ children }) {
  const [activeSkill, setActiveSkill] = useState(null)

  const clearFilter = useCallback(() => setActiveSkill(null), [])

  return (
    <SkillFilterContext.Provider value={{ activeSkill, setActiveSkill, clearFilter }}>
      {children}
    </SkillFilterContext.Provider>
  )
}

export function useSkillFilter() {
  const ctx = useContext(SkillFilterContext)
  if (!ctx) throw new Error('useSkillFilter must be used within SkillFilterProvider')
  return ctx
}
