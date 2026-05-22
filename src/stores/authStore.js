import { create } from 'zustand'
import { supabase } from '../lib/supabase/client'

export const useAuthStore = create((set) => ({
  user: null,
  isLoading: true,
  
  initAuth: async () => {
    const { data: { session } } = await supabase.auth.getSession()
    set({ user: session?.user || null, isLoading: false })
    
    supabase.auth.onAuthStateChange((_event, session) => {
      set({ user: session?.user || null })
    })
  },
  
  signIn: async (email, password) => {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) throw error
    set({ user: data.user })
    return data
  },
  
  signOut: async () => {
    await supabase.auth.signOut()
    set({ user: null })
  },
}))