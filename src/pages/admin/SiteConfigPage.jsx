import { useState, useEffect } from 'react'
import { useSiteConfig, useUpdateSiteConfig } from '../../lib/hooks/useSiteConfig'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card'

export default function SiteConfigPage() {
  const { data: config, isLoading, refetch } = useSiteConfig()
  const updateConfig = useUpdateSiteConfig()
  const [formData, setFormData] = useState({})

  useEffect(() => {
    if (config) {
      setFormData(config)
    }
  }, [config])

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    await updateConfig.mutateAsync(formData)
    refetch()
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-2 border-purple-core border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-text-primary">Site Configuration</h1>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <Card>
          <CardHeader><CardTitle>Hero Section</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="block text-sm text-text-secondary mb-1">Hero Title Line 1</label>
              <Input name="hero_title_line1" value={formData.hero_title_line1 || ''} onChange={handleChange} />
            </div>
            <div>
              <label className="block text-sm text-text-secondary mb-1">Hero Title Line 2</label>
              <Input name="hero_title_line2" value={formData.hero_title_line2 || ''} onChange={handleChange} />
            </div>
            <div>
              <label className="block text-sm text-text-secondary mb-1">Hero Subtitle</label>
              <Input name="hero_subtitle" value={formData.hero_subtitle || ''} onChange={handleChange} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Stats Numbers</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="block text-sm text-text-secondary mb-1">Project Count</label>
              <Input name="project_count" type="number" value={formData.project_count || 0} onChange={handleChange} />
            </div>
            <div>
              <label className="block text-sm text-text-secondary mb-1">Tech Stack Count</label>
              <Input name="tech_count" type="number" value={formData.tech_count || 0} onChange={handleChange} />
            </div>
            <div>
              <label className="block text-sm text-text-secondary mb-1">Years Experience</label>
              <Input name="exp_years" type="number" value={formData.exp_years || 0} onChange={handleChange} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Social Links</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="block text-sm text-text-secondary mb-1">Email</label>
              <Input name="email" type="email" value={formData.email || ''} onChange={handleChange} />
            </div>
            <div>
              <label className="block text-sm text-text-secondary mb-1">WhatsApp (nomor saja)</label>
              <Input name="whatsapp" value={formData.whatsapp || ''} onChange={handleChange} />
            </div>
            <div>
              <label className="block text-sm text-text-secondary mb-1">GitHub URL</label>
              <Input name="github" value={formData.github || ''} onChange={handleChange} />
            </div>
          </CardContent>
        </Card>

        <Button type="submit" className="w-full">Save Changes</Button>
      </form>
    </div>
  )
}