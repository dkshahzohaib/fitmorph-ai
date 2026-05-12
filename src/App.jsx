import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AppProvider } from './contexts/AppContext'
import Landing from './pages/Landing'
import Onboarding from './pages/Onboarding'
import UploadPhoto from './pages/UploadPhoto'
import GoalSelection from './pages/GoalSelection'
import TransformationResult from './pages/TransformationResult'
import Dashboard from './pages/Dashboard'
import Workout from './pages/Workout'
import Nutrition from './pages/Nutrition'
import CoachChat from './pages/CoachChat'
import Progress from './pages/Progress'

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/onboarding" element={<Onboarding />} />
          <Route path="/upload" element={<UploadPhoto />} />
          <Route path="/goals" element={<GoalSelection />} />
          <Route path="/result" element={<TransformationResult />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/workout" element={<Workout />} />
          <Route path="/nutrition" element={<Nutrition />} />
          <Route path="/coach" element={<CoachChat />} />
          <Route path="/progress" element={<Progress />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  )
}
