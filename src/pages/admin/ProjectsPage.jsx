import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { supabase } from '../../lib/supabase/client'
import { Button } from '../../components/ui/Button'
import { Card, CardContent } from '../../components/ui/Card'
import ProjectFormModal from '../../components/admin/ProjectFormModal'
import { Pencil, Trash2, Eye, EyeOff, Star, Plus } from 'lucide-react'
import toast from 'react-hot-toast'

// Fetch projects
const fetchProjects = async () => {
  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .order('sort_order', { ascending: true })
  if (error) throw error
  return data
}

// Delete project
const deleteProject = async (id) => {
  const { error } = await supabase.from('projects').delete().eq('id', id)
  if (error) throw error
}

// Toggle publish
const togglePublish = async (id, currentStatus) => {
  const { error } = await supabase
    .from('projects')
    .update({ is_published: !currentStatus })
    .eq('id', id)
  if (error) throw error
}

export default function ProjectsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingProject, setEditingProject] = useState(null)
  const queryClient = useQueryClient()

  const { data: projects = [], isLoading } = useQuery({
    queryKey: ['admin-projects'],
    queryFn: fetchProjects,
  })

  const deleteMutation = useMutation({
    mutationFn: deleteProject,
    onSuccess: () => {
      queryClient.invalidateQueries(['admin-projects'])
      toast.success('Project deleted successfully!')
    },
    onError: () => toast.error('Failed to delete project'),
  })

  const toggleMutation = useMutation({
    mutationFn: ({ id, currentStatus }) => togglePublish(id, currentStatus),
    onSuccess: () => {
      queryClient.invalidateQueries(['admin-projects'])
      toast.success('Project status updated!')
    },
    onError: () => toast.error('Failed to update status'),
  })

  const handleEdit = (project) => {
    setEditingProject(project)
    setIsModalOpen(true)
  }

  const handleDelete = (id, title) => {
    if (confirm(`Delete "${title}"? This cannot be undone.`)) {
      deleteMutation.mutate(id)
    }
  }

  const handleTogglePublish = (id, currentStatus) => {
    toggleMutation.mutate({ id, currentStatus })
  }

  const handleModalClose = () => {
    setIsModalOpen(false)
    setEditingProject(null)
  }

  const handleSaveSuccess = () => {
    queryClient.invalidateQueries(['admin-projects'])
    handleModalClose()
  }

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="w-8 h-8 border-2 border-purple-core border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-text-primary">Projects Management</h1>
        <Button onClick={() => setIsModalOpen(true)} className="gap-2">
          <Plus className="w-4 h-4" /> New Project
        </Button>
      </div>

      {projects.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-text-secondary">No projects yet. Click "New Project" to get started.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {projects.map((project) => (
            <Card key={project.id} className="hover:border-purple-core/50 transition-all">
              <CardContent className="p-4">
                <div className="flex items-center gap-4 flex-wrap md:flex-nowrap">
                  <div className="text-4xl">{project.thumbnail_icon || '🚀'}</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-semibold text-text-primary">{project.title}</h3>
                      {project.is_featured && (
                        <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                      )}
                      <span className={`text-xs px-2 py-0.5 rounded-full ${project.is_published ? 'bg-green-500/20 text-green-400' : 'bg-gray-500/20 text-gray-400'}`}>
                        {project.is_published ? 'Published' : 'Draft'}
                      </span>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-purple-core/20 text-purple-bright">
                        {project.category}
                      </span>
                    </div>
                    <p className="text-sm text-text-secondary line-clamp-1">{project.tagline}</p>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {project.tech_stack?.slice(0, 3).map((tech, i) => (
                        <span key={i} className="text-xs px-2 py-0.5 rounded-full bg-panel border-border">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleTogglePublish(project.id, project.is_published)}
                      className="p-2 rounded-lg hover:bg-surface transition-all"
                      title={project.is_published ? 'Unpublish' : 'Publish'}
                    >
                      {project.is_published ? <Eye className="w-4 h-4 text-green-400" /> : <EyeOff className="w-4 h-4 text-gray-400" />}
                    </button>
                    <button
                      onClick={() => handleEdit(project)}
                      className="p-2 rounded-lg hover:bg-surface transition-all"
                    >
                      <Pencil className="w-4 h-4 text-blue-400" />
                    </button>
                    <button
                      onClick={() => handleDelete(project.id, project.title)}
                      className="p-2 rounded-lg hover:bg-surface transition-all"
                    >
                      <Trash2 className="w-4 h-4 text-red-400" />
                    </button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {isModalOpen && (
        <ProjectFormModal
          project={editingProject}
          onClose={handleModalClose}
          onSave={handleSaveSuccess}
        />
      )}
    </div>
  )
}