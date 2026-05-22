import { useState, useEffect } from 'react'
import { supabase } from '../../lib/supabase/client'
import { useImageUpload } from '../../lib/hooks/useImageUpload'
import { Button } from '../ui/Button'
import { Input } from '../ui/Input'
import { Image, X, Upload, Loader2 } from 'lucide-react'
import toast from 'react-hot-toast'

export default function ProjectFormModal({ project, onClose, onSave }) {
  const [loading, setLoading] = useState(false)
  const [images, setImages] = useState([])
  const [uploadingImage, setUploadingImage] = useState(false)
  const { uploadImage, deleteImage, fetchProjectImages } = useImageUpload()
  
  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    tagline: '',
    category: 'web-app',
    thumbnail_icon: '🚀',
    thumbnail_gradient: 'from-purple-midnight via-purple-core to-accent-cyan',
    problem: '',
    solution: '',
    tech_stack: [],
    live_url: '',
    is_featured: false,
    is_published: true,
  })

  // Load existing images if editing
  useEffect(() => {
    if (project) {
      setFormData({
        title: project.title || '',
        slug: project.slug || '',
        tagline: project.tagline || '',
        category: project.category || 'web-app',
        thumbnail_icon: project.thumbnail_icon || '🚀',
        thumbnail_gradient: project.thumbnail_gradient || 'from-purple-midnight via-purple-core to-accent-cyan',
        problem: project.problem || '',
        solution: project.solution || '',
        tech_stack: project.tech_stack || [],
        live_url: project.live_url || '',
        is_featured: project.is_featured || false,
        is_published: project.is_published !== false,
      })
      
      // Load existing images
      loadImages(project.id)
    }
  }, [project])

  const loadImages = async (projectId) => {
    const data = await fetchProjectImages(projectId)
    setImages(data)
  }

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const handleTechStack = (e) => {
    const value = e.target.value
    setFormData(prev => ({
      ...prev,
      tech_stack: value.split(',').map(s => s.trim()).filter(Boolean)
    }))
  }

  const handleImageUpload = async (e) => {
    const files = Array.from(e.target.files)
    if (!project?.id) {
      toast.error('Please save the project first before uploading images')
      return
    }
    
    setUploadingImage(true)
    for (const file of files) {
      await uploadImage(file, project.id)
    }
    await loadImages(project.id)
    setUploadingImage(false)
  }

  const handleDeleteImage = async (image) => {
    await deleteImage(image.id, image.image_url)
    await loadImages(project.id)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    
    if (!formData.slug && formData.title) {
      formData.slug = formData.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '')
    }
    
    let result
    if (project) {
      result = await supabase
        .from('projects')
        .update({ ...formData, updated_at: new Date() })
        .eq('id', project.id)
    } else {
      result = await supabase
        .from('projects')
        .insert([formData])
        .select()
        .single()
    }
    
    if (result.error) {
      toast.error(`Error: ${result.error.message}`)
    } else {
      toast.success(project ? 'Project updated!' : 'Project created!')
      if (!project && result.data) {
        // If new project, we have an ID now
        window.projectId = result.data.id
      }
      onSave()
    }
    setLoading(false)
  }

  const categories = [
    { value: 'web-app', label: 'Web App' },
    { value: 'e-commerce', label: 'E-Commerce' },
    { value: 'dashboard', label: 'Dashboard' },
    { value: 'landing', label: 'Landing Page' },
  ]

  const iconOptions = ['🚀', '🏪', '📊', '🛍️', '📋', '🎓', '💼', '🎨', '📱', '🖥️']
  const gradientOptions = [
    'from-purple-midnight via-purple-core to-accent-cyan',
    'from-purple-900 via-purple-700 to-indigo-600',
    'from-blue-900 via-cyan-700 to-teal-600',
    'from-rose-900 via-pink-700 to-purple-600',
    'from-emerald-900 via-green-700 to-teal-600',
  ]

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm">
      <div className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-lg bg-surface border border-border p-6">
        <div className="flex justify-between items-center mb-4 sticky top-0 bg-surface pb-2">
          <h2 className="text-xl font-bold text-text-primary">
            {project ? 'Edit Project' : 'New Project'}
          </h2>
          <button onClick={onClose} className="text-text-muted hover:text-text-primary text-xl">✕</button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Basic Info */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-1">Title *</label>
              <Input name="title" value={formData.title} onChange={handleChange} required />
            </div>
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-1">Slug (URL)</label>
              <Input name="slug" value={formData.slug} onChange={handleChange} placeholder="auto-generated" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-text-secondary mb-1">Tagline</label>
            <Input name="tagline" value={formData.tagline} onChange={handleChange} />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-1">Category</label>
              <select name="category" value={formData.category} onChange={handleChange}
                className="w-full px-3 py-2 rounded-lg border bg-panel border-border text-text-primary">
                {categories.map(cat => (
                  <option key={cat.value} value={cat.value}>{cat.label}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-1">Icon</label>
              <select name="thumbnail_icon" value={formData.thumbnail_icon} onChange={handleChange}
                className="w-full px-3 py-2 rounded-lg border bg-panel border-border text-text-primary">
                {iconOptions.map(icon => (
                  <option key={icon} value={icon}>{icon}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-text-secondary mb-1">Gradient Background</label>
            <select name="thumbnail_gradient" value={formData.thumbnail_gradient} onChange={handleChange}
              className="w-full px-3 py-2 rounded-lg border bg-panel border-border text-text-primary">
              {gradientOptions.map(grad => (
                <option key={grad} value={grad}>{grad}</option>
              ))}
            </select>
            <div className={`mt-2 h-10 rounded-lg bg-gradient-to-r ${formData.thumbnail_gradient}`} />
          </div>

          {/* Problem & Solution */}
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-1">Problem *</label>
            <textarea name="problem" value={formData.problem} onChange={handleChange}
              rows={3} className="w-full px-3 py-2 rounded-lg border bg-panel border-border text-text-primary"
              required />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-secondary mb-1">Solution *</label>
            <textarea name="solution" value={formData.solution} onChange={handleChange}
              rows={3} className="w-full px-3 py-2 rounded-lg border bg-panel border-border text-text-primary"
              required />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-secondary mb-1">Tech Stack (comma separated)</label>
            <Input value={formData.tech_stack.join(', ')} onChange={handleTechStack}
              placeholder="React, Node.js, Tailwind" />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-secondary mb-1">Live URL</label>
            <Input name="live_url" value={formData.live_url} onChange={handleChange}
              placeholder="https://example.com" />
          </div>

          {/* IMAGE UPLOAD SECTION */}
          <div className="border border-border rounded-lg p-4">
            <label className="block text-sm font-medium text-text-secondary mb-3 flex items-center gap-2">
              <Image className="w-4 h-4" />
              Project Images (for slideshow)
            </label>
            
            {!project?.id && (
              <div className="bg-yellow-500/10 border border-yellow-500/50 rounded-lg p-3 mb-3 text-yellow-400 text-sm">
                ⚡ Save the project first, then upload images
              </div>
            )}
            
            <div className="flex flex-wrap gap-3 mb-3">
              {images.map((img) => (
                <div key={img.id} className="relative group">
                  <img src={img.image_url} alt={img.caption} className="w-24 h-24 object-cover rounded-lg" />
                  <button
                    type="button"
                    onClick={() => handleDeleteImage(img)}
                    className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ))}
              {uploadingImage && (
                <div className="w-24 h-24 rounded-lg bg-panel border border-border flex items-center justify-center">
                  <Loader2 className="w-6 h-6 animate-spin text-purple-bright" />
                </div>
              )}
            </div>
            
            {project?.id && (
              <label className="flex items-center justify-center w-full h-32 rounded-lg border-2 border-dashed border-border hover:border-purple-core/50 transition cursor-pointer">
                <div className="text-center">
                  <Upload className="w-8 h-8 text-text-muted mx-auto mb-2" />
                  <span className="text-sm text-text-secondary">Click or drag to upload images</span>
                </div>
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                  disabled={uploadingImage}
                />
              </label>
            )}
          </div>

          {/* Checkboxes */}
          <div className="flex gap-4">
            <label className="flex items-center gap-2">
              <input type="checkbox" name="is_featured" checked={formData.is_featured} onChange={handleChange} />
              <span className="text-sm text-text-secondary">Featured Project</span>
            </label>
            <label className="flex items-center gap-2">
              <input type="checkbox" name="is_published" checked={formData.is_published} onChange={handleChange} />
              <span className="text-sm text-text-secondary">Published</span>
            </label>
          </div>

          <div className="flex gap-3 pt-4">
            <Button type="button" onClick={onClose} variant="outline" className="flex-1 bg-transparent border-border">
              Cancel
            </Button>
            <Button type="submit" disabled={loading} className="flex-1">
              {loading ? 'Saving...' : (project ? 'Update' : 'Create')}
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}