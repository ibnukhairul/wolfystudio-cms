import { useProjects } from '../../lib/hooks/useProjects'
import { useMessages } from '../../lib/hooks/useMessages'
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card'

export default function DashboardPage() {
  const { data: projects = [] } = useProjects(true)
  const { data: messages = [] } = useMessages()

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-text-primary">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader><CardTitle>Total Projects</CardTitle></CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-purple-bright">{projects.length}</div>
            <p className="text-sm text-text-muted mt-1">
              {projects.filter(p => p.is_published).length} published
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Messages</CardTitle></CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-accent-cyan">{messages.length}</div>
            <p className="text-sm text-text-muted mt-1">
              {messages.filter(m => !m.is_read).length} unread
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Site Status</CardTitle></CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-accent-rose">Live</div>
            <p className="text-sm text-text-muted mt-1">All systems operational</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}