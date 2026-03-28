import { Navigate, Route, Routes } from 'react-router-dom'
import MainLayout from './layouts/MainLayout.jsx'
import AboutProjectPage from './pages/AboutProjectPage.jsx'
import AddPatientPage from './pages/AddPatientPage.jsx'
import AnalyticsPage from './pages/AnalyticsPage.jsx'
import DashboardPage from './pages/DashboardPage.jsx'
import DoctorConsolePage from './pages/DoctorConsolePage.jsx'
import LandingPage from './pages/LandingPage.jsx'
import QueueManagerPage from './pages/QueueManagerPage.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />

      <Route element={<MainLayout />}>
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/patients/add" element={<AddPatientPage />} />
        <Route path="/queues" element={<QueueManagerPage />} />
        <Route path="/doctor" element={<DoctorConsolePage />} />
        <Route path="/analytics" element={<AnalyticsPage />} />
        <Route path="/about" element={<AboutProjectPage />} />
      </Route>

      <Route path="/home" element={<Navigate to="/" replace />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
