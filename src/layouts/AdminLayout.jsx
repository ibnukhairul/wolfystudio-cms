import { Outlet, Link, useNavigate } from 'react-router-dom'
import { useAuthStore } from '../stores/authStore'
import { LayoutDashboard, FolderGit2, MessageSquare, Settings, LogOut } from 'lucide-react'

export default function AdminLayout() {
  const { signOut, user } = useAuthStore()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await signOut()
    navigate('/admin/login')
  }

  const menuItems = [
    { path: '/admin/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/admin/projects', icon: FolderGit2, label: 'Projects' },
    { path: '/admin/messages', icon: MessageSquare, label: 'Messages' },
    { path: '/admin/site-config', icon: Settings, label: 'Site Config' },
  ]

  return (
    <div className="min-h-screen bg-deep flex">
      {/* Sidebar */}
      <aside className="w-64 bg-surface border-r border-border p-4">
        <div className="flex items-center gap-2 mb-8 px-2">
          <span className="text-2xl">🐺</span>
          <span className="font-bold text-text-primary">WolfyCMS</span>
        </div>
        
        <nav className="space-y-1">
          {menuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className="flex items-center gap-3 px-3 py-2 rounded-lg text-text-secondary 
                hover:text-text-primary hover:bg-purple-ghost/10 transition-all"
            >
              <item.icon className="w-4 h-4" />
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>
        
        <div className="absolute bottom-4 w-56">
          <div className="px-3 py-2 mb-2 text-xs text-text-muted truncate">{user?.email}</div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-3 py-2 w-full rounded-lg text-red-400 
              hover:bg-red-500/10 transition-all"
          >
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </button>
        </div>
      </aside>
      
      {/* Main Content */}
      <main className="flex-1 p-8">
        <Outlet />
      </main>
    </div>
  )
}