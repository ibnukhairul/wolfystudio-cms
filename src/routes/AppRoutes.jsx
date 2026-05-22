import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useAuthStore } from '../stores/authStore'
import PublicLayout from '../layouts/PublicLayout'
import AdminLayout from '../layouts/AdminLayout'
import HomePage from '../pages/HomePage'
import LoginPage from '../pages/admin/LoginPage'
import DashboardPage from '../pages/admin/DashboardPage'
import ProjectsPage from '../pages/admin/ProjectsPage'
import MessagesPage from '../pages/admin/MessagesPage'
import SiteConfigPage from '../pages/admin/SiteConfigPage'

const LoadingSpinner = () => (
  <div className="min-h-screen flex items-center justify-center bg-void">
    <div className="w-8 h-8 border-2 border-purple-core border-t-transparent rounded-full animate-spin" />
  </div>
)

const ProtectedRoute = ({ children }) => {
  const { user, isLoading } = useAuthStore()
  if (isLoading) return <LoadingSpinner />
  if (!user) return <Navigate to="/admin/login" replace />
  return children
}

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<HomePage />} />
        </Route>
        
        <Route path="/admin/login" element={<LoginPage />} />
        
        <Route element={<ProtectedRoute><AdminLayout /></ProtectedRoute>}>
          <Route path="/admin/dashboard" element={<DashboardPage />} />
          <Route path="/admin/projects" element={<ProjectsPage />} />
          <Route path="/admin/messages" element={<MessagesPage />} />
          <Route path="/admin/site-config" element={<SiteConfigPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}