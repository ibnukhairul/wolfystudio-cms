import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { supabase } from '../supabase/client'
import toast from 'react-hot-toast'

export const useSiteConfig = () => {
  return useQuery({
    queryKey: ['site_config'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('site_config')
        .select('*')
        .single()
      
      if (error && error.code !== 'PGRST116') throw error
      return data || {}
    },
  })
}

export const useUpdateSiteConfig = () => {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: async (config) => {
      const { error } = await supabase
        .from('site_config')
        .upsert({ id: 1, ...config, updated_at: new Date() })
      
      if (error) throw error
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['site_config'] })
      toast.success('Site config updated!')
    },
  })
}