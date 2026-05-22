import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { supabase } from '../supabase/client'
import toast from 'react-hot-toast'

// Fetch semua projects (untuk admin)
export const useProjects = (isAdmin = false) => {
  return useQuery({
    queryKey: ['projects', isAdmin],
    queryFn: async () => {
      let query = supabase
        .from('projects')
        .select('*')
        .order('sort_order', { ascending: true })
      
      if (!isAdmin) {
        query = query.eq('is_published', true)
      }
      
      const { data, error } = await query
      if (error) throw error
      return data || []
    },
  })
}

// Create project
export const useCreateProject = () => {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: async (project) => {
      const { data, error } = await supabase
        .from('projects')
        .insert([{ ...project, sort_order: 999 }])
        .select()
        .single()
      
      if (error) throw error
      return data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['projects'] })
      toast.success('Project created successfully!')
    },
    onError: (error) => {
      toast.error(`Error: ${error.message}`)
    },
  })
}

// Update project
export const useUpdateProject = () => {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: async ({ id, ...updates }) => {
      const { data, error } = await supabase
        .from('projects')
        .update({ ...updates, updated_at: new Date() })
        .eq('id', id)
        .select()
        .single()
      
      if (error) throw error
      return data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['projects'] })
      toast.success('Project updated successfully!')
    },
    onError: (error) => {
      toast.error(`Error: ${error.message}`)
    },
  })
}

// Delete project
export const useDeleteProject = () => {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: async (id) => {
      const { error } = await supabase
        .from('projects')
        .delete()
        .eq('id', id)
      
      if (error) throw error
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['projects'] })
      toast.success('Project deleted successfully!')
    },
    onError: (error) => {
      toast.error(`Error: ${error.message}`)
    },
  })
}