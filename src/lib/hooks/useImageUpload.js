import { useState } from 'react'
import { supabase } from '../supabase/client'
import toast from 'react-hot-toast'

export const useImageUpload = () => {
  const [uploading, setUploading] = useState(false)

  const uploadImage = async (file, projectId) => {
    if (!file) return null
    
    setUploading(true)
    
    try {
      const fileExt = file.name.split('.').pop()
      const fileName = `${projectId}/${Date.now()}.${fileExt}`
      const filePath = `project-images/${fileName}`
      
      const { error: uploadError } = await supabase.storage
        .from('project-images')
        .upload(fileName, file)
      
      if (uploadError) throw uploadError
      
      const { data: { publicUrl } } = supabase.storage
        .from('project-images')
        .getPublicUrl(fileName)
      
      // Save to database
      const { data, error: dbError } = await supabase
        .from('project_images')
        .insert({
          project_id: projectId,
          image_url: publicUrl,
          sort_order: Date.now()
        })
        .select()
      
      if (dbError) throw dbError
      
      toast.success('Image uploaded!')
      return data[0]
      
    } catch (error) {
      toast.error(`Upload failed: ${error.message}`)
      return null
    } finally {
      setUploading(false)
    }
  }
  
  const deleteImage = async (imageId, imageUrl) => {
    try {
      // Extract file path from URL
      const urlParts = imageUrl.split('/')
      const fileName = urlParts.slice(-2).join('/')
      
      // Delete from storage
      await supabase.storage
        .from('project-images')
        .remove([fileName])
      
      // Delete from database
      await supabase
        .from('project_images')
        .delete()
        .eq('id', imageId)
      
      toast.success('Image deleted')
      return true
    } catch (error) {
      toast.error(`Delete failed: ${error.message}`)
      return false
    }
  }
  
  const fetchProjectImages = async (projectId) => {
    const { data, error } = await supabase
      .from('project_images')
      .select('*')
      .eq('project_id', projectId)
      .order('sort_order', { ascending: true })
    
    if (error) throw error
    return data || []
  }
  
  return { uploadImage, deleteImage, fetchProjectImages, uploading }
}