import { createContext, useContext, useState } from 'react'

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [profile, setProfile] = useState({
    name: '',
    age: '',
    gender: '',
    weight: '',
    height: '',
    bodyType: '',
    fitnessLevel: '',
    activityLevel: '',
    dietPreference: '',
    injuries: '',
    targetWeight: '',
    targetTimeframe: '',
    goal: '',
    photo: null,
    photoUrl: null,
  })

  const [streak, setStreak] = useState(7)
  const [workoutsCompleted, setWorkoutsCompleted] = useState(12)

  function updateProfile(data) {
    setProfile(prev => ({ ...prev, ...data }))
  }

  return (
    <AppContext.Provider value={{ profile, updateProfile, streak, workoutsCompleted }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  return useContext(AppContext)
}
