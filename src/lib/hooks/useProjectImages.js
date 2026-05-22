import { useQuery } from '@tanstack/react-query'
import { supabase } from '../supabase/client'

export const useProjectImages = (projectId) => {
  return useQuery({
    queryKey: ['project-images', projectId],
    queryFn: async () => {
      if (!projectId) return []
      const { data, error } = await supabase
        .from('project_images')
        .select('*')
        .eq('project_id', projectId)
        .order('sort_order', { ascending: true })
      
      if (error) throw error
      return data || []
    },
    enabled: !!projectId,
  })
}

export const useAllProjectImages = (projectIds) => {
  return useQuery({
    queryKey: ['all-project-images', projectIds],
    queryFn: async () => {
      if (!projectIds || projectIds.length === 0) return {}
      const { data, error } = await supabase
        .from('project_images')
        .select('*')
        .in('project_id', projectIds)
        .order('sort_order', { ascending: true })
      
      if (error) throw error
      
      // Group by project_id
      const grouped = {}
      data.forEach(img => {
        if (!grouped[img.project_id]) grouped[img.project_id] = []
        grouped[img.project_id].push(img)
      })
      return grouped
    },
    enabled: !!projectIds && projectIds.length > 0,
  })
}